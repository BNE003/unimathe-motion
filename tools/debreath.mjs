// Entfernt hörbares Atmen aus einer ElevenLabs-Aufnahme: In jeder Pause zwischen zwei Wörtern
// (laut Zeichen-Zeitstempeln) werden leise Stellen (Atem, Rauschen) stumm geschaltet, Sprache bleibt unberührt.
//   node tools/debreath.mjs <in.mp3> <alignment.json> <out.wav>
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {execFileSync} from 'node:child_process';

const [inFile, alFile, outFile] = process.argv.slice(2);
const FFDIR = path.resolve('node_modules/@remotion/compositor-darwin-arm64');
const ff = (args) => execFileSync(path.join(FFDIR, 'ffmpeg'), ['-v', 'error', '-y', ...args], {env: {...process.env, DYLD_LIBRARY_PATH: FFDIR}});

const SR = 44100;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'debreath-'));
const wavIn = path.join(tmp, 'in.wav');
ff(['-i', inFile, '-ac', '1', '-ar', String(SR), '-c:a', 'pcm_s16le', wavIn]);
const file = fs.readFileSync(wavIn);
let off = 12;
let buf = null;
while (off < file.length) {
  const id = file.toString('ascii', off, off + 4);
  const size = file.readUInt32LE(off + 4);
  if (id === 'data') {
    buf = file.subarray(off + 8, off + 8 + size);
    break;
  }
  off += 8 + size + (size % 2);
}
const n = Math.floor(buf.length / 2);
const x = new Float32Array(n);
for (let i = 0; i < n; i++) x[i] = buf.readInt16LE(i * 2) / 32768;

const al = JSON.parse(fs.readFileSync(alFile, 'utf8'));
const ch = al.characters;
const st = al.character_start_times_seconds;
const en = al.character_end_times_seconds;
const LETTER = /[A-Za-zÄÖÜäöüß0-9]/;

// Pausen zwischen Wörtern: Abstand zwischen zwei gesprochenen Zeichen > MIN_GAP
// Sanft (Feedback „abgehackt“): nur längere Pausen, viel Abstand zu den Wörtern,
// Atem nur leiser drehen (nicht stumm), weiche Übergänge.
const MIN_GAP = 0.3;
const gaps = [];
let prev = -1;
for (let i = 0; i < ch.length; i++) {
  if (!LETTER.test(ch[i])) continue;
  if (prev >= 0 && st[i] - en[prev] > MIN_GAP) gaps.push([en[prev], st[i]]);
  prev = i;
}
const firstL = ch.findIndex((c) => LETTER.test(c));
gaps.unshift([0, st[firstL]]);
gaps.push([en[prev], n / SR]);

const WIN = Math.round(SR * 0.01);
const THR = 0.03; // darüber ist es Sprache, darunter Atem/Rauschen
const TAIL = 0.15; // Schutz nach dem Wortende (Ausklang bleibt)
const LEAD = 0.2; // Schutz vor dem Wortanfang (Zeitstempel liegen teils 0,1–0,15 s zu spät)
const FLOOR = 0.15; // Atem auf ca. −16 dB absenken, nicht stumm
const MIN_RUN = 8; // nur zusammenhängende leise Stücke ab 80 ms
const gain = new Float32Array(n).fill(1);
let muted = 0;
for (const [a, e] of gaps) {
  const s0 = Math.floor((a + TAIL) * SR);
  const s1 = Math.floor((e - LEAD) * SR);
  if (s1 - s0 < WIN * MIN_RUN) continue;
  let run = [];
  const flush = () => {
    if (run.length >= MIN_RUN) {
      // Rampen ganz innerhalb der Stille: Absenkung 40 ms nach Beginn bis 40 ms vor Ende des leisen Stücks
      const a0 = run[0][0] + Math.round(SR * 0.04);
      const a1 = run.at(-1)[1] - Math.round(SR * 0.04);
      for (let i = a0; i < a1; i++) gain[i] = FLOOR;
      muted += Math.max(0, a1 - a0) / SR;
    }
    run = [];
  };
  for (let w = s0; w < s1; w += WIN) {
    let s = 0;
    const end = Math.min(s1, w + WIN);
    for (let i = w; i < end; i++) s += x[i] * x[i];
    const r = Math.sqrt(s / Math.max(1, end - w));
    if (r < THR) run.push([w, end]);
    else flush();
  }
  flush();
}
// Glätten: zentrierter gleitender Mittelwert über 60 ms (weiche Ein- und Ausblendung, kein Versatz)
const SM = Math.round(SR * 0.06);
const pre = new Float64Array(n + 1);
for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + gain[i];
const g2 = new Float32Array(n);
for (let i = 0; i < n; i++) {
  const lo = Math.max(0, i - (SM >> 1));
  const hi = Math.min(n, i + (SM >> 1));
  g2[i] = (pre[hi] - pre[lo]) / (hi - lo);
}
const out = Buffer.alloc(n * 2);
for (let i = 0; i < n; i++) out.writeInt16LE(Math.round(Math.max(-1, Math.min(1, x[i] * g2[i])) * 32767), i * 2);
const head = Buffer.alloc(44);
head.write('RIFF', 0);
head.writeUInt32LE(36 + out.length, 4);
head.write('WAVE', 8);
head.write('fmt ', 12);
head.writeUInt32LE(16, 16);
head.writeUInt16LE(1, 20);
head.writeUInt16LE(1, 22);
head.writeUInt32LE(SR, 24);
head.writeUInt32LE(SR * 2, 28);
head.writeUInt16LE(2, 32);
head.writeUInt16LE(16, 34);
head.write('data', 36);
head.writeUInt32LE(out.length, 40);
fs.writeFileSync(outFile, Buffer.concat([head, out]));
fs.rmSync(tmp, {recursive: true, force: true});
console.log('fertig', outFile, 'Pausen', gaps.length, 'abgesenkt', muted.toFixed(1), 's');
