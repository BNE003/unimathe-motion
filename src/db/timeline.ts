// Zeitplan zu „Was ist eigentlich eine Determinante?“.
// Aufnahme db-take1.mp3 (108,2 s, Chris, eleven_v4, 907 Credits). Abschnitte aus tools/pauses.mjs, Wortmarken per
// Abgleich mit einer Vergleichsstimme gemessen (DTW). Lückenloser Schnitt an den leisesten Pausenstellen (VOICE_PIECES).
// Zusätzliche Stille (GAP) nur am Satzende (Satzzeichen im Text) und nur in Pausen ab MIN_PAUSE.

export const VOICE = 'voice/db-take1.mp3';
export const MUSIC = 'music-db.wav';

const S: [number, number, string][] = [
  [0, 3.04, 'Du kannst wahrscheinlich die Determinante einer Matrix berechnen.'], // 0
  [3.56, 6.08, 'Aber weißt du eigentlich, was diese Zahl bedeutet?'], // 1
  [6.7, 7.98, 'Warum ausgerechnet fünf?'], // 2
  [8.92, 12.62, 'Um das zu verstehen, stellen wir uns zunächst ein ganz normales Quadrat vor.'], // 3
  [13.3, 15.1, 'Beide Seiten haben die Länge eins.'], // 4
  [15.58, 18.06, 'Der Flächeninhalt beträgt also ebenfalls eins.'], // 5
  [18.74, 22.34, 'Eine Matrix kannst du dir als eine Transformation des Raumes vorstellen.'], // 6
  [22.9, 27.24, 'Dabei verrät uns die erste Spalte der Matrix, wo unser erster Basisvektor landet.'], // 7
  [27.8, 29.38, 'Und die zweite Spalte verrät uns,'], // 8
  [29.7, 31.34, 'wo der zweite Basisvektor landet.'], // 9
  [32.06, 34.8, 'Und jetzt schau dir an, was mit unserem Quadrat passiert ist.'], // 10
  [35.48, 38.3, 'Aus einer Flächeneinheit sind plötzlich fünf geworden.'], // 11
  [38.88, 41.36, 'Die Fläche ist also genau fünfmal so groß.'], // 12
  [41.9, 44.6, 'Und genau das beschreibt der Betrag der Determinante.'], // 13
  [45.26, 46.4, 'Aber Moment mal.'], // 14
  [46.88, 49.08, 'Eine Determinante kann doch auch negativ sein.'], // 15
  [49.6, 51.42, 'Wie kann eine Fläche negativ werden?'], // 16
  [52.08, 54.14, 'Die Fläche selbst bleibt natürlich positiv.'], // 17
  [54.84, 58.34, 'Das Minuszeichen verrät uns, dass sich die Orientierung umgekehrt hat.'], // 18
  [59.06, 61.32, 'In diesem Beispiel hat sich die Fläche verdoppelt'], // 19
  [61.66, 63.78, 'und die Figur wurde gleichzeitig gespiegelt.'], // 20
  [64.48, 69.08, 'Und jetzt verstehst du auch, warum eine Matrix mit Determinante null keine Inverse besitzt.'], // 21
  [69.72, 71.7, 'Schau dir an, was bei dieser Matrix passiert.'], // 22
  [72.38, 76.7, 'Der gesamte zweidimensionale Raum wird auf eine einzige Gerade zusammengedrückt.'], // 23
  [77.28, 79.22, 'Eine komplette Dimension geht verloren.'], // 24
  [79.82, 83.48, 'Dadurch können verschiedene Punkte plötzlich auf demselben Punkt landen.'], // 25
  [84.1, 88.86, 'Wenn du jetzt zurückgehen möchtest, weißt du nicht mehr, welcher der beiden Punkte ursprünglich gemeint war.'], // 26
  [89.42, 92.04, 'Genau deshalb gibt es keine inverse Matrix.'], // 27
  [92.76, 96.44, 'Der Betrag der Determinante beschreibt also, wie sich Flächen verändern.'], // 28
  [97, 99.72, 'Das Vorzeichen verrät dir etwas über die Orientierung.'], // 29
  [100.26, 103.52, 'Und im dreidimensionalen Raum funktioniert das Gleiche mit Volumen.'], // 30
  [104.22, 106.1, 'UniMathe im App- und Play Store'], // 31
  [106.5, 108.24, 'für deine nächste Matheklausur.'], // 32
];

// Stille nach einem Abschnitt im Video; ohne Eintrag bleibt die Pause der Aufnahme
const GAP: Record<number, number> = {
  9: 2.2, // Transformation mit A
  10: 1.5, // umschließendes Rechteck 4 · 3
  13: 1.5, // Kreis wird zur Ellipse
  16: 1.0, // natürliche Pause nach der Frage
  23: 1.4, // Zusammenfallen wirken lassen
  24: 1.5, // zurücksetzen für P und Q
  25: 1.0, // Verschmelzen
  27: 1.3, // Folgerung lesen
  29: 1.9, // Übersicht für den Screenshot
  30: 1.0, // Spat fertig
};

// Schnittpunkte: leiseste Stelle jeder Pause der Aufnahme (gemessen, 10-ms-Fenster)
const CUT = [3.435, 6.49, 8.395, 13.045, 15.395, 18.655, 22.69, 27.435, 29.65, 31.975, 35.17, 38.69, 41.81, 45.185, 46.825, 49.41, 52.015, 54.68, 58.725, 61.39, 64.375, 69.55, 72.345, 77.12, 79.355, 84.025, 89.37, 92.655, 96.85, 100.175, 104.15, 106.31];
const VOICE_END = 108.24;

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
  d1: V(1.06),
  d2: V(1.75),
  fuenf: V(2.45),
  gitter: V(3.7),
  platt: V(4.95),
  warum: A(2),
  // Einheitsquadrat
  ebene: E(2) + 0.1,
  e1: V(9.35),
  e2: V(9.95),
  quad: V(11.35),
  seite1: V(13.5),
  seite2: V(14.1),
  rechn: V(15.67),
  flaeche: V(17.5),
  // Matrix
  mat: A(6) - 0.25,
  wackel: V(20.39),
  sp1: V(23.83),
  fly1: V(24.35),
  ziel1: V(25.9),
  sp2: V(28.09),
  fly2: V(28.55),
  ziel2: V(30.2),
  trans: E(9) + 0.15,
  // Fläche 5
  vorher: V(32.5),
  nachher: V(33.72),
  recht: E(10) + 0.1,
  weg1: A(11) + 0.05,
  weg2: A(11) + 0.75,
  weg3: A(11) + 1.45,
  gleich5: V(37.6),
  det5: A(12) - 0.1,
  flug5: V(40.1),
  faktor: V(42.7),
  kreis: A(13) - 0.05,
  kreis2: V(43.35),
  // negativ
  zurueckB: A(14) - 0.15,
  matB: V(46.75),
  detB: V(47.05),
  minus: V(48.18),
  frage: V(49.75),
  transB: A(17) + 0.15,
  arc1: V(55.6),
  arc2: V(57.2),
  mal2: V(60.3),
  orient: V(62.5),
  // null
  zurueckC: A(21) - 0.2,
  matC: V(65.7),
  detC: V(66.5),
  null0: V(67.49),
  spalten: V(69.8),
  zielC1: V(70.3),
  zielC2: V(70.87),
  gerade: V(71.3),
  kollaps: A(23) + 0.1,
  dim: V(78.0),
  zurueckP: E(24) + 0.15,
  punkte: V(80.45),
  transP: V(81.6),
  rueck: V(84.6),
  fragez: V(86.6),
  folge: A(27) - 0.1,
  // Zusammenfassung
  karten: A(28) - 0.3,
  k1: V(93.0),
  k2: V(97.1),
  k3: V(98.9),
  raum: A(30) - 0.2,
  spat: V(101.4),
  vol: V(102.9),
  // CTA
  cta: A(31),
  stores: V(105.3),
};
export const DUR = {trans: 2.35, transB: 2.4, kollaps: 3.45, transP: 1.75};

// Untertitel: [Start, Ende] in Sekunden der Sprachdatei. Im CTA keine.
const SUB: [number, number, string][] = [
  [0, 3.04, 'Du kannst wahrscheinlich die Determinante einer Matrix berechnen.'],
  [3.56, 6.08, 'Aber weißt du eigentlich, was diese Zahl bedeutet?'],
  [6.7, 7.98, 'Warum ausgerechnet 5?'],
  [8.92, 12.62, 'Um das zu verstehen, stellen wir uns zunächst ein ganz normales Quadrat vor.'],
  [13.3, 15.1, 'Beide Seiten haben die Länge 1.'],
  [15.58, 18.06, 'Der Flächeninhalt beträgt also ebenfalls 1.'],
  [18.74, 22.34, 'Eine Matrix kannst du dir als eine Transformation des Raumes vorstellen.'],
  [22.9, 27.24, 'Dabei verrät uns die erste Spalte der Matrix, wo unser erster Basisvektor landet.'],
  [27.8, 31.34, 'Und die zweite Spalte verrät uns, wo der zweite Basisvektor landet.'],
  [32.06, 34.8, 'Und jetzt schau dir an, was mit unserem Quadrat passiert ist.'],
  [35.48, 38.3, 'Aus einer Flächeneinheit sind plötzlich 5 geworden.'],
  [38.88, 41.36, 'Die Fläche ist also genau fünfmal so groß.'],
  [41.9, 44.6, 'Und genau das beschreibt der Betrag der Determinante.'],
  [45.26, 46.4, 'Aber Moment mal.'],
  [46.88, 49.08, 'Eine Determinante kann doch auch negativ sein.'],
  [49.6, 51.42, 'Wie kann eine Fläche negativ werden?'],
  [52.08, 54.14, 'Die Fläche selbst bleibt natürlich positiv.'],
  [54.84, 58.34, 'Das Minuszeichen verrät uns, dass sich die Orientierung umgekehrt hat.'],
  [59.06, 63.78, 'In diesem Beispiel hat sich die Fläche verdoppelt und die Figur wurde gleichzeitig gespiegelt.'],
  [64.48, 69.08, 'Und jetzt verstehst du auch, warum eine Matrix mit Determinante 0 keine Inverse besitzt.'],
  [69.72, 71.7, 'Schau dir an, was bei dieser Matrix passiert.'],
  [72.38, 76.7, 'Der gesamte zweidimensionale Raum wird auf eine einzige Gerade zusammengedrückt.'],
  [77.28, 79.22, 'Eine komplette Dimension geht verloren.'],
  [79.82, 83.48, 'Dadurch können verschiedene Punkte plötzlich auf demselben Punkt landen.'],
  [84.1, 86.5, 'Wenn du jetzt zurückgehen möchtest, weißt du nicht mehr,'],
  [86.62, 88.86, 'welcher der beiden Punkte ursprünglich gemeint war.'],
  [89.42, 92.04, 'Genau deshalb gibt es keine inverse Matrix.'],
  [92.76, 96.44, 'Der Betrag der Determinante beschreibt also, wie sich Flächen verändern.'],
  [97, 99.72, 'Das Vorzeichen verrät dir etwas über die Orientierung.'],
  [100.26, 103.52, 'Und im dreidimensionalen Raum funktioniert das Gleiche mit Volumen.'],
];
export const SUBTITLES: [number, number, string][] = SUB.map(([a, b, s]) => [V(a), V(b), s]);
