// Zeitplan zu „Zuhaltemethode: ∫ (3x+5)/(x²+3x+2) dx“, englische Fassung.
// Aufnahme zm-en-take1.mp3 (Adam Spencer, xKhbyU7E3bC6T89Kn26c, eleven_v4), Atmen abgesenkt in zm-en.wav. Text: voice.txt
// Abschnitte an gemessenen Pausen, Wortmarken aus den Zeitstempeln der Aufnahme.
// Zusätzliche Stille (GAP) nur in stillen Pausen ab MIN_PAUSE.

export const VOICE = 'voice/zm-en.wav';
export const MUSIC = 'music-zm.wav';

const S: [number, number, string][] = [
  [0.00, 4.71, 'For this calculus exam problem, you\'d normally have to solve a whole system of equations.'], // 0
  [5.22, 7.90, 'But all you need to do is cover up one part of the fraction.'], // 1
  [8.50, 11.71, 'First, we factor the denominator into its linear factors.'], // 2
  [12.26, 16.07, 'To do that, we need two numbers that multiply to two and add up to three.'], // 3
  [16.65, 17.82, 'Those are one and two.'], // 4
  [18.44, 23.41, 'Now we split the fraction into two simpler fractions, with unknown coefficients A and B.'], // 5
  [23.86, 28.12, 'And those are exactly the two numbers we\'ll now find with the so-called cover-up method.'], // 6
  [28.62, 33.45, 'To find A, we take the original fraction and simply cover up the factor X plus one.'], // 7
  [34.20, 37.30, 'Now we plug in exactly the value that makes this factor zero.'], // 8
  [37.63, 38.71, 'So, negative one.'], // 9
  [39.33, 41.48, 'That gives us negative three plus five,'], // 10
  [41.79, 43.74, 'divided by negative one plus two.'], // 11
  [44.23, 45.40, 'And that equals two.'], // 12
  [45.98, 48.04, 'For B, we do exactly the same thing.'], // 13
  [48.57, 50.53, 'This time, we cover up X plus two.'], // 14
  [51.22, 53.18, 'The corresponding zero is negative two.'], // 15
  [53.70, 57.12, 'We plug it in, and get negative one divided by negative one.'], // 16
  [57.51, 58.26, 'So, one.'], // 17
  [58.80, 60.08, 'But why does this even work?'], // 18
  [60.59, 63.11, 'If we multiply the equation by the common denominator,'], // 19
  [63.42, 67.83, 'we immediately see that plugging in each zero makes an entire term disappear.'], // 20
  [68.23, 71.11, 'Now all that\'s left is to integrate the two simple fractions.'], // 21
  [71.52, 74.72, 'And for that, we only need the natural logarithm each time.'], // 22
  [75.11, 76.51, 'Add the constant of integration,'], // 23
  [76.75, 77.29, 'and we\'re done.'], // 24
  [77.95, 80.55, 'UniMath, on the App Store and Google Play.'], // 25
  [81.00, 82.34, 'For your next math exam.'], // 26
];
// Wortanfänge je Abschnitt in Sekunden der Sprachdatei (Zeitstempel der Aufnahme)
const WORDS: [string, number][][] = [
  [['For', 0.00], ['this', 0.24], ['calculus', 0.40], ['exam', 0.88], ['problem', 1.28], ['you\'d', 1.88], ['normally', 2.24], ['have', 2.48], ['to', 2.64], ['solve', 2.80], ['a', 3.04], ['whole', 3.32], ['system', 3.60], ['of', 4.00], ['equations', 4.08]],
  [['But', 5.20], ['all', 5.36], ['you', 5.52], ['need', 5.68], ['to', 5.80], ['do', 5.92], ['is', 6.16], ['cover', 6.32], ['up', 6.64], ['one', 6.88], ['part', 7.12], ['of', 7.32], ['the', 7.40], ['fraction', 7.52]],
  [['First', 8.56], ['we', 9.12], ['factor', 9.28], ['the', 9.64], ['denominator', 9.76], ['into', 10.40], ['its', 10.64], ['linear', 10.80], ['factors', 11.20]],
  [['To', 12.24], ['do', 12.40], ['that', 12.60], ['we', 12.92], ['need', 13.04], ['two', 13.28], ['numbers', 13.44], ['that', 13.84], ['multiply', 14.00], ['to', 14.48], ['two', 14.64], ['and', 15.12], ['add', 15.36], ['up', 15.52], ['to', 15.64], ['three', 15.84]],
  [['Those', 16.64], ['are', 16.84], ['one', 17.04], ['and', 17.44], ['two', 17.72]],
  [['Now', 18.48], ['we', 18.72], ['split', 18.92], ['the', 19.08], ['fraction', 19.20], ['into', 19.60], ['two', 19.92], ['simpler', 20.24], ['fractions', 20.64], ['with', 21.36], ['unknown', 21.52], ['coefficients', 22.00], ['A', 22.64], ['and', 22.96], ['B', 23.20]],
  [['And', 24.00], ['those', 24.16], ['are', 24.32], ['exactly', 24.52], ['the', 25.04], ['two', 25.16], ['numbers', 25.28], ['we\'ll', 25.64], ['now', 25.92], ['find', 26.16], ['with', 26.48], ['the', 26.64], ['so-called', 26.72], ['cover-up', 27.36], ['method', 27.92]],
  [['To', 28.64], ['find', 28.84], ['A', 29.12], ['we', 29.68], ['take', 29.84], ['the', 30.00], ['original', 30.08], ['fraction', 30.56], ['and', 31.12], ['simply', 31.28], ['cover', 31.68], ['up', 32.00], ['the', 32.12], ['factor', 32.24], ['X', 32.72], ['plus', 32.96], ['one', 33.28]],
  [['Now', 34.24], ['we', 34.40], ['plug', 34.56], ['in', 34.80], ['exactly', 34.96], ['the', 35.52], ['value', 35.68], ['that', 36.00], ['makes', 36.16], ['this', 36.40], ['factor', 36.56], ['zero', 36.96]],
  [['So', 37.68], ['negative', 38.16], ['one', 38.56]],
  [['That', 39.36], ['gives', 39.52], ['us', 39.76], ['negative', 40.08], ['three', 40.48], ['plus', 40.88], ['five', 41.20]],
  [['divided', 41.84], ['by', 42.24], ['negative', 42.56], ['one', 42.96], ['plus', 43.20], ['two', 43.64]],
  [['And', 44.24], ['that', 44.40], ['equals', 44.76], ['two', 45.20]],
  [['For', 46.00], ['B', 46.16], ['we', 46.68], ['do', 46.80], ['exactly', 47.00], ['the', 47.44], ['same', 47.64], ['thing', 47.84]],
  [['This', 48.56], ['time', 48.80], ['we', 49.20], ['cover', 49.40], ['up', 49.60], ['X', 49.84], ['plus', 50.00], ['two', 50.32]],
  [['The', 51.20], ['corresponding', 51.36], ['zero', 52.00], ['is', 52.40], ['negative', 52.64], ['two', 53.04]],
  [['We', 53.68], ['plug', 53.84], ['it', 54.04], ['in', 54.16], ['and', 54.64], ['get', 54.80], ['negative', 55.04], ['one', 55.44], ['divided', 55.84], ['by', 56.32], ['negative', 56.48], ['one', 56.88]],
  [['So', 57.64], ['one', 58.08]],
  [['But', 58.80], ['why', 58.96], ['does', 59.12], ['this', 59.28], ['even', 59.44], ['work', 59.76]],
  [['If', 60.56], ['we', 60.72], ['multiply', 61.04], ['the', 61.32], ['equation', 61.44], ['by', 61.92], ['the', 62.04], ['common', 62.16], ['denominator', 62.48]],
  [['we', 63.44], ['immediately', 63.60], ['see', 64.24], ['that', 64.48], ['plugging', 64.64], ['in', 65.08], ['each', 65.32], ['zero', 65.52], ['makes', 66.00], ['an', 66.20], ['entire', 66.40], ['term', 66.88], ['disappear', 67.20]],
  [['Now', 68.36], ['all', 68.52], ['that\'s', 68.64], ['left', 68.88], ['is', 69.16], ['to', 69.28], ['integrate', 69.44], ['the', 69.88], ['two', 70.00], ['simple', 70.24], ['fractions', 70.56]],
  [['And', 71.56], ['for', 71.68], ['that', 71.88], ['we', 72.32], ['only', 72.48], ['need', 72.72], ['the', 72.92], ['natural', 73.04], ['logarithm', 73.44], ['each', 74.08], ['time', 74.32]],
  [['Add', 75.20], ['the', 75.32], ['constant', 75.44], ['of', 75.80], ['integration', 76.16]],
  [['and', 76.76], ['we\'re', 76.88], ['done', 77.04]],
  [['UniMath', 78.00], ['on', 78.96], ['the', 79.08], ['App', 79.20], ['Store', 79.36], ['and', 79.80], ['Google', 80.00], ['Play', 80.24]],
  [['For', 81.04], ['your', 81.20], ['next', 81.44], ['math', 81.76], ['exam', 82.00]],
];

// Stille nach einem Abschnitt im Video; ohne Eintrag bleibt die Pause der Aufnahme
const GAP: Record<number, number> = {
  1: 1.0, // Abdeckung liegt auf dem Faktor
  4: 2.3, // Nenner wird faktorisiert, vollständiges Integral steht
  5: 0.7,
  6: 1.0, // Überschrift
  7: 1.7, // zugedeckt, der Rest gleitet als A = … nach unten
  9: 1.9, // −1 fliegt von der Abdeckung zu beiden x
  11: 1.3, // Nenner und Zähler ausrechnen
  12: 1.5, // 2 wandert in den Ansatz
  14: 1.6,
  15: 1.7, // −2 fliegt zu beiden x, eingesetzter Ausdruck steht
  17: 3.0, // 1 wandert in den Ansatz, ganze Gleichung groß
  18: 0.9,
  20: 3.2, // + 0 fällt weg, 2 = A, Hinweis lesen
  21: 0.8,
  22: 1.3,
  24: 2.0, // Rahmen
};

// Schnittpunkte: Mitte der stillen Stelle jeder Pause (gemessen)
const CUT = [4.965, 8.2, 11.985, 16.36, 18.13, 23.635, 28.37, 33.825, 37.465, 39.02, 41.635, 43.985, 45.69, 48.305, 50.875, 53.44, 57.315, 58.53, 60.335, 63.265, 68.03, 71.315, 74.915, 76.63, 77.62, 80.775];
const VOICE_END = 82.5600;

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
const MIN_PAUSE = 0.24;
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

// Wortanfang im Video: Abschnitt, Wort, wievieltes Vorkommen
export const W = (i: number, word: string, nth = 0) => {
  const hits = WORDS[i].filter(([w]) => w === word);
  if (!hits[nth]) throw new Error(`Wort „${word}“ fehlt in Abschnitt ${i}`);
  return CLIPS[i].at + Math.max(0, hits[nth][1] - CLIPS[i].from);
};
export const A = (i: number) => CLIPS[i].at;
export const E = (i: number) => CLIPS[i].at + (CLIPS[i].to - CLIPS[i].from);

const LAST = CLIPS[CLIPS.length - 1];
export const TOTAL = Math.round((LAST.at + (LAST.to - LAST.from) + 1.0) * 10) / 10;

export const T = {
  // Hook
  reicht: W(1, 'need'),
  zu0: W(1, 'part'),
  // Nenner
  erstes: A(2),
  nenner: W(2, 'denominator'),
  mult: W(3, 'multiply'),
  prod: W(3, 'two', 1),
  add: W(3, 'add'),
  summe: W(3, 'three'),
  eins: W(4, 'one'),
  zwei: W(4, 'two'),
  fak: E(4) + 0.45,
  // Ansatz
  zerl: A(5),
  split: W(5, 'two'),
  A: W(5, 'A'),
  B: W(5, 'B'),
  titel: W(6, 'cover-up'),
  // A
  umA: W(7, 'find'),
  faktorA: W(7, 'factor'),
  zuA: W(7, 'one') + 0.15,
  restA: E(7) + 0.35,
  nullA: W(8, 'zero'),
  wertA: W(9, 'negative'),
  flugA: E(9) + 0.2,
  m3: W(10, 'negative') + 0.05,
  denA: W(11, 'negative'),
  rechA1: E(11) + 0.15,
  rechA2: E(11) + 0.85,
  ergA: W(12, 'two'),
  landA: E(12) + 1.05,
  // B
  fuerB: A(13),
  faktorB: W(14, 'X'),
  zuB: W(14, 'two'),
  restB: E(14) + 0.3,
  nullB: A(15) + 0.15,
  wertB: W(15, 'negative'),
  flugB: E(15) + 0.1,
  m6: A(16) + 0.2,
  zaehlB: W(16, 'negative'),
  denB: W(16, 'negative', 1),
  ergB: W(17, 'one'),
  landB: E(17) + 1.05,
  gross: E(17) + 1.35,
  // Warum
  warum: A(18),
  gl: A(19),
  mal: W(19, 'common'), // Nenner geht auf die andere Seite
  zeile2: A(20),
  einsetzen: W(20, 'plugging'),
  nullst: W(20, 'zero'),
  weg: W(20, 'disappear'),
  // Integrieren
  jetzt: A(21),
  integ: W(21, 'integrate'),
  dafuer: A(22),
  log: W(22, 'logarithm'),
  zusammen: E(22) + 0.4,
  konst: A(23),
  box: W(24, 'done'),
  // CTA
  cta: A(25),
  stores: W(25, 'App'),
};

// Untertitel: [Start, Ende] im Video. Im CTA keine.
export const SUBTITLES: [number, number, string][] = [
  [A(0), E(0), "For this calculus exam problem, you'd normally have to solve a whole system of equations."],
  [A(1), E(1), 'But all you need to do is cover up one part of the fraction.'],
  [A(2), E(2), 'First, we factor the denominator into its linear factors.'],
  [A(3), E(3), 'To do that, we need two numbers that multiply to 2 and add up to 3.'],
  [A(4), E(4), 'Those are 1 and 2.'],
  [A(5), E(5), 'Now we split the fraction into two simpler fractions, with unknown coefficients A and B.'],
  [A(6), E(6), "And those are exactly the two numbers we'll now find with the so-called cover-up method."],
  [A(7), E(7), 'To find A, we take the original fraction and simply cover up the factor x + 1.'],
  [A(8), E(8), 'Now we plug in exactly the value that makes this factor 0.'],
  [A(9), E(9), 'So, −1.'],
  [A(10), E(11), 'That gives us −3 + 5, divided by −1 + 2.'],
  [A(12), E(12), 'And that equals 2.'],
  [A(13), E(13), 'For B, we do exactly the same thing.'],
  [A(14), E(14), 'This time, we cover up x + 2.'],
  [A(15), E(15), 'The corresponding zero is −2.'],
  [A(16), E(16), 'We plug it in, and get −1 divided by −1.'],
  [A(17), E(17), 'So, 1.'],
  [A(18), E(18), 'But why does this even work?'],
  [A(19), E(19), 'If we multiply the equation by the common denominator,'],
  [A(20), E(20), 'we immediately see that plugging in each zero makes an entire term disappear.'],
  [A(21), E(21), "Now all that's left is to integrate the two simple fractions."],
  [A(22), E(22), 'And for that, we only need the natural logarithm each time.'],
  [A(23), E(24), "Add the constant of integration, and we're done."],
];
