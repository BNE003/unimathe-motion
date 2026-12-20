// Timeline des Klausurvideos „Taylorpolynom von e^{x²}·cos x ohne Ableiten“ (Mathe 2).
// Aufnahme tp-take1.mp3 (107,0 s, Chris, eleven_v4, 796 Credits). Abschnitte aus tools/pauses.mjs (Mindestpause 0,25 s),
// Wortmarken aus den kürzeren Pausen (0,06 s). Schnitt wie im PI-Video: lückenlos an den leisesten Pausenstellen (VOICE_PIECES).

export const VOICE = 'voice/tp-take1.mp3';
export const MUSIC = 'music-tp.wav';

const S: [number, number][] = [
  [0, 2.3], // 0 Taylorpolynome in der Mathe-zwei-Klausur.
  [2.84, 4.72], // 1 Sieht nach viermal (3.36) Ableiten (3.84) aus, oder?
  [5.36, 9.52], // 2 Tatsächlich kannst du diese Aufgabe lösen, ohne ein einziges Mal (7.54) abzuleiten (8.1).
  [10.12, 13.4], // 3 Die Taylorreihen von E hoch X (10.92) und Kosinus (11.7) kennst du schon,
  [13.66, 15.38], // 4 das Ableiten steckt da bereits drin.
  [15.94, 18.14], // 5 Im Exponenten steht aber X Quadrat (17.32).
  [18.6, 21.22], // 6 Also ersetzen wir jedes X (20.36) durch X Quadrat.
  [21.78, 26.52], // 7 Aus X Quadrat zum Quadrat (22.84) durch zwei Fakultät (23.5) wird (24.22) X hoch vier halbe (24.94).
  [26.98, 28.22], // 8 Wir brauchen nur Grad vier.
  [28.78, 32.28], // 9 Alles ab X hoch sechs wird zu (29.94) Groß O von X hoch sechs (30.72):
  [32.7, 34.84], // 10 Terme, die für kleine X winzig sind.
  [35.46, 36.24], // 11 Beim Kosinus:
  [36.64, 40.46], // 12 eins minus X Quadrat halbe (36.64) plus X hoch vier (38.4) durch vierundzwanzig (39.3).
  [41.12, 44.38], // 13 Jetzt multiplizieren wir aus und sortieren (43.0) direkt nach Potenzen.
  [44.88, 45.48], // 14 Ohne X:
  [45.9, 47.62], // 15 eins mal eins, also eins (47.24).
  [48.12, 49.82], // 16 X Quadrat kommt zweimal vor:
  [50.26, 54.02], // 17 X Quadrat mal eins (50.26) und eins mal minus X Quadrat halbe (52.12).
  [54.44, 54.92], // 18 Zusammen
  [55.18, 56.14], // 19 X Quadrat halbe.
  [56.66, 58.4], // 20 X hoch vier kommt dreimal vor:
  [58.88, 62.28], // 21 X hoch vier durch vierundzwanzig (58.88), minus X hoch vier halbe (60.86)
  [62.54, 64.22], // 22 und plus X hoch vier halbe.
  [64.66, 66.22], // 23 Die beiden Halben heben sich auf.
  [66.66, 69.24], // 24 Übrig bleibt X hoch vier durch vierundzwanzig (67.98).
  [69.72, 73.72], // 25 X hoch vier halbe mal minus X Quadrat halbe (70.8) wäre schon X hoch sechs (72.2).
  [74, 74.78], // 26 Das brauchen wir nicht.
  [75.26, 81.6], // 27 Also ist T vier von X (76.1) gleich eins plus X Quadrat halbe (78.08) plus X hoch vier durch vierundzwanzig (79.52).
  [82.28, 85.98], // 28 Und jetzt siehst du, warum der zweite Aufgabenteil (83.62) plötzlich so einfach wird.
  [86.5, 87.92], // 29 Wir setzen unser Ergebnis ein,
  [88.24, 89.18], // 30 diesmal mit Rest.
  [89.66, 90.94], // 31 Die Einsen heben sich auf,
  [91.34, 92.62], // 32 die X Quadrat halbe auch.
  [93.18, 94.4], // 33 Wir kürzen X hoch vier.
  [94.84, 98.44], // 34 Übrig bleibt ein Vierundzwanzigstel (95.48) plus O von X Quadrat (96.7),
  [98.78, 99.98], // 35 und das geht gegen null.
  [100.42, 102.6], // 36 Der Grenzwert ist ein Vierundzwanzigstel (101.5).
  [103.14, 104.96], // 37 UniMathe im App- und Play Store –
  [105.28, 107.04], // 38 für deine nächste Matheklausur.
];

// Stille nach einem Abschnitt im Video; ohne Eintrag bleibt die Pause der Aufnahme
const GAP: Record<number, number> = {
  2: 0.9, // Hook: Ableitungen gestrichen, Karte gleitet hoch
  4: 0.8, // beide Reihen stehen
  6: 1.0, // x → x² eingesetzt
  7: 0.8, // x⁴/2 vereinfacht
  10: 0.8, // O(x⁶) erklärt
  12: 1.0, // cos-Reihe fertig
  13: 0.9, // Produkt und Spalten stehen
  15: 0.5,
  19: 0.8, // x²/2
  22: 0.6,
  23: 0.9, // Aufheben
  24: 0.6,
  26: 0.7, // Rest
  27: 1.5, // T₄ im Rahmen
  28: 0.6, // Grenzwert holt sich die Bühne
  30: 0.7, // eingesetzt
  32: 0.7, // gestrichen
  33: 0.6, // gekürzt
  35: 0.6,
  36: 1.3, // Ergebnis 1/24
};

// Schnittpunkte: leiseste Stelle jeder Pause der Aufnahme (gemessen, 10-ms-Fenster)
const CUT = [2.615, 5.1, 9.91, 13.54, 15.475, 18.455, 21.74, 26.765, 28.73, 32.49, 35.31, 36.575, 41.04, 44.84, 45.715, 47.875, 50.215, 54.26, 55.065, 56.615, 58.84, 62.315, 64.5, 66.57, 69.67, 73.93, 75.14, 82.21, 86.42, 88.19, 89.6, 91.235, 93.065, 94.78, 98.635, 100.33, 103.075, 105.14];
const VOICE_END = 107.04;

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
export const TOTAL = Math.round((LAST.at + (LAST.to - LAST.from) + 1.0) * 10) / 10;

export const T = {
  // Hook
  pill: 2.0, // App-Einblendung
  viermal: V(3.36),
  ableiten: V(3.84),
  ohne: V(7.54),
  compact: E(2) + 0.15, // Karte gleitet kompakt nach oben
  // Reihen
  reihen: A(3),
  eReihe: V(10.92),
  cReihe: V(11.7),
  drin: A(4),
  // Einsetzen
  expo: A(5),
  expoX2: V(17.32),
  ersetzen: A(6),
  jedes: V(20.36),
  aus: A(7),
  zumQ: V(22.84),
  fak: V(23.5),
  x4h: V(24.94),
  grad4: A(8),
  ab6: A(9),
  grossO: V(30.72),
  winzig: A(10),
  kos: A(11),
  kq: V(36.64),
  k4: V(38.4),
  k24: V(39.3),
  // Ausmultiplizieren
  mult: A(13),
  sort: V(43.0),
  ohneX: A(14),
  m00: A(15),
  m00r: V(47.24),
  x2zwei: A(16),
  m20: A(17),
  m02: V(52.12),
  zus: A(18),
  x2h: A(19),
  x4drei: A(20),
  m04: A(21),
  m22: V(60.86),
  m40: A(22),
  heben: A(23),
  uebrig: A(24),
  m6: A(25),
  m6r: V(72.2),
  rest: A(26),
  also: A(27),
  T4: V(76.1),
  t1: V(78.08),
  t4: V(79.52),
  // Grenzwert
  teilb: A(28),
  zweiter: V(83.62),
  einsetzen: A(29),
  mitRest: A(30),
  einsen: A(31),
  halbe: A(32),
  kuerzen: A(33),
  bleibt: A(34),
  q24: V(95.48),
  oX2: V(96.7),
  null: A(35),
  grenz: A(36),
  res: V(101.5),
  // CTA
  cta: A(37),
  stores: V(104.1),
  fuer: A(38),
};

// Untertitel: [Start, Ende] in Sekunden der Sprachdatei, Text. Im CTA keine.
const SUB: [number, number, string][] = [
  [0, 2.3, 'Taylorpolynome in der Mathe-2-Klausur.'],
  [2.84, 4.72, 'Sieht nach viermal Ableiten aus, oder?'],
  [5.36, 9.52, 'Tatsächlich kannst du diese Aufgabe lösen, ohne ein einziges Mal abzuleiten.'],
  [10.12, 15.38, 'Die Taylorreihen von eˣ und cos(x) kennst du schon – das Ableiten steckt da bereits drin.'],
  [15.94, 21.22, 'Im Exponenten steht aber x². Also ersetzen wir jedes x durch x².'],
  [21.78, 26.52, 'Aus (x²)² durch 2! wird x⁴/2.'],
  [26.98, 32.28, 'Wir brauchen nur Grad 4. Alles ab x⁶ wird zu O(x⁶):'],
  [32.7, 34.84, 'Terme, die für kleine x winzig sind.'],
  [35.46, 40.46, 'Beim Kosinus: 1 − x²/2 + x⁴/24.'],
  [41.12, 44.38, 'Jetzt multiplizieren wir aus und sortieren direkt nach Potenzen.'],
  [44.88, 47.62, 'Ohne x: 1 · 1, also 1.'],
  [48.12, 54.02, 'x² kommt zweimal vor: x² · 1 und 1 · (−x²/2).'],
  [54.44, 56.14, 'Zusammen x²/2.'],
  [56.66, 64.22, 'x⁴ kommt dreimal vor: x⁴/24, −x⁴/2 und +x⁴/2.'],
  [64.66, 69.24, 'Die beiden Halben heben sich auf. Übrig bleibt x⁴/24.'],
  [69.72, 74.78, 'x⁴/2 · (−x²/2) wäre schon x⁶. Das brauchen wir nicht.'],
  [75.26, 81.6, 'Also ist T₄(x) = 1 + x²/2 + x⁴/24.'],
  [82.28, 85.98, 'Und jetzt siehst du, warum der zweite Aufgabenteil plötzlich so einfach wird.'],
  [86.5, 89.18, 'Wir setzen unser Ergebnis ein, diesmal mit Rest.'],
  [89.66, 92.62, 'Die Einsen heben sich auf, die x²/2 auch.'],
  [93.18, 99.98, 'Wir kürzen x⁴. Übrig bleibt 1/24 + O(x²), und das geht gegen 0.'],
  [100.42, 102.6, 'Der Grenzwert ist 1/24.'],
];
export const SUBTITLES: [number, number, string][] = SUB.map(([a, b, s]) => [V(a), V(b), s]);
