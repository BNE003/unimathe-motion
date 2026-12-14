// Musik für das St.-Petersburg-Video (public/music-sp.wav), übliches UniMathe-Schema wie music-tay.mjs;
// Zeiten direkt aus src/sp/timeline.ts (Node kann TypeScript laden).
// Treibender Puls bis E(X) = ∞ (Höhepunkt), danach läuft die Musik ohne Pause weiter (Nutzerwunsch), ab „St.-Petersburg-Paradoxon“ ruhig in Dur, Arpeggio zur Schlussfrage.
import fs from 'node:fs';
import path from 'node:path';
import {T, TOTAL} from '../src/sp/timeline.ts';

const SR = 48000;
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const RULES = T.werfen; // Spielregeln
const EW = T.fair; // Erwartungswert, Steigerung
const PEAK = T.inf; // E(X) = ∞
const CUTT = T.cut; // Widerspruch: Puls ohne Hi-Hat
const BACK = T.paradox; // ruhiger Wiedereinstieg
const END = T.kann; // Schlussfrage
const n = Math.ceil(TOTAL * SR);
const L = new Float32Array(n);
const R = new Float32Array(n);
let seed = 91;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
const smooth = (a, b, x) => Math.min(1, Math.max(0, (x - a) / (b - a)));

// D-Moll add9, ab dem Merksatz D-Dur
const MINOR = [73.42, 110, 146.83, 174.61, 220, 329.63];
const MAJOR = [73.42, 110, 146.83, 185, 220, 329.63, 440];

for (let i = 0; i < n; i++) {
  const t = i / SR;
  let g;
  if (t < RULES) g = 0.6 + 0.2 * smooth(0, RULES, t);
  else if (t < EW) g = 0.62;
  else if (t < PEAK) g = 0.62 + 0.4 * Math.pow(smooth(EW, PEAK, t), 1.5);
  else if (t < CUTT) g = 1.0;
  else if (t < BACK) g = 1.0 - 0.3 * smooth(CUTT, CUTT + 1.5, t);
  else g = (0.7 - 0.2 * smooth(BACK, BACK + 2.5, t)) * Math.min(1, (TOTAL - t) / 2);
  g *= 0.045;
  // weicher Übergang von Moll nach Dur, ohne Pause
  const w = smooth(BACK - 0.5, BACK + 1.5, t);
  let l = 0;
  let r = 0;
  for (const [chord, k] of [[MINOR, 1 - w], [MAJOR, w]]) {
    if (k <= 0) continue;
    for (const f of chord) {
      for (let h = 1; h <= 3; h++) {
        const a = k / Math.pow(h, 1.7);
        l += a * Math.sin(2 * Math.PI * f * h * 0.998 * t);
        r += a * Math.sin(2 * Math.PI * f * h * 1.002 * t + 0.5);
      }
    }
  }
  const trem = 0.85 + 0.15 * Math.sin(2 * Math.PI * 0.35 * t);
  L[i] += l * g * trem;
  R[i] += r * g * trem;

  // Sog in den Höhepunkt
  if (t >= PEAK - 2.4 && t < PEAK - 0.05) {
    const e = Math.pow(smooth(PEAK - 2.4, PEAK - 0.05, t), 2.4);
    const v = rnd() * 0.05 * e + Math.sin(2 * Math.PI * (55 + 50 * e) * t) * 0.1 * e;
    L[i] += v;
    R[i] += v;
  }
}

// Puls: 92 BPM
const BEAT = 60 / 92;
const kick = (t0, amp) => {
  let ph = 0;
  for (let i = Math.floor(t0 * SR); i < Math.min(n, Math.floor((t0 + 0.6) * SR)); i++) {
    const x = i / SR - t0;
    ph += (2 * Math.PI * (44 + 60 * Math.exp(-x / 0.03))) / SR;
    const v = Math.sin(ph) * Math.exp(-x / 0.16) * amp;
    L[i] += v;
    R[i] += v;
  }
};
const hat = (t0, amp) => {
  const s0 = Math.floor(t0 * SR);
  for (let i = s0; i < Math.min(n, s0 + 0.06 * SR); i++) {
    const v = rnd() * Math.exp(-(i - s0) / SR / 0.015) * amp;
    L[i] += v * 0.8;
    R[i] += v;
  }
};
// Puls bis zum Schnitt, ab dem Erwartungswert mit Hi-Hat; nach dem Schnitt nur jeder zweite Schlag, leise
for (let k = 0; 0.66 + k * BEAT < END - 0.2; k++) {
  const t0 = 0.66 + k * BEAT;
  if (t0 > PEAK - 0.35 && t0 < PEAK + 0.3) continue;
  if (t0 >= CUTT - 0.05 && t0 < BACK) {
    kick(t0, 0.12);
    continue;
  }
  if (t0 >= BACK) {
    if (k % 2) continue;
    kick(t0, 0.07);
    continue;
  }
  kick(t0, 0.15 * (t0 > EW ? 1.1 : 1));
  if (t0 > EW) hat(t0 + BEAT / 2, 0.03 + 0.02 * smooth(EW, PEAK, t0));
}
kick(0, 0.42);
kick(RULES, 0.26);
kick(PEAK, 0.45);

// Arpeggio zur Schlussfrage
const CTA = END;
for (let k = 0; CTA + 0.3 + k * (BEAT / 2) < TOTAL - 0.8; k++) {
  const t0 = CTA + 0.3 + k * (BEAT / 2);
  const f = MAJOR.slice(-4)[k % 4] * 2;
  const pan = k % 2 ? [0.6, 1] : [1, 0.6];
  for (let i = Math.floor(t0 * SR); i < Math.min(n, Math.floor((t0 + 0.4) * SR)); i++) {
    const x = i / SR - t0;
    const v = Math.sin(2 * Math.PI * f * x) * Math.exp(-x / 0.12) * 0.04 * Math.min(1, x / 0.003);
    L[i] += v * pan[0];
    R[i] += v * pan[1];
  }
}

let peak = 0;
for (let i = 0; i < n; i++) {
  const t = i / SR;
  const fio = Math.min(1, (t + 0.02) / 0.03) * Math.min(1, (TOTAL - t) / 0.7);
  L[i] = Math.tanh(L[i] * 1.4) * fio;
  R[i] = Math.tanh(R[i] * 1.4) * fio;
  peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
}
const buf = Buffer.alloc(44 + n * 4);
buf.write('RIFF', 0);
buf.writeUInt32LE(36 + n * 4, 4);
buf.write('WAVEfmt ', 8);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20);
buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 4, 28);
buf.writeUInt16LE(4, 32);
buf.writeUInt16LE(16, 34);
buf.write('data', 36);
buf.writeUInt32LE(n * 4, 40);
for (let i = 0; i < n; i++) {
  buf.writeInt16LE(Math.round((L[i] * 0.7) / peak * 32767), 44 + i * 4);
  buf.writeInt16LE(Math.round((R[i] * 0.7) / peak * 32767), 46 + i * 4);
}
fs.writeFileSync(path.join(root, 'public/music-sp.wav'), buf);
console.log('music-sp', TOTAL, 's');
