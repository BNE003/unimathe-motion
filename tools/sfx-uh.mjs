// Geräusche für „Das Paradoxon der unerwarteten Hinrichtung“ → public/sfx/uh-*.wav (48 kHz, mono)
// Klack (Dominostein), Uhr-Tick, Riegel, Tür, Rückspulen, Riss.
import fs from 'node:fs';
import path from 'node:path';

const SR = 48000;
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
let seed = 7;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;

// Bandpass (RBJ-Biquad)
const bandpass = (x, f, q) => {
  const w = (2 * Math.PI * f) / SR;
  const al = Math.sin(w) / (2 * q);
  const b0 = al, b2 = -al, a0 = 1 + al, a1 = -2 * Math.cos(w), a2 = 1 - al;
  const y = new Float32Array(x.length);
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < x.length; i++) {
    const v = (b0 * x[i] + b2 * x2 - a1 * y1 - a2 * y2) / a0;
    x2 = x1; x1 = x[i]; y2 = y1; y1 = v; y[i] = v;
  }
  return y;
};
const lowpass = (x, f) => {
  const a = 1 - Math.exp((-2 * Math.PI * f) / SR);
  const y = new Float32Array(x.length);
  let s = 0;
  for (let i = 0; i < x.length; i++) y[i] = s += a * (x[i] - s);
  return y;
};
const buf = (sec) => new Float32Array(Math.ceil(sec * SR));
const env = (t, a, d) => Math.min(1, t / a) * Math.exp(-t / d);

const write = (name, x) => {
  let peak = 0;
  for (const v of x) peak = Math.max(peak, Math.abs(v));
  const n = x.length;
  const b = Buffer.alloc(44 + n * 2);
  b.write('RIFF', 0);
  b.writeUInt32LE(36 + n * 2, 4);
  b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20);
  b.writeUInt16LE(1, 22);
  b.writeUInt32LE(SR, 24);
  b.writeUInt32LE(SR * 2, 28);
  b.writeUInt16LE(2, 32);
  b.writeUInt16LE(16, 34);
  b.write('data', 36);
  b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE(Math.round((x[i] / peak) * 0.9 * 32767), 44 + i * 2);
  fs.writeFileSync(path.join(root, 'public/sfx', `${name}.wav`), b);
  console.log(name, (n / SR).toFixed(2), 's');
};

// Dominostein: Holzklack mit tiefem Aufsetzer
{
  const x = buf(0.5);
  const noise = buf(0.5);
  for (let i = 0; i < noise.length; i++) noise[i] = rnd() * Math.exp(-i / SR / 0.006);
  const body = [bandpass(noise, 950, 9), bandpass(noise, 1720, 11), bandpass(noise, 2650, 12)];
  for (let i = 0; i < x.length; i++) {
    const t = i / SR;
    x[i] = 1.4 * body[0][i] + 0.9 * body[1][i] + 0.5 * body[2][i] + 0.5 * Math.sin(2 * Math.PI * 118 * t) * env(t, 0.001, 0.05) + 0.25 * noise[i];
  }
  write('uh-clack', x);
}

// Uhr-Tick: trocken, hoch
{
  const x = buf(0.2);
  const noise = buf(0.2);
  for (let i = 0; i < noise.length; i++) noise[i] = rnd() * Math.exp(-i / SR / 0.0025);
  const a = bandpass(noise, 3600, 8);
  const b = bandpass(noise, 1250, 14);
  for (let i = 0; i < x.length; i++) x[i] = a[i] + 0.7 * b[i];
  write('uh-clock', x);
}

// Riegel: kurzes Schaben, dann metallischer Anschlag
{
  const x = buf(1.4);
  const scrape = buf(1.4);
  for (let i = 0; i < scrape.length; i++) {
    const t = i / SR;
    scrape[i] = t < 0.22 ? rnd() * (0.6 + 0.4 * Math.sin(2 * Math.PI * 38 * t)) * Math.min(1, t / 0.02) * (1 - t / 0.22) : 0;
  }
  const s = bandpass(scrape, 2200, 3);
  const P = [212, 517, 893, 1347, 2210];
  for (let i = 0; i < x.length; i++) {
    const t = i / SR;
    let v = 0.5 * s[i];
    const tc = t - 0.24;
    if (tc > 0) {
      P.forEach((f, k) => (v += (Math.sin(2 * Math.PI * f * tc + k) * env(tc, 0.0008, 0.5 / (1 + k * 0.6))) / (1 + k * 0.5)));
      v += rnd() * env(tc, 0.0005, 0.012) * 0.8;
      v += Math.sin(2 * Math.PI * 70 * tc) * env(tc, 0.002, 0.12) * 0.9;
    }
    x[i] = v;
  }
  write('uh-bolt', x);
}

// Schwere Tür: tiefes Knarren, Luftzug, Nachhall
{
  const x = buf(2.6);
  const air = buf(2.6);
  for (let i = 0; i < air.length; i++) air[i] = rnd();
  const wind = lowpass(bandpass(air, 500, 0.7), 1400);
  let ph = 0;
  for (let i = 0; i < x.length; i++) {
    const t = i / SR;
    // Knarren: Sägezahn mit unregelmäßigen Stößen, Tonhöhe sinkt
    const f = 95 - 35 * Math.min(1, t / 1.4) + 6 * Math.sin(2 * Math.PI * 7 * t);
    ph += f / SR;
    const saw = 2 * (ph % 1) - 1;
    const stick = 0.55 + 0.45 * Math.sign(Math.sin(2 * Math.PI * 13 * t + Math.sin(t * 5)));
    const creak = saw * stick * Math.min(1, t / 0.08) * Math.max(0, 1 - t / 1.5);
    const swell = Math.min(1, t / 0.9) * Math.exp(-Math.max(0, t - 1.0) / 0.7);
    x[i] = 0.35 * creak + 1.6 * wind[i] * swell + 0.7 * Math.sin(2 * Math.PI * 48 * t) * env(t, 0.01, 0.6);
  }
  const y = lowpass(x, 3500);
  write('uh-door', y);
}

// Rückspulen: Quietschen, das hochläuft, mit Bandrauschen
{
  const x = buf(0.9);
  const noise = buf(0.9);
  for (let i = 0; i < noise.length; i++) noise[i] = rnd();
  const hiss = bandpass(noise, 4500, 1.2);
  let ph = 0;
  for (let i = 0; i < x.length; i++) {
    const t = i / SR;
    const f = 700 + 2600 * Math.pow(t / 0.9, 0.7) + 140 * Math.sin(2 * Math.PI * 23 * t);
    ph += f / SR;
    const e = Math.min(1, t / 0.05) * Math.min(1, (0.9 - t) / 0.12);
    x[i] = e * (0.5 * Math.sin(2 * Math.PI * ph) * (0.6 + 0.4 * Math.sin(2 * Math.PI * 31 * t)) + 0.5 * hiss[i]);
  }
  write('uh-rewind', x);
}

// Riss: Knacken in Salven, tiefes Grollen
{
  const x = buf(1.6);
  const imp = buf(1.6);
  for (let k = 0; k < 26; k++) {
    const at = Math.floor((0.02 + Math.pow(k / 26, 1.6) * 0.5) * SR);
    const amp = 1 - k / 30;
    for (let j = 0; j < 0.004 * SR && at + j < imp.length; j++) imp[at + j] += rnd() * amp * Math.exp(-j / SR / 0.0012);
  }
  const crack = bandpass(imp, 2400, 1.5);
  const rum = buf(1.6);
  for (let i = 0; i < rum.length; i++) rum[i] = rnd();
  const low = lowpass(lowpass(rum, 120), 120);
  for (let i = 0; i < x.length; i++) {
    const t = i / SR;
    x[i] = 1.2 * crack[i] + 6 * low[i] * env(t, 0.03, 0.5) + 0.6 * Math.sin(2 * Math.PI * 41 * t) * env(t, 0.01, 0.4);
  }
  write('uh-crack', x);
}
