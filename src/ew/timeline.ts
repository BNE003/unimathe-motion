// Timeline des Klausurvideos „Eigenwerte ohne charakteristisches Polynom“ (Mathe 1).
// Aufnahme ew-take1.mp3 (102,24 s, Chris, eleven_v4, 819 Credits). Abschnitte aus tools/pauses.mjs, Wortmarken per
// Abgleich mit einer Vergleichsstimme gemessen (DTW). Lückenloser Schnitt an den leisesten Pausenstellen (VOICE_PIECES).
// Zusätzliche Stille (GAP) nur am Satzende (Satzzeichen im Text) und nur in Pausen ab MIN_PAUSE.

export const VOICE = 'voice/ew-take1.mp3';
export const MUSIC = 'music-ew.wav';

const S: [number, number, string][] = [
  [0, 5.12, 'Für diese Mathe-eins-Klausuraufgabe müsstest du normalerweise ein Polynom dritten Grades lösen.'], // 0
  [5.68, 7.22, 'Aber wenn du genau hinschaust,'], // 1
  [7.4, 9.98, 'kannst du den ersten Eigenwert direkt ablesen.'], // 2
  [10.6, 13.18, 'Schau dir einmal die einzelnen Zeilen dieser Matrix an.'], // 3
  [13.9, 16.6, 'Vier plus eins plus eins ergibt sechs.'], // 4
  [17.38, 20.46, 'Eins plus drei plus zwei ergibt ebenfalls sechs.'], // 5
  [20.98, 22.68, 'Und auch die letzte Zeile ergibt sechs.'], // 6
  [23.32, 24.38, 'Und jetzt kommt der Trick.'], // 7
  [24.88, 27.6, 'Wenn alle Zeilensummen einer Matrix gleich sind,'], // 8
  [27.88, 30.12, 'dann ist genau diese Summe ein Eigenwert.'], // 9
  [30.7, 31.08, 'Warum?'], // 10
  [31.58, 35.18, 'Multiplizieren wir die Matrix mit einem Vektor aus lauter Einsen,'], // 11
  [35.4, 37.28, 'erhalten wir genau denselben Vektor,'], // 12
  [37.48, 38.86, 'nur mit sechs multipliziert.'], // 13
  [39.36, 43.58, 'Und das ist genau die Definition eines Eigenvektors zum Eigenwert sechs.'], // 14
  [44.38, 46.92, 'Aber wie finden wir jetzt die beiden anderen Eigenwerte?'], // 15
  [47.6, 49.82, 'Dafür nutzen wir zwei weitere Eigenschaften.'], // 16
  [50.46, 53.58, 'Die Summe aller Eigenwerte entspricht der Spur der Matrix.'], // 17
  [53.96, 55.92, 'Also der Summe ihrer Hauptdiagonale.'], // 18
  [56.62, 59.02, 'Vier plus drei plus drei ergibt zehn.'], // 19
  [59.6, 61.34, 'Da wir einen Eigenwert bereits kennen,'], // 20
  [61.66, 63.9, 'müssen die beiden anderen zusammen vier ergeben.'], // 21
  [64.66, 69.32, 'Die zweite Eigenschaft ist, dass das Produkt aller Eigenwerte der Determinante entspricht.'], // 22
  [69.8, 71.96, 'Und die berechnen wir mit der Regel von Sarrus.'], // 23
  [72.66, 76.74, 'Wir multiplizieren die drei absteigenden Diagonalen und addieren die Ergebnisse.'], // 24
  [77.44, 80.98, 'Anschließend ziehen wir die Produkte der drei aufsteigenden Diagonalen ab.'], // 25
  [81.54, 82.84, 'Damit erhalten wir achtzehn.'], // 26
  [83.56, 84.68, 'Und jetzt bist du dran.'], // 27
  [85.24, 89.1, 'Welche beiden Zahlen ergeben addiert vier und multipliziert drei?'], // 28
  [89.98, 90.32, 'Genau.'], // 29
  [90.72, 91.62, 'Eins und drei.'], // 30
  [92.04, 94.72, 'Und damit haben wir alle drei Eigenwerte bestimmt,'], // 31
  [94.96, 97.6, 'ohne das charakteristische Polynom aufstellen zu müssen.'], // 32
  [98.28, 100.08, 'UniMathe im App- und Play Store'], // 33
  [100.44, 102.24, 'für deine nächste Matheklausur.'], // 34
];

// Stille nach einem Abschnitt im Video; ohne Eintrag bleibt die Pause der Aufnahme
const GAP: Record<number, number> = {
  2: 1.0, // Lichtstreifen über die Zeilen
  4: 1.1, // 6 wandert neben die Zeile
  5: 1.1,
  6: 1.1,
  9: 2.0, // λ₁ = 6, Hinweis lesen
  13: 1.0, // 6 · (1, 1, 1)
  14: 1.6, // A v = λ v
  15: 0.8,
  16: 0.8,
  19: 1.1, // 10 wandert in die Gleichung
  21: 1.9, // λ₂ + λ₃ = 4 ablegen
  23: 1.0, // Spalten angehängt
  24: 1.2, // dritte grüne Diagonale
  25: 2.6, // dritte rote Diagonale, Summe
  26: 4.4, // 6 · λ₂ · λ₃ = 18, durch 6
  28: 2.4, // Denkpause
  30: 1.3, // Haken
  32: 2.4, // Zusammenfassung lesen
};

// Schnittpunkte: leiseste Stelle jeder Pause der Aufnahme (gemessen, 10-ms-Fenster)
const CUT = [5.35, 7.275, 10.53, 13.435, 16.77, 20.765, 23.145, 24.56, 27.765, 30.325, 31.34, 35.345, 37.405, 38.995, 44.295, 47.145, 50.22, 53.845, 56.12, 59.255, 61.595, 64.575, 69.645, 72.36, 76.96, 81.38, 83.505, 84.98, 89.785, 90.645, 91.81, 94.91, 98.23, 100.295];
const VOICE_END = 102.24;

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
const MIN_PAUSE = 0.4;
Object.keys(GAP).forEach((k) => {
  const i = Number(k);
  if (!/[.?]$/.test(S[i][2])) throw new Error(`Stille nach Abschnitt ${i} liegt nicht am Satzende`);
  if (S[i + 1][0] - S[i][1] < MIN_PAUSE - 1e-6) throw new Error(`Stille nach Abschnitt ${i} liegt nicht in einer Satzpause`);
});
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
  det: 0.8,
  mat: 1.75,
  poly: V(3.4),
  dritten: V(3.99),
  schau: V(6.36),
  ab: V(9.35),
  // Zeilensummen
  zeilen: A(3),
  r1: A(4),
  r2: A(5),
  r3: A(6),
  trick: V(24.14),
  gleich: V(26.96),
  summe: V(28.9),
  eigen: V(29.6),
  // Warum
  warum: A(10),
  mult: A(11),
  vektor: V(33.4),
  einsen: V(34.6),
  sechs: V(37.86),
  def: V(40.6),
  defV: V(41.56),
  defL: V(42.67),
  // Spur
  wie: A(15),
  beiden: V(45.61),
  sum: V(50.57),
  spur: V(52.6),
  haupt: V(55.05),
  vier: A(19),
  zehn: V(58.72),
  kennen: V(60.35),
  minus: V(61.62),
  zus4: V(63.0),
  legS: E(21) + 0.85,
  // Determinante
  prod: V(66.4),
  detA: V(68.06),
  regel: V(70.7),
  gruen: V(72.75),
  rot: V(77.6),
  sumD: E(25) + 0.95,
  acht: V(82.39),
  back: E(26) + 0.55,
  legP: E(26) + 3.6, // Rahmen um λ₂ · λ₃ = 3
  // Mitraten
  dran: A(27),
  welche: V(85.4),
  add4: V(86.8),
  mal3: V(87.81),
  pause: E(28) + 0.1,
  auf: V(90.72) - 0.3,
  haken: V(91.5),
  // Ergebnis
  fertig: A(31),
  alle: V(93.15),
  ohne: A(32),
  // CTA
  cta: A(33),
  stores: V(99.15),
};

// Untertitel: [Start, Ende] in Sekunden der Sprachdatei. Im CTA keine.
const SUB: [number, number, string][] = [
  [0, 5.12, 'Für diese Mathe-1-Klausuraufgabe müsstest du normalerweise ein Polynom dritten Grades lösen.'],
  [5.68, 9.98, 'Aber wenn du genau hinschaust, kannst du den ersten Eigenwert direkt ablesen.'],
  [10.6, 13.18, 'Schau dir einmal die einzelnen Zeilen dieser Matrix an.'],
  [13.9, 16.6, '4 plus 1 plus 1 ergibt 6.'],
  [17.38, 20.46, '1 plus 3 plus 2 ergibt ebenfalls 6.'],
  [20.98, 22.68, 'Und auch die letzte Zeile ergibt 6.'],
  [23.32, 24.38, 'Und jetzt kommt der Trick.'],
  [24.88, 30.12, 'Wenn alle Zeilensummen einer Matrix gleich sind, dann ist genau diese Summe ein Eigenwert.'],
  [30.7, 31.08, 'Warum?'],
  [31.58, 35.3, 'Multiplizieren wir die Matrix mit einem Vektor aus lauter Einsen,'],
  [35.4, 38.86, 'erhalten wir genau denselben Vektor, nur mit 6 multipliziert.'],
  [39.36, 43.58, 'Und das ist genau die Definition eines Eigenvektors zum Eigenwert 6.'],
  [44.38, 46.92, 'Aber wie finden wir jetzt die beiden anderen Eigenwerte?'],
  [47.6, 49.82, 'Dafür nutzen wir zwei weitere Eigenschaften.'],
  [50.46, 53.58, 'Die Summe aller Eigenwerte entspricht der Spur der Matrix.'],
  [53.96, 55.92, 'Also der Summe ihrer Hauptdiagonale.'],
  [56.62, 59.02, '4 plus 3 plus 3 ergibt 10.'],
  [59.6, 63.9, 'Da wir einen Eigenwert bereits kennen, müssen die beiden anderen zusammen 4 ergeben.'],
  [64.66, 69.32, 'Die zweite Eigenschaft ist, dass das Produkt aller Eigenwerte der Determinante entspricht.'],
  [69.8, 71.96, 'Und die berechnen wir mit der Regel von Sarrus.'],
  [72.66, 76.74, 'Wir multiplizieren die drei absteigenden Diagonalen und addieren die Ergebnisse.'],
  [77.44, 80.98, 'Anschließend ziehen wir die Produkte der drei aufsteigenden Diagonalen ab.'],
  [81.54, 82.84, 'Damit erhalten wir 18.'],
  [83.56, 84.68, 'Und jetzt bist du dran.'],
  [85.24, 89.1, 'Welche beiden Zahlen ergeben addiert 4 und multipliziert 3?'],
  [89.98, 91.62, 'Genau. 1 und 3.'],
  [92.04, 94.85, 'Und damit haben wir alle drei Eigenwerte bestimmt,'],
  [94.96, 97.6, 'ohne das charakteristische Polynom aufstellen zu müssen.'],
];
export const SUBTITLES: [number, number, string][] = SUB.map(([a, b, s]) => [V(a), V(b), s]);
