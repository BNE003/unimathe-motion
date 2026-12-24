// Zeitplan zu „Taylorpolynom von e^{x²}·cos x ohne Ableiten“, englische Fassung.
// Aufnahme tp-en-take1.mp3 (Adam Spencer, xKhbyU7E3bC6T89Kn26c, eleven_v4), Atmen abgesenkt in tp-en.wav. Text: voice.txt
// Abschnitte an gemessenen Pausen, Wortmarken aus den Zeitstempeln der Aufnahme.
// Zusätzliche Stille (GAP) nur in stillen Pausen ab MIN_PAUSE.

export const VOICE = 'voice/tp-en.wav';
export const MUSIC = 'music-tp.wav';

const S: [number, number, string][] = [
  [0.00, 2.14, 'Taylor polynomials on your calculus exam.'], // 0
  [2.63, 4.39, 'Looks like you need four derivatives, right?'], // 1
  [5.06, 8.68, 'Actually, you can solve this problem without taking a single derivative.'], // 2
  [9.36, 12.53, 'You already know the Taylor series of E to the X and cosine,'], // 3
  [12.85, 14.53, 'and the derivatives are already built in.'], // 4
  [15.22, 17.19, 'But the exponent here is X squared.'], // 5
  [17.66, 20.16, 'So we replace every X with X squared.'], // 6
  [20.92, 26.04, 'X squared, all squared, over two factorial becomes X to the fourth over two.'], // 7
  [26.66, 28.07, 'We only need degree four.'], // 8
  [28.77, 32.40, 'Everything from X to the sixth on becomes big O of X to the sixth.'], // 9
  [33.00, 35.11, 'Those are terms that are tiny when X is small.'], // 10
  [35.88, 37.34, 'And for cosine, we get'], // 11
  [37.38, 41.52, 'one minus X squared over two, plus X to the fourth over twenty-four.'], // 12
  [41.96, 44.81, 'Now we multiply out, and sort directly by powers.'], // 13
  [45.29, 46.04, 'Without X,'], // 14
  [46.28, 47.94, 'one times one, so one.'], // 15
  [48.68, 50.20, 'X squared shows up twice.'], // 16
  [50.69, 54.51, 'X squared times one, and one times negative X squared over two.'], // 17
  [55.03, 55.48, 'Together,'], // 18
  [55.80, 56.77, 'X squared over two.'], // 19
  [57.66, 59.69, 'X to the fourth shows up three times.'], // 20
  [60.20, 64.05, 'X to the fourth over twenty-four, minus X to the fourth over two,'], // 21
  [64.39, 66.26, 'and plus X to the fourth over two.'], // 22
  [66.95, 68.53, 'The last two cancel each other out.'], // 23
  [69.06, 71.36, 'That leaves X to the fourth over twenty-four.'], // 24
  [72.13, 77.49, 'X to the fourth over two, times negative X squared over two, would already be X to the sixth.'], // 25
  [77.85, 78.43, 'We don\'t need that.'], // 26
  [79.08, 84.96, 'So T four of X equals one plus X squared over two plus X to the fourth over twenty-four.'], // 27
  [85.26, 89.11, 'And now you can see why the second part of the problem suddenly becomes so easy.'], // 28
  [89.42, 90.58, 'We plug in our result,'], // 29
  [90.79, 92.16, 'this time with the remainder.'], // 30
  [92.61, 93.62, 'The ones cancel out,'], // 31
  [93.88, 95.83, 'and so do the X squared over two terms.'], // 32
  [96.29, 97.76, 'We cancel X to the fourth.'], // 33
  [98.22, 101.79, 'What\'s left is one over twenty-four plus big O of X squared,'], // 34
  [102.12, 103.44, 'and that goes to zero.'], // 35
  [103.89, 106.08, 'The limit is one over twenty-four.'], // 36
  [106.46, 108.96, 'UniMath, on the App Store and Google Play.'], // 37
  [109.40, 110.58, 'For your next math exam.'], // 38
];
// Wortanfänge je Abschnitt in Sekunden der Sprachdatei (Zeitstempel der Aufnahme)
const WORDS: [string, number][][] = [
  [['Taylor', 0.00], ['polynomials', 0.40], ['on', 1.08], ['your', 1.20], ['calculus', 1.36], ['exam', 1.84]],
  [['Looks', 2.64], ['like', 2.88], ['you', 3.00], ['need', 3.12], ['four', 3.36], ['derivatives', 3.68], ['right', 4.16]],
  [['Actually', 5.04], ['you', 5.92], ['can', 6.00], ['solve', 6.16], ['this', 6.48], ['problem', 6.64], ['without', 7.12], ['taking', 7.36], ['a', 7.68], ['single', 7.92], ['derivative', 8.24]],
  [['You', 9.36], ['already', 9.72], ['know', 10.00], ['the', 10.20], ['Taylor', 10.32], ['series', 10.64], ['of', 11.04], ['E', 11.20], ['to', 11.32], ['the', 11.44], ['X', 11.60], ['and', 11.92], ['cosine', 12.08]],
  [['and', 12.84], ['the', 12.96], ['derivatives', 13.04], ['are', 13.60], ['already', 13.76], ['built', 14.08], ['in', 14.44]],
  [['But', 15.20], ['the', 15.32], ['exponent', 15.52], ['here', 16.00], ['is', 16.32], ['X', 16.48], ['squared', 16.72]],
  [['So', 17.68], ['we', 17.92], ['replace', 18.08], ['every', 18.56], ['X', 18.96], ['with', 19.36], ['X', 19.52], ['squared', 19.76]],
  [['X', 20.96], ['squared', 21.16], ['all', 21.84], ['squared', 22.08], ['over', 22.80], ['two', 23.04], ['factorial', 23.28], ['becomes', 24.08], ['X', 24.64], ['to', 24.88], ['the', 25.00], ['fourth', 25.12], ['over', 25.52], ['two', 25.88]],
  [['We', 26.64], ['only', 26.88], ['need', 27.20], ['degree', 27.36], ['four', 27.84]],
  [['Everything', 28.80], ['from', 29.20], ['X', 29.44], ['to', 29.60], ['the', 29.72], ['sixth', 29.92], ['on', 30.24], ['becomes', 30.64], ['big', 31.12], ['O', 31.36], ['of', 31.52], ['X', 31.68], ['to', 31.84], ['the', 31.96], ['sixth', 32.08]],
  [['Those', 32.96], ['are', 33.16], ['terms', 33.28], ['that', 33.60], ['are', 33.68], ['tiny', 33.84], ['when', 34.32], ['X', 34.48], ['is', 34.68], ['small', 34.80]],
  [['And', 35.84], ['for', 36.00], ['cosine', 36.24], ['we', 37.00], ['get', 37.12]],
  [['one', 37.44], ['minus', 37.68], ['X', 38.00], ['squared', 38.20], ['over', 38.56], ['two', 38.80], ['plus', 39.36], ['X', 39.76], ['to', 39.92], ['the', 40.04], ['fourth', 40.16], ['over', 40.56], ['twenty-four', 40.80]],
  [['Now', 42.00], ['we', 42.24], ['multiply', 42.40], ['out', 42.88], ['and', 43.24], ['sort', 43.36], ['directly', 43.80], ['by', 44.16], ['powers', 44.32]],
  [['Without', 45.28], ['X', 45.68]],
  [['one', 46.32], ['times', 46.48], ['one', 46.88], ['so', 47.36], ['one', 47.76]],
  [['X', 48.72], ['squared', 48.92], ['shows', 49.36], ['up', 49.60], ['twice', 49.76]],
  [['X', 50.72], ['squared', 50.92], ['times', 51.28], ['one', 51.68], ['and', 52.24], ['one', 52.48], ['times', 52.80], ['negative', 53.20], ['X', 53.60], ['squared', 53.76], ['over', 54.12], ['two', 54.36]],
  [['Together', 55.04]],
  [['X', 55.84], ['squared', 56.04], ['over', 56.40], ['two', 56.64]],
  [['X', 57.68], ['to', 57.88], ['the', 58.00], ['fourth', 58.16], ['shows', 58.60], ['up', 58.80], ['three', 58.96], ['times', 59.28]],
  [['X', 60.24], ['to', 60.40], ['the', 60.52], ['fourth', 60.64], ['over', 60.96], ['twenty-four', 61.24], ['minus', 62.32], ['X', 62.80], ['to', 62.96], ['the', 63.08], ['fourth', 63.20], ['over', 63.56], ['two', 63.76]],
  [['and', 64.40], ['plus', 64.56], ['X', 65.12], ['to', 65.32], ['the', 65.44], ['fourth', 65.60], ['over', 65.88], ['two', 66.08]],
  [['The', 66.96], ['last', 67.16], ['two', 67.36], ['cancel', 67.60], ['each', 68.00], ['other', 68.16], ['out', 68.32]],
  [['That', 69.04], ['leaves', 69.28], ['X', 69.68], ['to', 69.88], ['the', 70.00], ['fourth', 70.16], ['over', 70.48], ['twenty-four', 70.84]],
  [['X', 72.16], ['to', 72.36], ['the', 72.48], ['fourth', 72.64], ['over', 72.88], ['two', 73.28], ['times', 73.68], ['negative', 74.08], ['X', 74.48], ['squared', 74.64], ['over', 74.96], ['two', 75.32], ['would', 75.80], ['already', 76.16], ['be', 76.48], ['X', 76.72], ['to', 76.96], ['the', 77.04], ['sixth', 77.20]],
  [['We', 77.84], ['don\'t', 77.96], ['need', 78.16], ['that', 78.36]],
  [['So', 79.12], ['T', 79.36], ['four', 79.68], ['of', 79.92], ['X', 80.08], ['equals', 80.40], ['one', 80.88], ['plus', 81.20], ['X', 81.52], ['squared', 81.72], ['over', 82.00], ['two', 82.36], ['plus', 82.80], ['X', 83.12], ['to', 83.36], ['the', 83.52], ['fourth', 83.68], ['over', 83.92], ['twenty-four', 84.28]],
  [['And', 85.44], ['now', 85.60], ['you', 85.80], ['can', 85.92], ['see', 86.08], ['why', 86.24], ['the', 86.40], ['second', 86.68], ['part', 86.88], ['of', 87.04], ['the', 87.12], ['problem', 87.40], ['suddenly', 87.68], ['becomes', 88.08], ['so', 88.48], ['easy', 88.64]],
  [['We', 89.60], ['plug', 89.76], ['in', 89.96], ['our', 90.08], ['result', 90.36]],
  [['this', 90.88], ['time', 91.04], ['with', 91.32], ['the', 91.44], ['remainder', 91.81]],
  [['The', 92.64], ['ones', 92.84], ['cancel', 93.04], ['out', 93.44]],
  [['and', 93.92], ['so', 94.08], ['do', 94.20], ['the', 94.32], ['X', 94.48], ['squared', 94.64], ['over', 95.00], ['two', 95.20], ['terms', 95.36]],
  [['We', 96.32], ['cancel', 96.60], ['X', 96.88], ['to', 97.08], ['the', 97.20], ['fourth', 97.36]],
  [['What\'s', 98.24], ['left', 98.48], ['is', 98.88], ['one', 99.16], ['over', 99.28], ['twenty-four', 99.68], ['plus', 100.32], ['big', 100.64], ['O', 100.88], ['of', 101.04], ['X', 101.20], ['squared', 101.40]],
  [['and', 102.16], ['that', 102.32], ['goes', 102.64], ['to', 102.84], ['zero', 103.04]],
  [['The', 103.88], ['limit', 104.00], ['is', 104.48], ['one', 104.80], ['over', 105.04], ['twenty-four', 105.36]],
  [['UniMath', 106.56], ['on', 107.40], ['the', 107.52], ['App', 107.68], ['Store', 107.84], ['and', 108.24], ['Google', 108.40], ['Play', 108.72]],
  [['For', 109.44], ['your', 109.60], ['next', 109.88], ['math', 110.12], ['exam', 110.44]],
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

// Schnittpunkte: Mitte der stillen Stelle jeder Pause (gemessen)
const CUT = [2.385, 4.725, 9.02, 12.69, 14.875, 17.425, 20.54, 26.35, 28.42, 32.7, 35.495, 37.36, 41.74, 45.05, 46.16, 48.31, 50.445, 54.77, 55.64, 57.215, 59.945, 64.22, 66.605, 68.795, 71.745, 77.67, 78.755, 85.11, 89.265, 90.685, 92.385, 93.75, 96.06, 97.99, 101.955, 103.665, 106.27, 109.18];
const VOICE_END = 110.8800;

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
  pill: 2.0, // App-Einblendung
  viermal: W(1, 'four'),
  ableiten: W(1, 'derivatives'),
  ohne: W(2, 'single'),
  compact: E(2) + 0.15, // Karte gleitet kompakt nach oben
  // Reihen
  reihen: A(3),
  eReihe: W(3, 'E'),
  cReihe: W(3, 'cosine'),
  drin: A(4),
  // Einsetzen
  expo: A(5),
  expoX2: W(5, 'X'),
  ersetzen: A(6),
  jedes: W(6, 'X'),
  aus: A(7),
  zumQ: W(7, 'squared', 1),
  fak: W(7, 'two'),
  x4h: W(7, 'X', 1),
  grad4: A(8),
  ab6: A(9),
  grossO: W(9, 'X', 1),
  winzig: A(10),
  kos: A(11),
  kq: W(12, 'X'),
  k4: W(12, 'X', 1),
  k24: W(12, 'twenty-four'),
  // Ausmultiplizieren
  mult: A(13),
  sort: W(13, 'sort'),
  ohneX: A(14),
  m00: A(15),
  m00r: W(15, 'one', 2),
  x2zwei: A(16),
  m20: A(17),
  m02: W(17, 'one', 1),
  zus: A(18),
  x2h: A(19),
  x4drei: A(20),
  m04: A(21),
  m22: W(21, 'minus'),
  m40: A(22),
  heben: A(23),
  uebrig: A(24),
  m6: A(25),
  m6r: W(25, 'X', 2),
  rest: A(26),
  also: A(27),
  T4: W(27, 'T'),
  t1: W(27, 'X', 1),
  t4: W(27, 'X', 2),
  // Grenzwert
  teilb: A(28),
  zweiter: W(28, 'second'),
  einsetzen: A(29),
  mitRest: A(30),
  einsen: A(31),
  halbe: A(32),
  kuerzen: A(33),
  bleibt: A(34),
  q24: W(34, 'one'),
  oX2: W(34, 'big'),
  null: A(35),
  grenz: A(36),
  res: W(36, 'one'),
  // CTA
  cta: A(37),
  stores: W(37, 'App'),
  fuer: A(38),
};

// Untertitel: [Start, Ende] im Video. Im CTA keine.
export const SUBTITLES: [number, number, string][] = [
  [A(0), E(0), 'Taylor polynomials on your calculus exam.'],
  [A(1), E(1), 'Looks like you need four derivatives, right?'],
  [A(2), E(2), 'Actually, you can solve this problem without taking a single derivative.'],
  [A(3), E(4), 'You already know the Taylor series of eˣ and cos(x), and the derivatives are already built in.'],
  [A(5), E(6), 'But the exponent here is x². So we replace every x with x².'],
  [A(7), E(7), '(x²)² over 2! becomes x⁴/2.'],
  [A(8), E(9), 'We only need degree 4. Everything from x⁶ on becomes O(x⁶).'],
  [A(10), E(10), 'Those are terms that are tiny when x is small.'],
  [A(11), E(12), 'And for cosine, we get 1 − x²/2 + x⁴/24.'],
  [A(13), E(13), 'Now we multiply out, and sort directly by powers.'],
  [A(14), E(15), 'Without x: 1 · 1, so 1.'],
  [A(16), E(17), 'x² shows up twice: x² · 1 and 1 · (−x²/2).'],
  [A(18), E(19), 'Together, x²/2.'],
  [A(20), E(22), 'x⁴ shows up three times: x⁴/24, −x⁴/2, and +x⁴/2.'],
  [A(23), E(24), 'The last two cancel each other out. That leaves x⁴/24.'],
  [A(25), E(26), "x⁴/2 · (−x²/2) would already be x⁶. We don't need that."],
  [A(27), E(27), 'So T₄(x) = 1 + x²/2 + x⁴/24.'],
  [A(28), E(28), 'And now you can see why the second part of the problem suddenly becomes so easy.'],
  [A(29), E(30), 'We plug in our result, this time with the remainder.'],
  [A(31), E(32), 'The ones cancel out, and so do the x²/2 terms.'],
  [A(33), E(33), 'We cancel x⁴.'],
  [A(34), E(35), "What's left is 1/24 + O(x²), and that goes to 0."],
  [A(36), E(36), 'The limit is 1/24.'],
];
