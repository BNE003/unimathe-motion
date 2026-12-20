// Timeline des Klausurvideos „Stammfunktion von e^{2x} cos x“ (partielle Integration).
// Aufnahme pi-take1.mp3 (137,2 s, Chris, eleven_v4, 957 Credits). Abschnitte aus tools/pauses.mjs (Mindestpause 0,25 s),
// Wortmarken aus den kürzeren Pausen (0,07 s). Schnitt wie im Grenzwert-Video (lückenlos, VOICE_PIECES).

export const VOICE = 'voice/pi-take1.mp3';
export const MUSIC = 'music-pi.wav';

const S: [number, number][] = [
  [0, 2.6], // 0 Mathe eins Klausuraufgabe – acht Punkte.
  [3.54, 7.34], // 1 Bei diesem Integral denkst du mitten in der Rechnung (5.08), dass du etwas falsch gemacht hast.
  [8.04, 9.9], // 2 Dabei bist du genau auf dem richtigen Weg.
  [10.4, 15.12], // 3 Gesucht ist eine Stammfunktion von E hoch zwei X (11.76) mal Kosinus von X (13.58).
  [15.84, 17.7], // 4 Unter dem Integral steht ein Produkt,
  [17.98, 20.7], // 5 und genau dafür gibt es die partielle Integration.
  [21.3, 21.78], // 6 Die Formel:
  [22.28, 26.06], // 7 Das Integral von U mal V Strich (24.1) ist U mal V (25.22),
  [26.38, 28.96], // 8 minus das Integral von U Strich mal V.
  [29.78, 32.48], // 9 E hoch zwei X bleibt beim Ableiten (31.04) fast gleich.
  [32.86, 37.9], // 10 Also wählen wir U gleich (33.84) E hoch zwei X und V Strich gleich (35.96) Kosinus von X.
  [38.58, 43.02], // 11 Dann ist U Strich zwei E hoch zwei X (39.72), und V ist Sinus von X (42.26).
  [43.7, 44.24], // 12 Eingesetzt:
  [44.96, 51.8], // 13 E hoch zwei X mal Sinus von X, minus (47.34) zwei mal das Integral (47.96) von E hoch zwei X mal Sinus von X (49.74).
  [52.5, 53.74], // 14 Und hier stutzen viele.
  [54.2, 56.52], // 15 Das neue Integral ist kein bisschen einfacher (55.36).
  [57.14, 58.24], // 16 Hast du etwas falsch gemacht?
  [58.82, 59.18], // 17 Nein.
  [59.74, 61.78], // 18 Wir integrieren einfach noch einmal partiell.
  [62.48, 64.78], // 19 Wieder ist U gleich E hoch zwei X (63.16).
  [65.42, 69.9], // 20 V Strich ist jetzt Sinus von X (66.5), also ist V (67.5) minus Kosinus von X (68.16).
  [70.52, 74.06], // 21 Das ergibt minus E hoch zwei X (71.04) mal Kosinus von X.
  [74.66, 76.24], // 22 Minus mal minus wird plus (75.9),
  [76.56, 81.64], // 23 also plus (77.06) zwei mal das Integral (77.48) von E hoch zwei X mal Kosinus von X (79.2).
  [82.36, 82.84], // 24 Moment.
  [83.34, 85.2], // 25 Schau dir dieses Integral genau an.
  [85.7, 88.44], // 26 Das ist exakt das Integral (86.48), mit dem wir angefangen haben!
  [89.04, 90.2], // 27 Wir nennen beide I (89.98).
  [90.8, 95.5], // 28 Wir setzen alles in die erste Zeile ein und multiplizieren (≈92.9) die minus Zwei (≈93.6) in die Klammer.
  [96.16, 97.94], // 29 Jetzt steht I (96.82) auf beiden Seiten.
  [98.4, 100.72], // 30 Das ist keine Sackgasse, sondern eine Gleichung (99.32).
  [101.36, 104.74], // 31 Plus vier I (101.36) auf beiden Seiten (102.58) ergibt links (103.7) fünf I (104.24).
  [105.4, 106.3], // 32 Wir teilen durch fünf,
  [106.72, 110.08], // 33 klammern E hoch zwei X aus und ergänzen (108.54) die Konstante C.
  [110.74, 111.46], // 34 Das Ergebnis:
  [112.1, 114.86], // 35 F von X ist E hoch zwei X durch fünf (113.4),
  [115.2, 119.14], // 36 mal zwei Kosinus von X, plus Sinus von X (117.16), plus C (118.52).
  [119.96, 121.44], // 37 Zur Probe leiten wir F ab.
  [121.98, 127.32], // 38 Die Sinusterme heben sich weg, und übrig bleibt genau (123.62) E hoch zwei X mal Kosinus von X (125.08).
  [128.36, 137.2], // 39 Wenn du solche Aufgaben … findest du in UniMathe (131.7) komplette Probeklausuren, Übungsaufgaben (134.42) und animierte Erklärvideos (135.46).
];

// Stille nach einem Abschnitt im Video; ohne Eintrag bleibt die Pause der Aufnahme
const GAP: Record<number, number> = {
  2: 0.6, // Hook steht
  5: 0.7, // partielle Integration
  8: 0.9, // Formel steht
  10: 0.7,
  11: 0.8, // Tabelle steht
  13: 1.1, // erste Zeile steht
  17: 0.6,
  20: 0.8,
  22: 0.6,
  23: 1.0, // letztes Integral steht
  24: 1.1, // „Moment.“ – Stille
  26: 0.9, // Bogen zwischen den Integralen
  27: 0.8,
  28: 1.0, // ausmultipliziert
  29: 0.6,
  31: 0.9, // 5I
  33: 0.9,
  34: 0.6,
  36: 1.4, // Ergebnis im Rahmen
  37: 0.9,
  38: 1.3, // Probe fertig
};

// Schnittpunkte: leiseste Stelle jeder Pause der Aufnahme (gemessen, 10-ms-Fenster)
const CUT = [3.26, 7.765, 10.04, 15.75, 17.95, 20.96, 21.935, 26.295, 29.695, 32.82, 38.49, 43.615, 44.505, 52.375, 54.04, 57, 58.34, 59.395, 62.37, 65.115, 70.45, 74.415, 76.52, 82.25, 83.04, 85.395, 88.8, 90.415, 96.055, 98.16, 101.295, 105.29, 106.69, 110.235, 111.67, 115.15, 119.29, 121.815, 128.255];
const VOICE_END = 137.2;

type Clip = {from: number; to: number; at: number; i: number; a0: number; a1: number};
export const CLIPS: Clip[] = (() => {
  const out: Clip[] = [];
  let cur = 0;
  S.forEach(([from, to], i) => {
    const natural = i === 0 ? 0 : from - S[i - 1][1];
    const gap = i === 0 ? 0 : Math.max(natural, GAP[i - 1] ?? natural);
    const at = i === 0 ? 0 : cur + gap;
    out.push({from, to, at, i, a0: i === 0 ? 0 : CUT[i - 1], a1: i === S.length - 1 ? VOICE_END : CUT[i]});
    cur = at + (to - from);
  });
  return out;
})();
if (CUT.length !== S.length - 1) throw new Error('CUT passt nicht zu S');
S.forEach(([a, b], i) => {
  if (i > 0 && !(CUT[i - 1] > S[i - 1][1] && CUT[i - 1] < a)) throw new Error(`Schnitt ${i - 1} liegt nicht in der Pause`);
  if (b <= a) throw new Error(`Abschnitt ${i}`);
});

// Tonstücke: Clips ohne eingefügte Stille dazwischen laufen als ein Stück
export const VOICE_PIECES: {start: number; a0: number; a1: number}[] = (() => {
  const out: {start: number; a0: number; a1: number}[] = [];
  CLIPS.forEach((c) => {
    const start = c.at - (c.from - c.a0);
    const last = out[out.length - 1];
    if (last && Math.abs(last.start + (last.a1 - last.a0) - start) < 1e-6) last.a1 = c.a1;
    else out.push({start, a0: c.a0, a1: c.a1});
  });
  return out;
})();
// lückenlos: jedes Stück der Aufnahme genau einmal
if (Math.abs(VOICE_PIECES.reduce((s, p) => s + (p.a1 - p.a0), 0) - VOICE_END) > 1e-6) throw new Error('Stimmstücke nicht lückenlos');

// Sekunde in der Sprachdatei → Sekunde im Video
export const V = (s: number) => {
  let c = CLIPS[0];
  for (const x of CLIPS) if (x.from <= s + 1e-6) c = x;
  return c.at + (s - c.from);
};
export const A = (i: number) => CLIPS[i].at;
export const E = (i: number) => CLIPS[i].at + (CLIPS[i].to - CLIPS[i].from);

const LAST = CLIPS[CLIPS.length - 1];
export const TOTAL = Math.round((LAST.at + (LAST.to - LAST.from) + 2.2) * 10) / 10;

export const T = {
  // Hook
  frage: 1.9, // Karte gleitet hoch
  integ: V(3.3),
  mitten: V(4.6),
  falsch: V(6.3),
  weg: V(9.0),
  // Aufgabe
  gesucht: A(3),
  e2x: V(11.76),
  cos: V(13.58),
  produkt: V(16.9),
  partiell: V(19.4),
  // Formel
  formel: A(6),
  fL: A(7),
  fUV: V(25.22),
  fR: A(8),
  fast: A(9),
  ableit: V(31.04),
  waehlen: A(10),
  uIs: V(33.84),
  vIs: V(35.96),
  uS: A(11),
  u2: V(39.72),
  vSin: V(42.26),
  // 1. Runde
  eing: A(12),
  uv: A(13),
  minus1: V(47.34),
  int2: V(47.96),
  stutzen: A(14),
  einfacher: V(55.36),
  falsch2: A(16),
  nein: A(17),
  // 2. Runde
  runde2: A(18),
  uAgain: V(63.16),
  vSin2: V(66.5),
  vIsV: V(67.5),
  vCos: V(68.16),
  ergibt: A(21),
  r2uv: V(71.04),
  mm: A(22),
  plus: V(75.9),
  alsoPlus: A(23),
  r2int: V(77.48),
  r2cos: V(79.2),
  // Aha
  moment: A(24),
  schau: A(25),
  exakt: A(26),
  angef: V(86.48),
  nennen: A(27),
  iLabel: V(89.98),
  // auflösen
  einsetzen: A(28),
  minus2: V(93.4),
  klammer: V(94.6),
  beide: A(29),
  beideI: V(96.82),
  sackgasse: A(30),
  gleichung: V(99.32),
  plus4: A(31),
  links5: V(103.7),
  fuenfI: V(104.24),
  teilen: A(32),
  ausk: A(33),
  konst: V(109.3),
  // Ergebnis
  ergebnis: A(34),
  res: A(35),
  resE: V(113.4),
  res2cos: A(36),
  resSin: V(117.16),
  resC: V(118.52),
  // Probe
  probe: A(37),
  sinWeg: A(38),
  uebrig: V(123.62),
  ecos: V(125.08),
  // CTA
  cta: A(39),
  unimathe: V(131.7),
  probekl: V(132.9),
  uebung: V(134.42),
  videos: V(135.9),
};

// Untertitel: [Start, Ende] in Sekunden der Sprachdatei, Text. Im CTA keine.
const SUB: [number, number, string][] = [
  [0, 2.6, 'Mathe 1 Klausuraufgabe – 8 Punkte.'],
  [3.54, 7.34, 'Bei diesem Integral denkst du mitten in der Rechnung, dass du etwas falsch gemacht hast.'],
  [8.04, 9.9, 'Dabei bist du genau auf dem richtigen Weg.'],
  [10.4, 15.12, 'Gesucht ist eine Stammfunktion von e²ˣ · cos(x).'],
  [15.84, 20.7, 'Unter dem Integral steht ein Produkt, und genau dafür gibt es die partielle Integration.'],
  [21.3, 28.96, "Die Formel: ∫ u·v' dx = u·v − ∫ u'·v dx."],
  [29.78, 32.48, 'e²ˣ bleibt beim Ableiten fast gleich.'],
  [32.86, 37.9, "Also wählen wir u = e²ˣ und v' = cos(x)."],
  [38.58, 43.02, "Dann ist u' = 2e²ˣ, und v = sin(x)."],
  [43.7, 51.8, 'Eingesetzt: e²ˣ · sin(x) − 2 · ∫ e²ˣ · sin(x) dx.'],
  [52.5, 56.52, 'Und hier stutzen viele. Das neue Integral ist kein bisschen einfacher.'],
  [57.14, 59.18, 'Hast du etwas falsch gemacht? Nein.'],
  [59.74, 64.78, 'Wir integrieren einfach noch einmal partiell. Wieder ist u = e²ˣ.'],
  [65.42, 69.9, "v' ist jetzt sin(x), also ist v = −cos(x)."],
  [70.52, 74.06, 'Das ergibt −e²ˣ · cos(x).'],
  [74.66, 81.64, 'Minus mal minus wird plus, also + 2 · ∫ e²ˣ · cos(x) dx.'],
  [82.36, 85.2, 'Moment. Schau dir dieses Integral genau an.'],
  [85.7, 90.2, 'Das ist exakt das Integral, mit dem wir angefangen haben! Wir nennen beide I.'],
  [90.8, 95.5, 'Wir setzen alles in die erste Zeile ein und multiplizieren die −2 in die Klammer.'],
  [96.16, 100.72, 'Jetzt steht I auf beiden Seiten. Das ist keine Sackgasse, sondern eine Gleichung.'],
  [101.36, 104.74, '+ 4I auf beiden Seiten ergibt links 5I.'],
  [105.4, 110.08, 'Wir teilen durch 5, klammern e²ˣ aus und ergänzen die Konstante C.'],
  [110.74, 119.14, 'Das Ergebnis: F(x) = e²ˣ/5 · (2cos(x) + sin(x)) + C.'],
  [119.96, 127.32, 'Zur Probe leiten wir F ab. Die Sinusterme heben sich weg, und übrig bleibt genau e²ˣ · cos(x).'],
];
export const SUBTITLES: [number, number, string][] = SUB.map(([a, b, s]) => [V(a), V(b), s]);
