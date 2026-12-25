// Zerlegt eine Aufnahme in Abschnitte und misst sie: node tools/voicemap.mjs <src-Ordner> <voice/datei.wav> ["Wort nach dem zusätzlich getrennt wird" …]
// Abschnitte enden an Satzzeichen (. ? !) und an zusätzlichen Trennstellen („Text bis zur Trennung“). Wortzeiten aus alignment.json,
// Sprachbeginn/-ende und die Schnittstelle werden am Ton gemessen: längste stille Strecke in der Pause, 10-ms-Fenster.
// Ergebnis: <src-Ordner>/voice.ts
import fs from 'node:fs';
const [dir, wav, ...extra] = process.argv.slice(2);
const al = JSON.parse(fs.readFileSync(`${dir}/alignment.json`, 'utf8'));
const ch = al.characters;
const st = al.character_start_times_seconds;
const en = al.character_end_times_seconds;
const text = ch.join('');
const file = fs.readFileSync(`public/${wav}`);
const SR = file.readUInt32LE(24);
const n = (file.length - 44) / 2;
const END = n / SR;
const rms = (t) => {
  const a = Math.max(0, Math.floor(t * SR));
  const b = Math.min(n, a + Math.round(SR * 0.01));
  let s = 0;
  for (let i = a; i < b; i++) { const x = file.readInt16LE(44 + i * 2) / 32768; s += x * x; }
  return Math.sqrt(s / Math.max(1, b - a));
};
const L = /[\p{L}\p{N}]/u;
const ends = new Set();
for (let i = 0; i < ch.length; i++) if (/[.?!]/.test(ch[i]) && !L.test(ch[i + 1] ?? ' ')) ends.add(i);
extra.forEach((e) => { const k = text.indexOf(e); if (k < 0) throw new Error('nicht gefunden: ' + e); ends.add(k + e.length - 1); });
const cutsAt = [...ends].sort((a, b) => a - b);
const secs = [];
let from = 0;
for (const c of cutsAt) { secs.push([from, c]); from = c + 1; }
if (from < ch.length && text.slice(from).trim()) secs.push([from, ch.length - 1]);
const words = (a, b) => {
  const out = [];
  let w = null;
  for (let i = a; i <= b; i++) {
    const inner = /['’-]/.test(ch[i]) && w && L.test(ch[i + 1] ?? '');
    if (L.test(ch[i]) || inner) { if (!w) w = {w: '', t: st[i]}; w.w += ch[i]; w.e = en[i]; } else if (w) { out.push(w); w = null; }
  }
  if (w) out.push(w);
  return out;
};
const S = secs.map(([a, b]) => ({text: text.slice(a, b + 1).trim(), words: words(a, b)}));
const THR = 0.011;
const cuts = [];
S.forEach((s, i) => {
  s.from = s.from ?? s.words[0].t;
  s.to = s.words.at(-1).e;
  const nx = S[i + 1];
  if (!nx) { let t = Math.min(END - 0.01, s.to + 0.4); while (t > s.to - 0.3 && rms(t) < THR) t -= 0.01; s.to = Math.min(END, t + 0.01); return; }
  const a = s.to - 0.25;
  const b = nx.words[0].t + 0.2;
  let best = null, run = null;
  for (let t = a; t <= b; t += 0.01) {
    if (rms(t) < THR) { if (!run) run = [t, t]; run[1] = t + 0.01; if (!best || run[1] - run[0] > best[1] - best[0]) best = run; } else run = null;
  }
  if (!best) best = [s.to, nx.words[0].t];
  s.to = +best[0].toFixed(3);
  nx.from = +best[1].toFixed(3);
  // leiseste Stelle in der Mitte der Stille
  let q = null;
  for (let t = best[0] + (best[1] - best[0]) * 0.35; t <= best[1] - 0.03; t += 0.01) { const v = rms(t); if (q === null || v < q[1]) q = [t, v]; }
  cuts.push(+(q ? q[0] + 0.005 : (best[0] + best[1]) / 2).toFixed(3));
});
S[0].from = Math.min(S[0].from, S[0].words[0].t);
const r = (x) => +x.toFixed(3);
let o = `// Gemessen mit tools/voicemap.mjs aus alignment.json und public/${wav}: Abschnitte [Beginn, Ende, Text], Schnittstellen, Wortanfänge.\n`;
o += `export const VOICE = '${wav}';\nexport const VOICE_END = ${END};\n`;
o += `export const S: [number, number, string][] = [\n${S.map((s, i) => `  [${r(s.from)}, ${r(s.to)}, ${JSON.stringify(s.text)}], // ${i}`).join('\n')}\n];\n`;
o += `export const CUT = [${cuts.join(', ')}];\n`;
o += `export const WORDS: [string, number][][] = [\n${S.map((s) => `  [${s.words.map((w) => `[${JSON.stringify(w.w)}, ${r(w.t)}]`).join(', ')}],`).join('\n')}\n];\n`;
fs.writeFileSync(`${dir}/voice.ts`, o);
S.forEach((s, i) => {
  const inner = s.words.slice(1).map((w, k) => [w.w, w.t - s.words[k].e]).filter(([, g]) => g > 0.16).map(([w, g]) => `<${g.toFixed(2)} vor ${w}>`).join(' ');
  console.log(i, r(s.from), r(s.to), S[i + 1] ? `Pause ${(S[i + 1].from - s.to).toFixed(2)}` : '', s.text, inner);
});
