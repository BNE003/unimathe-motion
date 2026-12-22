// Timeline des Klausurvideos „DI-Methode: ∫ x³·e^{2x} dx“ (Mathe 1).
// Aufnahme di-take1.mp3 (92,48 s, Chris, eleven_v4, 721 Credits). Abschnitte aus tools/pauses.mjs (Mindestpause 0,25 s),
// Wortmarken aus den kürzeren Pausen (0,06 s). Lückenloser Schnitt an den leisesten Pausenstellen (VOICE_PIECES).

export const VOICE = 'voice/di-take1.mp3';
export const MUSIC = 'music-di.wav';

const S: [number, number][] = [
  [0, 5.02], // 0 Für diese Mathe-eins-Klausuraufgabe müsstest du normalerweise dreimal partiell integrieren.
  [5.48, 7.88], // 1 Mit diesem Trick (5.85) reicht eine einzige Tabelle.
  [8.42, 10.52], // 2 Das Ganze nennt sich D-I-Methode (9.54).
  [11.08, 14.08], // 3 D steht für Differenzieren (11.75) und I (12.98) für Integrieren (13.3).
  [14.64, 18.62], // 4 Das Polynom (14.8) schreiben wir nach links und die Exponentialfunktion (16.7) nach rechts.
  [19.18, 23.62], // 5 Auf der linken Seite leiten wir jetzt einfach so lange ab, bis wir bei null angekommen sind.
  [24.16, 26.62], // 6 Aus X hoch drei wird drei X Quadrat (25.6),
  [26.98, 27.92], // 7 dann sechs X,
  [28.28, 28.92], // 8 dann sechs
  [29.28, 30.12], // 9 und schließlich null.
  [30.8, 33.3], // 10 Auf der rechten Seite machen wir genau das Gegenteil.
  [33.74, 35.0], // 11 Wir integrieren immer wieder.
  [35.56, 39.68], // 12 Die Stammfunktion von E hoch zwei X (36.54) ist ein Halb (38.14) E hoch zwei X.
  [40.1, 44.66], // 13 Und weil wir bei jeder weiteren Integration wieder durch zwei teilen (42.0), entstehen ein Viertel (43.9),
  [44.92, 45.58], // 14 ein Achtel
  [45.86, 47.2], // 15 und schließlich ein Sechzehntel (46.45).
  [47.76, 52.0], // 16 Jetzt starten wir links mit einem Plus (49.28) und wechseln in jeder Zeile (50.6) das Vorzeichen.
  [52.54, 54.24], // 17 Und jetzt kommt der eigentliche Trick.
  [54.74, 59.76], // 18 Wir multiplizieren einfach diagonal (56.12) nach rechts unten und übernehmen (57.8) das jeweilige Vorzeichen (59.18).
  [60.24, 60.62], // 19 Also
  [60.94, 63.92], // 20 X hoch drei mal ein Halb (62.2) E hoch zwei X.
  [64.54, 68.22], // 21 Minus drei X Quadrat (65.08) mal ein Viertel (66.6) E hoch zwei X.
  [68.86, 72.26], // 22 Plus sechs X (69.4) mal ein Achtel (70.3) E hoch zwei X.
  [72.78, 76.36], // 23 Und minus sechs (73.26) mal ein Sechzehntel (74.2) E hoch zwei X.
  [76.96, 78.02], // 24 Jetzt nur noch kürzen,
  [78.38, 82.02], // 25 E hoch zwei X ausklammern (79.2) und die Integrationskonstante (80.4) ergänzen.
  [82.5, 87.76], // 26 Und schon haben wir dreimal partiell integriert, ohne einmal die lange Formel (85.9) hinschreiben zu müssen.
  [88.4, 90.32], // 27 UniMathe im App- und Play Store –
  [90.68, 92.48], // 28 für deine nächste Matheklausur.
];

// Stille nach einem Abschnitt im Video; ohne Eintrag bleibt die Pause der Aufnahme
const GAP: Record<number, number> = {
  1: 0.9, // Gitter mit vier Diagonalen steht
  4: 0.7, // x³ und e^{2x} in der Tabelle
  6: 0.6,
  7: 0.6,
  8: 0.5,
  9: 1.0, // Null
  12: 0.9, // ½ e^{2x} in der Tabelle
  14: 0.4,
  15: 0.9, // I-Spalte fertig
  16: 0.8, // Tabelle vollständig
  18: 0.7,
  20: 1.0, // Term 1
  21: 1.0, // Term 2
  22: 1.0, // Term 3
  23: 2.3, // Term 4, dann alle Pfeile: Bild zum Abspeichern
  24: 1.7, // Brüche kürzen
  25: 1.2, // Rahmen
  26: 0.9,
};

// Schnittpunkte: leiseste Stelle jeder Pause der Aufnahme (gemessen, 10-ms-Fenster)
const CUT = [5.37, 8.345, 11.015, 14.57, 18.985, 24.005, 26.82, 28.145, 29.205, 30.73, 33.575, 35.34, 40.03, 44.835, 45.795, 47.69, 52.315, 54.62, 60.045, 60.845, 64.305, 68.365, 72.635, 76.855, 78.28, 82.305, 88.335, 90.54];
const VOICE_END = 92.48;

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
  dreimal: V(3.4),
  trick: V(5.85),
  // DI-Methode
  di: V(9.54),
  diff: V(11.75),
  integ: V(13.3),
  poly: V(14.8),
  expo: V(16.7),
  // Differenzieren
  links: A(5),
  d1: V(25.6),
  d2: V(27.3),
  d3: V(28.45),
  d4: V(29.7),
  // Integrieren
  rechts: A(10),
  immer: A(11),
  stamm: A(12),
  stammE: V(36.54),
  halb: V(38.14),
  teilen: V(42.0),
  i2: V(43.9),
  i3: A(14),
  i4: V(46.45),
  // Vorzeichen
  plus: V(49.28),
  wechsel: V(50.6),
  signEnd: E(16),
  // Trick
  trick2: A(17),
  diag: V(56.12),
  vorz: V(57.8),
  also: A(19),
  // je Term: Vorzeichen, Faktor links, Faktor rechts, Satzende
  terms: [
    {s: V(60.94), d: V(60.94), i: V(62.2), e: E(20)},
    {s: V(64.54), d: V(65.08), i: V(66.6), e: E(21)},
    {s: V(68.86), d: V(69.4), i: V(70.3), e: E(22)},
    {s: V(73.0), d: V(73.45), i: V(74.2), e: E(23)},
  ],
  alle: E(23) + 0.75, // alle vier Pfeile gleichzeitig
  // Ergebnis
  kuerz: A(24),
  aus: A(25),
  ausk: V(79.2),
  konst: V(80.4),
  box: E(25) + 0.1,
  schon: A(26),
  formel: V(85.9),
  // CTA
  cta: A(27),
  stores: V(89.1),
};

// Untertitel: [Start, Ende] in Sekunden der Sprachdatei, Text (^{…} wird hochgestellt). Im CTA keine.
const SUB: [number, number, string][] = [
  [0, 5.02, 'Für diese Mathe-1-Klausuraufgabe müsstest du normalerweise dreimal partiell integrieren.'],
  [5.48, 7.88, 'Mit diesem Trick reicht eine einzige Tabelle.'],
  [8.42, 10.52, 'Das Ganze nennt sich DI-Methode.'],
  [11.08, 14.08, 'D steht für Differenzieren und I für Integrieren.'],
  [14.64, 18.62, 'Das Polynom schreiben wir nach links und die Exponentialfunktion nach rechts.'],
  [19.18, 23.62, 'Auf der linken Seite leiten wir jetzt einfach so lange ab, bis wir bei 0 angekommen sind.'],
  [24.16, 26.62, 'Aus x^{3} wird 3x^{2},'],
  [26.98, 28.92, 'dann 6x, dann 6'],
  [29.28, 30.12, 'und schließlich 0.'],
  [30.8, 35.0, 'Auf der rechten Seite machen wir genau das Gegenteil. Wir integrieren immer wieder.'],
  [35.56, 39.68, 'Die Stammfunktion von e^{2x} ist 1/2 e^{2x}.'],
  [40.1, 47.2, 'Und weil wir bei jeder weiteren Integration wieder durch 2 teilen, entstehen 1/4, 1/8 und schließlich 1/16.'],
  [47.76, 52.0, 'Jetzt starten wir links mit einem Plus und wechseln in jeder Zeile das Vorzeichen.'],
  [52.54, 54.24, 'Und jetzt kommt der eigentliche Trick.'],
  [54.74, 59.76, 'Wir multiplizieren einfach diagonal nach rechts unten und übernehmen das jeweilige Vorzeichen.'],
  [60.24, 63.92, 'Also x^{3} mal 1/2 e^{2x}.'],
  [64.54, 68.22, 'Minus 3x^{2} mal 1/4 e^{2x}.'],
  [68.86, 72.26, 'Plus 6x mal 1/8 e^{2x}.'],
  [72.78, 76.36, 'Und minus 6 mal 1/16 e^{2x}.'],
  [76.96, 82.02, 'Jetzt nur noch kürzen, e^{2x} ausklammern und die Integrationskonstante ergänzen.'],
  [82.5, 87.76, 'Und schon haben wir dreimal partiell integriert, ohne einmal die lange Formel hinschreiben zu müssen.'],
];
export const SUBTITLES: [number, number, string][] = SUB.map(([a, b, s]) => [V(a), V(b), s]);
