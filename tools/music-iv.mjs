// Musik für die In-App-Demo „Eigenvektoren“ (public/music-iv.wav), übliches UniMathe-Schema (wie music-kr/music-bt),
// für Lernvideos ruhiger: weicher Akkordteppich, leiser Puls, Akzente an den Cues aus src/iv/timeline.ts.
import fs from 'node:fs';
import path from 'node:path';

const SR = 48000;
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
// Zeiten aus src/iv/timeline.ts (bei geänderter Timeline neu eintragen)
const TOTAL = 80;
const REVEAL = 5.5; // Bühne wächst aus dem Ursprung
const APPLY = 15.2; // A wirkt
const HI = 20.8; // Eigenrichtungen leuchten auf
const TILT = 33.8; // Kamera kippt in 3D
const APPLYB = 43.8; // B wirkt
const EIG3 = 49.8; // drei Eigenrichtungen
const TAKE = 63.6; // Merksatz
const SUM = 69.8; // Zusammenfassung

const n = Math.ceil(TOTAL * SR);
const L = new Float32Array(n);
const R = new Float32Array(n);
let seed = 71;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
const smooth = (a, b, x) => Math.min(1, Math.max(0, (x - a) / (b - a)));

// Akkorde (Hz): D add9 → G maj7 (2D) → Bm7 (Transformation) → D/A (3D) → G add9 (Erkenntnis) → D maj9 (Ende)
const CH = [
  [0, [73.42, 146.83, 220, 293.66, 329.63, 369.99]],
  [APPLY, [98, 146.83, 246.94, 293.66, 369.99]],
  [HI, [61.74, 123.47, 185, 220, 293.66]],
  [TILT, [55, 110, 220, 293.66, 369.99, 440]],
  [TAKE, [98, 196, 246.94, 293.66, 440]],
  [SUM, [73.42, 146.83, 220, 277.18, 329.63, 440]],
];
const chordAt = (t) => {
  let a = CH[0][1];
  let b = null;
  let k = 1;
  for (let i = 0; i < CH.length; i++) {
    if (t >= CH[i][0]) {
      a = CH[i][1];
      b = i > 0 ? CH[i - 1][1] : null;
      k = smooth(CH[i][0], CH[i][0] + 1.6, t);
    }
  }
  return {a, b, k};
};
const pad = (fs, t, ph) => {
  let v = 0;
  for (const f of fs) for (let h = 1; h <= 3; h++) v += Math.sin(2 * Math.PI * f * h * t + ph * h) / Math.pow(h, 1.9);
  return v / fs.length;
};

for (let i = 0; i < n; i++) {
  const t = i / SR;
  let g = 0.5 + 0.2 * smooth(0, REVEAL, t);
  if (t > TILT) g += 0.15 * smooth(TILT, APPLYB, t);
  if (t > SUM) g += 0.1;
  g *= 0.09 * Math.min(1, t / 1.2);
  const {a, b, k} = chordAt(t);
  const trem = 0.88 + 0.12 * Math.sin(2 * Math.PI * 0.22 * t);
  const l = pad(a, t * 0.999, 0) * k + (b ? pad(b, t * 0.999, 0) * (1 - k) : 0);
  const r = pad(a, t * 1.001, 0.6) * k + (b ? pad(b, t * 1.001, 0.6) * (1 - k) : 0);
  L[i] += l * g * trem;
  R[i] += r * g * trem;
}

// Glockenton an den Cues (ein Ton, kein Effektgewitter)
const bell = (t0, f, amp) => {
  for (let i = Math.floor(t0 * SR); i < Math.min(n, Math.floor((t0 + 2.4) * SR)); i++) {
    const x = i / SR - t0;
    const e = Math.exp(-x / 0.7) * Math.min(1, x / 0.004);
    const v = (Math.sin(2 * Math.PI * f * x) + 0.3 * Math.sin(2 * Math.PI * f * 2.76 * x) * Math.exp(-x / 0.25)) * e * amp;
    L[i] += v;
    R[i] += v * 0.85;
  }
};
bell(REVEAL + 0.2, 587.33, 0.05);
bell(HI, 739.99, 0.05);
bell(EIG3, 880, 0.05);
bell(TAKE + 1.2, 739.99, 0.04);

// leiser Puls (76 BPM), nur in den Bewegungsteilen
const BEAT = 60 / 76;
const kick = (t0, amp) => {
  let ph = 0;
  for (let i = Math.floor(t0 * SR); i < Math.min(n, Math.floor((t0 + 0.5) * SR)); i++) {
    const x = i / SR - t0;
    ph += (2 * Math.PI * (42 + 50 * Math.exp(-x / 0.03))) / SR;
    const v = Math.sin(ph) * Math.exp(-x / 0.14) * amp;
    L[i] += v;
    R[i] += v;
  }
};
const shaker = (t0, amp) => {
  const s0 = Math.floor(t0 * SR);
  for (let i = s0; i < Math.min(n, s0 + 0.05 * SR); i++) {
    const v = rnd() * Math.exp(-(i - s0) / SR / 0.012) * amp;
    L[i] += v * 0.7;
    R[i] += v;
  }
};
for (let k = 0; REVEAL + k * BEAT < SUM; k++) {
  const t0 = REVEAL + k * BEAT;
  const active = (t0 > APPLY && t0 < HI + 2) || (t0 > APPLYB && t0 < EIG3 + 6);
  if (!active && k % 2) continue;
  kick(t0, active ? 0.11 : 0.07);
  if (active) shaker(t0 + BEAT / 2, 0.018);
}
kick(0.05, 0.2);
kick(TILT, 0.14);

// Arpeggio in der Zusammenfassung
const ARP = [587.33, 739.99, 880, 1108.73];
for (let k = 0; SUM + 1.2 + k * (BEAT / 2) < TOTAL - 1.2; k++) {
  const t0 = SUM + 1.2 + k * (BEAT / 2);
  const f = ARP[k % 4];
  const pan = k % 2 ? [0.6, 1] : [1, 0.6];
  for (let i = Math.floor(t0 * SR); i < Math.min(n, Math.floor((t0 + 0.4) * SR)); i++) {
    const x = i / SR - t0;
    const v = Math.sin(2 * Math.PI * f * x) * Math.exp(-x / 0.12) * 0.022 * Math.min(1, x / 0.003);
    L[i] += v * pan[0];
    R[i] += v * pan[1];
  }
}

let peak = 0;
for (let i = 0; i < n; i++) {
  const t = i / SR;
  const fio = Math.min(1, (t + 0.02) / 0.03) * Math.min(1, (TOTAL - t) / 1.5);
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
  buf.writeInt16LE(Math.round(((L[i] * 0.7) / peak) * 32767), 44 + i * 4);
  buf.writeInt16LE(Math.round(((R[i] * 0.7) / peak) * 32767), 46 + i * 4);
}
fs.writeFileSync(path.join(root, 'public/music-iv.wav'), buf);
console.log('music-iv', TOTAL, 's');
