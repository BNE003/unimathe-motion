// Zeitplan zu „Integral durch Symmetrie“ (englische Fassung, Calculus“.
// Aufnahme sy-en-take1.mp3 (Adam Spencer, xKhbyU7E3bC6T89Kn26c, eleven_v4), Schlusssatz mit „UniMath“ aus sy-en-cta.mp3,
// zusammen in sy-en.wav (Atmen abgesenkt). Abschnitte an gemessenen Pausen, Wortmarken aus den Zeitstempeln der Aufnahme.
// Zusätzliche Stille (GAP) nur am Satzende und nur in stillen Pausen ab MIN_PAUSE. Text: voice.txt

export const VOICE = 'voice/sy-en.wav';
export const MUSIC = 'music-sy.wav';

const S: [number, number, string][] = [
  [0.00, 3.72, 'You\'re sitting in your calculus exam, with thirty seconds left for this integral.'], // 0
  [4.33, 5.22, 'Which answer do you pick?'], // 1
  [5.79, 7.39, 'The integral looks pretty nasty.'], // 2
  [8.02, 10.05, 'But you don\'t need a single antiderivative.'], // 3
  [10.62, 13.23, 'Instead, let\'s take a look at the graph of this function.'], // 4
  [13.93, 17.06, 'This blue area is exactly the integral we want to calculate.'], // 5
  [17.59, 19.00, 'And now we do something interesting.'], // 6
  [19.47, 22.41, 'We replace every X with one minus X.'], // 7
  [23.01, 24.42, 'Geometrically, this means'], // 8
  [24.46, 27.24, 'that we reflect the function across the middle of the interval.'], // 9
  [27.92, 29.99, 'Reflecting it doesn\'t change the area, of course.'], // 10
  [30.32, 33.91, 'But look at what happens when we add the two function values at every point.'], // 11
  [34.42, 36.66, 'No matter which value we plug in for X,'], // 12
  [36.92, 39.71, 'together they always add up to exactly one.'], // 13
  [40.26, 42.60, 'And we can also show this quite easily with algebra.'], // 14
  [43.12, 47.80, 'When we add the two fractions, the numerator becomes exactly the same as the denominator.'], // 15
  [48.18, 50.06, 'And so the whole expression equals one.'], // 16
  [50.54, 52.63, 'So we have the same area twice.'], // 17
  [52.98, 55.82, 'And together, they form a square with an area of one.'], // 18
  [56.26, 59.43, 'So a single area must be exactly one half.'], // 19
  [59.92, 60.96, 'And the crazy thing is,'], // 20
  [61.13, 63.45, 'even if we turn the five into a hundred,'], // 21
  [63.72, 65.59, 'the result stays exactly the same.'], // 22
  [66.34, 68.89, 'UniMath, on the App Store and Google Play.'], // 23
  [69.38, 70.54, 'For your next math exam.'], // 24
];
// Wortanfänge je Abschnitt in Sekunden der Sprachdatei (Zeitstempel der Aufnahme)
const WORDS: [string, number][][] = [
  [['You\'re', 0.00], ['sitting', 0.20], ['in', 0.48], ['your', 0.56], ['calculus', 0.72], ['exam', 1.20], ['with', 1.88], ['thirty', 2.08], ['seconds', 2.48], ['left', 2.88], ['for', 3.08], ['this', 3.20], ['integral', 3.36]],
  [['Which', 4.32], ['answer', 4.60], ['do', 4.76], ['you', 4.88], ['pick', 5.08]],
  [['The', 5.76], ['integral', 6.04], ['looks', 6.36], ['pretty', 6.56], ['nasty', 6.96]],
  [['But', 8.00], ['you', 8.16], ['don\'t', 8.40], ['need', 8.64], ['a', 8.80], ['single', 8.96], ['antiderivative', 9.36]],
  [['Instead', 10.64], ['let\'s', 11.44], ['take', 11.68], ['a', 11.80], ['look', 11.92], ['at', 12.04], ['the', 12.12], ['graph', 12.24], ['of', 12.60], ['this', 12.72], ['function', 12.88]],
  [['This', 13.92], ['blue', 14.16], ['area', 14.48], ['is', 14.88], ['exactly', 15.04], ['the', 15.68], ['integral', 15.92], ['we', 16.16], ['want', 16.32], ['to', 16.44], ['calculate', 16.56]],
  [['And', 17.60], ['now', 17.76], ['we', 17.96], ['do', 18.08], ['something', 18.24], ['interesting', 18.56]],
  [['We', 19.60], ['replace', 19.92], ['every', 20.24], ['X', 20.72], ['with', 21.20], ['one', 21.44], ['minus', 21.76], ['X', 22.16]],
  [['Geometrically', 23.04], ['this', 24.00], ['means', 24.24]],
  [['that', 24.48], ['we', 24.60], ['reflect', 24.72], ['the', 25.24], ['function', 25.36], ['across', 25.76], ['the', 26.32], ['middle', 26.52], ['of', 26.68], ['the', 26.80], ['interval', 26.88]],
  [['Reflecting', 27.92], ['it', 28.40], ['doesn\'t', 28.56], ['change', 28.80], ['the', 29.04], ['area', 29.20], ['of', 29.56], ['course', 29.68]],
  [['But', 30.48], ['look', 30.64], ['at', 30.80], ['what', 30.88], ['happens', 31.04], ['when', 31.48], ['we', 31.60], ['add', 31.84], ['the', 32.04], ['two', 32.16], ['function', 32.40], ['values', 32.80], ['at', 33.16], ['every', 33.28], ['point', 33.60]],
  [['No', 34.56], ['matter', 34.72], ['which', 35.04], ['value', 35.28], ['we', 35.60], ['plug', 35.76], ['in', 35.96], ['for', 36.08], ['X', 36.32]],
  [['together', 37.00], ['they', 37.60], ['always', 38.04], ['add', 38.32], ['up', 38.56], ['to', 38.72], ['exactly', 38.92], ['one', 39.44]],
  [['And', 40.32], ['we', 40.44], ['can', 40.56], ['also', 40.76], ['show', 40.96], ['this', 41.20], ['quite', 41.36], ['easily', 41.68], ['with', 42.08], ['algebra', 42.24]],
  [['When', 43.28], ['we', 43.44], ['add', 43.60], ['the', 43.80], ['two', 43.92], ['fractions', 44.08], ['the', 44.92], ['numerator', 45.04], ['becomes', 45.60], ['exactly', 46.00], ['the', 46.64], ['same', 46.84], ['as', 47.00], ['the', 47.12], ['denominator', 47.20]],
  [['And', 48.16], ['so', 48.32], ['the', 48.48], ['whole', 48.64], ['expression', 48.80], ['equals', 49.44], ['one', 49.84]],
  [['So', 50.72], ['we', 50.88], ['have', 51.04], ['the', 51.20], ['same', 51.36], ['area', 51.68], ['twice', 52.08]],
  [['And', 52.96], ['together', 53.12], ['they', 53.80], ['form', 53.92], ['a', 54.19], ['square', 54.24], ['with', 54.80], ['an', 54.96], ['area', 55.20], ['of', 55.44], ['one', 55.60]],
  [['So', 56.40], ['a', 56.64], ['single', 56.80], ['area', 57.12], ['must', 57.68], ['be', 58.00], ['exactly', 58.16], ['one', 58.80], ['half', 59.04]],
  [['And', 59.92], ['the', 60.04], ['crazy', 60.12], ['thing', 60.60], ['is', 60.80]],
  [['even', 61.36], ['if', 61.60], ['we', 61.72], ['turn', 61.84], ['the', 62.04], ['five', 62.24], ['into', 62.56], ['a', 62.88], ['hundred', 63.04]],
  [['the', 63.72], ['result', 63.96], ['stays', 64.24], ['exactly', 64.56], ['the', 65.20], ['same', 65.36]],
  [['UniMath', 66.32], ['on', 67.28], ['the', 67.40], ['App', 67.52], ['Store', 67.76], ['and', 68.08], ['Google', 68.32], ['Play', 68.64]],
  [['For', 69.36], ['your', 69.52], ['next', 69.80], ['math', 70.00], ['exam', 70.24]],
];

// Stille nach einem Abschnitt im Video; ohne Eintrag bleibt die Pause der Aufnahme
const GAP: Record<number, number> = {
  1: 2.65, // Countdown
  4: 1.3, // Kurve zeichnet sich
  7: 2.9, // 1−(1−x) = x
  9: 1.2, // Umklappen ausklingen lassen
  10: 1.5, // beide Flächen gleich groß
  11: 2.2, // erste Stelle: 0.116 + 0.884 = 1
  13: 4.3, // Streifen füllen das Quadrat
  15: 0.8,
  16: 1.0, // f(x) + f(1−x) = 1
  17: 3.3, // Substitution
  19: 4.4, // Ergebnis und Antwort B
  22: 1.8, // Hinweis lesen
};

// Schnittpunkte: Mitte der stillen Stelle jeder Pause (gemessen)
const CUT = [4.025, 5.505, 7.705, 10.335, 13.58, 17.325, 19.235, 22.71, 24.44, 27.58, 30.155, 34.165, 36.79, 39.985, 42.86, 47.99, 50.3, 52.805, 56.04, 59.675, 61.045, 63.585, 65.965, 69.135];
const VOICE_END = 70.8800;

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
const MIN_PAUSE = 0.3;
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
  cards: 0.9,
  ring: A(1) + 0.11,
  zu: A(2) - 0.3, // Karten klappen zu
  stamm: W(2, 'nasty'),
  keine: W(3, 'single'),
  // Funktion
  schau: A(4) - 0.1,
  kurve: W(4, 'graph'),
  blau: W(5, 'blue'),
  labelI: W(5, 'integral'),
  // Ersetzen und Spiegeln
  ers: A(7) - 0.2,
  neu: W(7, 'one'),
  auf1: E(7) + 0.75,
  auf2: E(7) + 1.7,
  geo: A(8),
  kopie: W(9, 'reflect'),
  klapp: W(9, 'across'),
  gleich: A(10) - 0.15,
  // Werte addieren
  zusammen: A(11) - 0.15,
  linie: W(11, 'when'),
  s1: W(11, 'values'),
  s2: E(11) + 1.8,
  s3: A(12) + 1.7,
  lauf: A(12) + 3.1,
  streifen: E(13) + 0.25,
  welle: E(13) + 0.85,
  voll: E(13) + 3.05,
  // Rechnung
  rech: A(14) - 0.15,
  brueche: W(14, 'this'),
  tausch: A(15) - 0.35,
  plus: W(15, 'two'),
  zaehler: W(15, 'numerator'),
  nenner: W(15, 'denominator'),
  eins: W(16, 'one'),
  sub: A(17) - 0.1,
  // Auflösung
  quad: A(18) - 0.45,
  ii: A(18) + 0.14,
  int1: W(18, 'square'),
  eins2: W(18, 'one'),
  zwei: A(19) + 0.25,
  halb: W(19, 'exactly'),
  erg: E(19) + 0.55,
  // Twist
  twist: A(20) - 0.35,
  n10: W(21, 'even'),
  n25: W(21, 'turn'),
  n50: W(21, 'five') + 0.15,
  n100: W(21, 'hundred'),
  gilt: W(22, 'stays'),
  // CTA
  cta: A(23),
  stores: W(23, 'App'),
};

// Untertitel: [Start, Ende] im Video. Im CTA keine.
export const SUBTITLES: [number, number, string][] = [
  [A(0), E(0), "You're sitting in your calculus exam, with 30 seconds left for this integral."],
  [A(1), E(1), 'Which answer do you pick?'],
  [A(2), E(2), 'The integral looks pretty nasty.'],
  [A(3), E(3), "But you don't need a single antiderivative."],
  [A(4), E(4), "Instead, let's take a look at the graph of this function."],
  [A(5), E(5), 'This blue area is exactly the integral we want to calculate.'],
  [A(6), E(6), 'And now we do something interesting.'],
  [A(7), E(7), 'We replace every x with 1 − x.'],
  [A(8), E(9), 'Geometrically, this means that we reflect the function across the middle of the interval.'],
  [A(10), E(10), "Reflecting it doesn't change the area, of course."],
  [A(11), E(11), 'But look at what happens when we add the two function values at every point.'],
  [A(12), E(13), 'No matter which value we plug in for x, together they always add up to exactly 1.'],
  [A(14), E(14), 'And we can also show this quite easily with algebra.'],
  [A(15), E(15), 'When we add the two fractions, the numerator becomes exactly the same as the denominator.'],
  [A(16), E(16), 'And so the whole expression equals 1.'],
  [A(17), E(17), 'So we have the same area twice.'],
  [A(18), E(18), 'And together, they form a square with an area of 1.'],
  [A(19), E(19), 'So a single area must be exactly 1/2.'],
  [A(20), E(21), 'And the crazy thing is, even if we turn the 5 into a 100,'],
  [A(22), E(22), 'the result stays exactly the same.'],
];
