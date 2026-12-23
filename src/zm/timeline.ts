// Timeline des Klausurvideos „Zuhaltemethode: ∫ (3x+5)/(x²+3x+2) dx“ (Mathe 2).
// Aufnahme zm-take1.mp3 (89,84 s, Chris, eleven_v4, 712 Credits). Abschnitte aus tools/pauses.mjs, Wortmarken per
// Abgleich mit einer Vergleichsstimme gemessen (DTW). Lückenloser Schnitt an den leisesten Pausenstellen (VOICE_PIECES).
// Zusätzliche Stille (GAP) nur in echten Satzpausen ab MIN_PAUSE; kürzere Lücken liegen oft mitten im Wort („sof|ort“).

export const VOICE = 'voice/zm-take1.mp3';
export const MUSIC = 'music-zm.wav';

const S: [number, number][] = [
  [0, 5.02], // 0 Für diese Mathe-zwei-Klausuraufgabe würdest du normalerweise ein ganzes Gleichungssystem (3.83) lösen.
  [5.54, 8.8], // 1 Dabei reicht (5.76) es, wenn du einfach einen Teil des Bruchs zuhältst (8.26).
  [9.46, 12.56], // 2 Als Erstes zerlegen wir den Nenner (10.84) in seine Linearfaktoren (11.6).
  [13.08, 18.42], // 3 Dafür suchen wir zwei Zahlen, die miteinander (15.02) multipliziert zwei (16.5) und addiert (17.2) drei (17.63) ergeben.
  [18.96, 19.36], // 4 Das sind
  [19.66, 20.04], // 5 eins
  [20.26, 20.66], // 6 und zwei.
  [21.32, 26.92], // 7 Jetzt zerlegen wir den Bruch in zwei einfachere (23.09) Brüche mit den unbekannten Koeffizienten A (26.02) und B (26.64).
  [27.5, 31.68], // 8 Und genau diese beiden Zahlen bestimmen wir jetzt mit der sogenannten Zuhaltemethode (30.72).
  [32.3, 37.3], // 9 Um A (32.52) zu bestimmen, halten wir im ursprünglichen Bruch einfach den Faktor (35.64) X plus eins (36.13) zu (37.12).
  [38.0, 41.64], // 10 Jetzt setzen wir genau den Wert ein, bei dem dieser Faktor null (41.13) wird.
  [42.1, 43.3], // 11 Also minus eins (42.51).
  [44.04, 46.54], // 12 Damit erhalten wir minus drei (45.13) plus fünf (46.01),
  [46.9, 48.96], // 13 geteilt durch minus eins (47.59) plus zwei (48.39).
  [49.52, 50.72], // 14 Und das ergibt zwei (50.49).
  [51.4, 53.06], // 15 Für B machen wir genau das Gleiche.
  [53.56, 55.62], // 16 Diesmal halten wir X plus zwei (54.42) zu (55.34).
  [56.18, 58.46], // 17 Die zugehörige Nullstelle (56.9) ist minus zwei (57.77).
  [59.14, 62.86], // 18 Wir setzen ein (59.59) und erhalten (60.1) minus eins (60.71) geteilt durch minus eins (62.16).
  [63.28, 63.62], // 19 Also
  [63.86, 64.14], // 20 eins.
  [64.7, 66.7], // 21 Aber warum funktioniert das überhaupt?
  [67.34, 74.7], // 22 Multiplizieren wir die Gleichung mit (68.69) dem gemeinsamen Nenner, sehen (69.95) wir sofort (70.51), dass beim Einsetzen (71.57) der Nullstelle (72.2) jeweils ein ganzer Term wegfällt (74.21).
  [75.34, 78.18], // 23 Jetzt müssen wir nur noch die beiden einfachen Brüche integrieren (77.61).
  [78.7, 81.98], // 24 Und dafür brauchen wir jeweils nur den natürlichen (80.74) Logarithmus (81.27).
  [82.52, 84.24], // 25 Integrationskonstante ergänzen
  [84.46, 85.1], // 26 und fertig.
  [85.68, 87.54], // 27 UniMathe im App- (86.54) und Play Store –
  [87.9, 89.84], // 28 für deine nächste Matheklausur.
];

// Stille nach einem Abschnitt im Video; ohne Eintrag bleibt die Pause der Aufnahme
const GAP: Record<number, number> = {
  1: 1.0, // Abdeckung liegt auf dem Faktor
  6: 2.3, // Nenner wird faktorisiert, vollständiges Integral steht
  7: 0.7,
  8: 1.0, // Überschrift
  9: 1.7, // zugedeckt, der Rest gleitet als A = … nach unten
  11: 1.9, // −1 fliegt von der Abdeckung zu beiden x
  13: 1.3, // Nenner und Zähler ausrechnen
  14: 1.5, // 2 wandert in den Ansatz
  16: 1.6,
  17: 1.7, // −2 fliegt zu beiden x, eingesetzter Ausdruck steht
  20: 3.0, // 1 wandert in den Ansatz, ganze Gleichung groß
  21: 0.9,
  22: 3.2, // + 0 fällt weg, 2 = A, Hinweis lesen
  23: 0.8,
  24: 1.3,
  26: 2.0, // Rahmen
};

// Schnittpunkte: leiseste Stelle jeder Pause der Aufnahme (gemessen, 10-ms-Fenster)
const CUT = [5.33, 9.375, 12.98, 18.825, 19.615, 20.21, 21.25, 27.315, 32.265, 37.705, 41.885, 43.44, 46.775, 49.49, 51.29, 53.42, 55.935, 58.645, 63.145, 63.815, 64.625, 67.295, 75.09, 78.585, 82.45, 84.425, 85.62, 87.785];
const VOICE_END = 89.84;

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
const MIN_PAUSE = 0.5;
Object.keys(GAP).forEach((k) => {
  const i = Number(k);
  if (S[i + 1][0] - S[i][1] < MIN_PAUSE) throw new Error(`Stille nach Abschnitt ${i} liegt nicht in einer Satzpause`);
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
  reicht: V(6.3),
  zu0: V(8.36),
  // Nenner
  erstes: A(2),
  nenner: V(10.84),
  mult: V(15.02),
  prod: V(16.6),
  add: V(17.2),
  summe: V(17.73),
  eins: A(5),
  zwei: V(20.36),
  fak: E(6) + 0.45,
  // Ansatz
  zerl: A(7),
  split: V(23.3),
  A: V(26.08),
  B: V(26.68),
  titel: V(30.76),
  // A
  umA: V(32.52),
  faktorA: V(35.7),
  zuA: V(37.16),
  restA: E(9) + 0.35,
  nullA: V(41.1),
  wertA: V(42.65),
  flugA: E(11) + 0.2,
  m3: V(45.2),
  denA: V(47.62),
  rechA1: E(13) + 0.15,
  rechA2: E(13) + 0.85,
  ergA: V(50.5),
  landA: E(14) + 1.05,
  // B
  fuerB: A(15),
  faktorB: V(54.48),
  zuB: V(55.4),
  restB: E(16) + 0.3,
  nullB: A(17) + 0.15,
  wertB: V(57.85),
  flugB: E(17) + 0.1,
  m6: V(59.35),
  zaehlB: V(60.85),
  denB: V(62.25),
  ergB: A(20),
  landB: E(20) + 1.05,
  gross: E(20) + 1.35,
  // Warum
  warum: A(21),
  gl: A(22),
  mal: V(68.6), // Nenner geht auf die andere Seite
  zeile2: V(69.95),
  einsetzen: V(71.4),
  nullst: V(72.85),
  weg: V(74.25),
  // Integrieren
  jetzt: A(23),
  integ: V(77.5),
  dafuer: A(24),
  log: V(81.0),
  zusammen: E(24) + 0.4,
  konst: A(25),
  box: V(84.72),
  // CTA
  cta: A(27),
  stores: V(86.54),
};

// Untertitel: [Start, Ende] in Sekunden der Sprachdatei. Im CTA keine.
const SUB: [number, number, string][] = [
  [0, 5.02, 'Für diese Mathe-2-Klausuraufgabe würdest du normalerweise ein ganzes Gleichungssystem lösen.'],
  [5.54, 8.8, 'Dabei reicht es, wenn du einfach einen Teil des Bruchs zuhältst.'],
  [9.46, 12.56, 'Als Erstes zerlegen wir den Nenner in seine Linearfaktoren.'],
  [13.08, 18.42, 'Dafür suchen wir zwei Zahlen, die miteinander multipliziert 2 und addiert 3 ergeben.'],
  [18.96, 20.66, 'Das sind 1 und 2.'],
  [21.32, 26.92, 'Jetzt zerlegen wir den Bruch in zwei einfachere Brüche mit den unbekannten Koeffizienten A und B.'],
  [27.5, 31.68, 'Und genau diese beiden Zahlen bestimmen wir jetzt mit der sogenannten Zuhaltemethode.'],
  [32.3, 37.3, 'Um A zu bestimmen, halten wir im ursprünglichen Bruch einfach den Faktor x + 1 zu.'],
  [38.0, 41.64, 'Jetzt setzen wir genau den Wert ein, bei dem dieser Faktor null wird.'],
  [42.1, 43.3, 'Also −1.'],
  [44.04, 48.96, 'Damit erhalten wir −3 + 5, geteilt durch −1 + 2.'],
  [49.52, 50.72, 'Und das ergibt 2.'],
  [51.4, 53.06, 'Für B machen wir genau das Gleiche.'],
  [53.56, 55.62, 'Diesmal halten wir x + 2 zu.'],
  [56.18, 58.46, 'Die zugehörige Nullstelle ist −2.'],
  [59.14, 62.86, 'Wir setzen ein und erhalten −1 geteilt durch −1.'],
  [63.28, 64.14, 'Also 1.'],
  [64.7, 66.7, 'Aber warum funktioniert das überhaupt?'],
  [67.34, 69.92, 'Multiplizieren wir die Gleichung mit dem gemeinsamen Nenner,'],
  [69.95, 74.7, 'sehen wir sofort, dass beim Einsetzen der Nullstelle jeweils ein ganzer Term wegfällt.'],
  [75.34, 78.18, 'Jetzt müssen wir nur noch die beiden einfachen Brüche integrieren.'],
  [78.7, 81.98, 'Und dafür brauchen wir jeweils nur den natürlichen Logarithmus.'],
  [82.52, 85.1, 'Integrationskonstante ergänzen und fertig.'],
];
export const SUBTITLES: [number, number, string][] = SUB.map(([a, b, s]) => [V(a), V(b), s]);
