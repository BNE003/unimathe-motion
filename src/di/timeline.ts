// Zeitplan zu „DI-Methode: ∫ x³·e^{2x} dx“, englische Fassung.
// Aufnahme di-en-take1.mp3 (Adam Spencer, xKhbyU7E3bC6T89Kn26c, eleven_v4), Atmen abgesenkt in di-en.wav. Text: voice.txt
// Abschnitte an gemessenen Pausen, Wortmarken aus den Zeitstempeln der Aufnahme.
// Zusätzliche Stille (GAP) nur in stillen Pausen ab MIN_PAUSE.

export const VOICE = 'voice/di-en.wav';
export const MUSIC = 'music-di.wav';

const S: [number, number, string][] = [
  [0.00, 4.57, 'For this calculus exam problem, you\'d normally have to integrate by parts three times.'], // 0
  [5.01, 7.70, 'With this trick, a single table is all you need.'], // 1
  [8.16, 9.67, 'It\'s called the D-I method.'], // 2
  [10.18, 13.42, 'D stands for differentiate, and I stands for integrate.'], // 3
  [14.10, 17.62, 'We write the polynomial on the left, and the exponential function on the right.'], // 4
  [18.28, 21.78, 'On the left side, we simply keep differentiating until we reach zero.'], // 5
  [22.34, 24.33, 'X cubed becomes three X squared,'], // 6
  [24.71, 25.54, 'then six X,'], // 7
  [25.83, 26.42, 'then six,'], // 8
  [26.76, 27.83, 'and finally zero.'], // 9
  [28.38, 30.88, 'On the right side, we do exactly the opposite.'], // 10
  [31.23, 32.31, 'We keep integrating.'], // 11
  [32.78, 36.87, 'The antiderivative of E to the two X is one half E to the two X.'], // 12
  [37.18, 41.45, 'And since every further integration divides by two again, we get one fourth,'], // 13
  [41.76, 42.36, 'one eighth,'], // 14
  [42.63, 44.02, 'and finally one sixteenth.'], // 15
  [44.74, 48.71, 'Now we start on the left with a plus, and switch the sign in every row.'], // 16
  [49.35, 50.82, 'And now comes the real trick.'], // 17
  [51.33, 55.80, 'We simply multiply diagonally, down to the right, and keep the sign of that row.'], // 18
  [56.32, 59.78, 'So, X cubed times one half E to the two X.'], // 19
  [60.32, 63.77, 'Minus three X squared times one fourth E to the two X.'], // 20
  [64.31, 67.37, 'Plus six X times one eighth E to the two X.'], // 21
  [67.79, 70.99, 'And minus six times one sixteenth E to the two X.'], // 22
  [71.50, 72.81, 'Now we just simplify,'], // 23
  [73.06, 76.23, 'factor out E to the two X, and add the constant of integration.'], // 24
  [76.87, 82.41, 'And just like that, we\'ve integrated by parts three times, without ever writing out the long formula.'], // 25
  [83.05, 85.57, 'UniMath, on the App Store and Google Play.'], // 26
  [86.04, 87.18, 'For your next math exam.'], // 27
];
// Wortanfänge je Abschnitt in Sekunden der Sprachdatei (Zeitstempel der Aufnahme)
const WORDS: [string, number][][] = [
  [['For', 0.00], ['this', 0.24], ['calculus', 0.40], ['exam', 0.96], ['problem', 1.20], ['you\'d', 1.80], ['normally', 2.16], ['have', 2.40], ['to', 2.60], ['integrate', 2.72], ['by', 3.12], ['parts', 3.28], ['three', 3.76], ['times', 4.08]],
  [['With', 4.96], ['this', 5.20], ['trick', 5.36], ['a', 5.92], ['single', 6.16], ['table', 6.48], ['is', 6.88], ['all', 7.12], ['you', 7.36], ['need', 7.56]],
  [['It\'s', 8.16], ['called', 8.44], ['the', 8.64], ['D-I', 8.80], ['method', 9.36]],
  [['D', 10.24], ['stands', 10.56], ['for', 10.88], ['differentiate', 10.96], ['and', 12.00], ['I', 12.24], ['stands', 12.56], ['for', 12.88], ['integrate', 12.96]],
  [['We', 14.00], ['write', 14.24], ['the', 14.40], ['polynomial', 14.56], ['on', 15.12], ['the', 15.24], ['left', 15.36], ['and', 15.88], ['the', 16.00], ['exponential', 16.08], ['function', 16.72], ['on', 17.12], ['the', 17.24], ['right', 17.36]],
  [['On', 18.24], ['the', 18.40], ['left', 18.48], ['side', 18.72], ['we', 19.20], ['simply', 19.36], ['keep', 19.68], ['differentiating', 20.08], ['until', 20.72], ['we', 21.04], ['reach', 21.24], ['zero', 21.44]],
  [['X', 22.40], ['cubed', 22.64], ['becomes', 23.04], ['three', 23.52], ['X', 23.76], ['squared', 23.92]],
  [['then', 24.72], ['six', 24.96], ['X', 25.36]],
  [['then', 25.84], ['six', 26.08]],
  [['and', 26.76], ['finally', 26.96], ['zero', 27.52]],
  [['On', 28.56], ['the', 28.72], ['right', 28.80], ['side', 29.04], ['we', 29.48], ['do', 29.60], ['exactly', 29.80], ['the', 30.32], ['opposite', 30.48]],
  [['We', 31.20], ['keep', 31.44], ['integrating', 31.76]],
  [['The', 32.96], ['antiderivative', 33.12], ['of', 33.88], ['E', 34.08], ['to', 34.24], ['the', 34.36], ['two', 34.48], ['X', 34.72], ['is', 35.12], ['one', 35.36], ['half', 35.60], ['E', 36.00], ['to', 36.12], ['the', 36.24], ['two', 36.40], ['X', 36.56]],
  [['And', 37.28], ['since', 37.56], ['every', 37.76], ['further', 38.16], ['integration', 38.68], ['divides', 39.04], ['by', 39.40], ['two', 39.60], ['again', 39.92], ['we', 40.44], ['get', 40.56], ['one', 40.80], ['fourth', 41.04]],
  [['one', 41.84], ['eighth', 42.00]],
  [['and', 42.64], ['finally', 42.80], ['one', 43.44], ['sixteenth', 43.60]],
  [['Now', 44.96], ['we', 45.20], ['start', 45.40], ['on', 45.56], ['the', 45.68], ['left', 45.84], ['with', 46.16], ['a', 46.28], ['plus', 46.40], ['and', 47.00], ['switch', 47.20], ['the', 47.48], ['sign', 47.60], ['in', 47.92], ['every', 48.16], ['row', 48.48]],
  [['And', 49.36], ['now', 49.52], ['comes', 49.84], ['the', 50.12], ['real', 50.32], ['trick', 50.56]],
  [['We', 51.28], ['simply', 51.52], ['multiply', 51.92], ['diagonally', 52.48], ['down', 53.48], ['to', 53.64], ['the', 53.76], ['right', 53.84], ['and', 54.40], ['keep', 54.56], ['the', 54.84], ['sign', 54.96], ['of', 55.24], ['that', 55.36], ['row', 55.60]],
  [['So', 56.40], ['X', 57.20], ['cubed', 57.44], ['times', 57.92], ['one', 58.32], ['half', 58.48], ['E', 58.88], ['to', 59.04], ['the', 59.16], ['two', 59.28], ['X', 59.52]],
  [['Minus', 60.40], ['three', 61.04], ['X', 61.28], ['squared', 61.48], ['times', 61.92], ['one', 62.24], ['fourth', 62.56], ['E', 62.88], ['to', 63.04], ['the', 63.20], ['two', 63.32], ['X', 63.52]],
  [['Plus', 64.32], ['six', 64.96], ['X', 65.28], ['times', 65.52], ['one', 65.92], ['eighth', 66.16], ['E', 66.48], ['to', 66.64], ['the', 66.76], ['two', 66.88], ['X', 67.12]],
  [['And', 67.76], ['minus', 68.00], ['six', 68.64], ['times', 68.96], ['one', 69.28], ['sixteenth', 69.44], ['E', 70.16], ['to', 70.28], ['the', 70.40], ['two', 70.56], ['X', 70.72]],
  [['Now', 71.68], ['we', 71.92], ['just', 72.08], ['simplify', 72.24]],
  [['factor', 73.12], ['out', 73.52], ['E', 73.68], ['to', 73.84], ['the', 73.96], ['two', 74.08], ['X', 74.32], ['and', 74.76], ['add', 74.96], ['the', 75.16], ['constant', 75.28], ['of', 75.68], ['integration', 75.76]],
  [['And', 76.88], ['just', 77.12], ['like', 77.36], ['that', 77.64], ['we\'ve', 78.04], ['integrated', 78.32], ['by', 78.80], ['parts', 78.96], ['three', 79.44], ['times', 79.76], ['without', 80.56], ['ever', 80.80], ['writing', 81.12], ['out', 81.44], ['the', 81.60], ['long', 81.80], ['formula', 82.00]],
  [['UniMath', 83.12], ['on', 84.04], ['the', 84.16], ['App', 84.32], ['Store', 84.48], ['and', 84.84], ['Google', 85.04], ['Play', 85.28]],
  [['For', 86.00], ['your', 86.16], ['next', 86.40], ['math', 86.64], ['exam', 86.88]],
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
  19: 1.0, // Term 1
  20: 1.0, // Term 2
  21: 1.0, // Term 3
  22: 2.3, // Term 4, dann alle Pfeile: Bild zum Abspeichern
  23: 1.7, // Brüche kürzen
  24: 1.2, // Rahmen
  25: 1.3, // Formel wird durchgestrichen
};

// Schnittpunkte: Mitte der stillen Stelle jeder Pause (gemessen)
const CUT = [4.79, 7.93, 9.925, 13.76, 17.95, 22.06, 24.52, 25.685, 26.59, 28.105, 31.055, 32.545, 37.025, 41.605, 42.495, 44.38, 49.03, 51.075, 56.06, 60.05, 64.04, 67.58, 71.245, 72.935, 76.55, 82.73, 85.805];
const VOICE_END = 87.4400;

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
  dreimal: W(0, 'integrate'),
  trick: W(1, 'trick'),
  // DI-Methode
  di: W(2, 'D-I'),
  diff: W(3, 'differentiate'),
  integ: W(3, 'integrate'),
  poly: W(4, 'polynomial'),
  expo: W(4, 'exponential'),
  // Differenzieren
  links: A(5),
  d1: W(6, 'three'),
  d2: W(7, 'six'),
  d3: W(8, 'six'),
  d4: W(9, 'zero'),
  // Integrieren
  rechts: A(10),
  immer: A(11),
  stamm: A(12),
  stammE: W(12, 'E'),
  halb: W(12, 'one'),
  teilen: W(13, 'divides'),
  i2: W(13, 'one'),
  i3: A(14),
  i4: W(15, 'one'),
  // Vorzeichen
  plus: W(16, 'plus'),
  wechsel: W(16, 'switch'),
  signEnd: E(16),
  // Trick
  trick2: A(17),
  diag: W(18, 'diagonally'),
  vorz: W(18, 'keep'),
  also: A(19),
  // je Term: Vorzeichen, Faktor links, Faktor rechts, Satzende
  terms: [
    {s: W(19, 'X'), d: W(19, 'X'), i: W(19, 'one'), e: E(19)},
    {s: W(20, 'Minus'), d: W(20, 'three'), i: W(20, 'one'), e: E(20)},
    {s: W(21, 'Plus'), d: W(21, 'six'), i: W(21, 'one'), e: E(21)},
    {s: W(22, 'minus'), d: W(22, 'six'), i: W(22, 'one'), e: E(22)},
  ],
  alle: E(22) + 0.75, // alle vier Pfeile gleichzeitig
  // Ergebnis
  kuerz: A(23),
  aus: A(24),
  ausk: W(24, 'E'),
  konst: W(24, 'constant'),
  box: E(24) + 0.1,
  schon: A(25),
  formel: W(25, 'without'),
  // CTA
  cta: A(26),
  stores: W(26, 'App'),
};

// Untertitel: [Start, Ende] im Video. Im CTA keine.
export const SUBTITLES: [number, number, string][] = [
  [A(0), E(0), "For this calculus exam problem, you'd normally have to integrate by parts three times."],
  [A(1), E(1), 'With this trick, a single table is all you need.'],
  [A(2), E(2), "It's called the DI method."],
  [A(3), E(3), 'D stands for differentiate, and I stands for integrate.'],
  [A(4), E(4), 'We write the polynomial on the left, and the exponential function on the right.'],
  [A(5), E(5), 'On the left side, we simply keep differentiating until we reach 0.'],
  [A(6), E(6), 'x^{3} becomes 3x^{2},'],
  [A(7), E(8), 'then 6x, then 6,'],
  [A(9), E(9), 'and finally 0.'],
  [A(10), E(11), 'On the right side, we do exactly the opposite. We keep integrating.'],
  [A(12), E(12), 'The antiderivative of e^{2x} is 1/2 e^{2x}.'],
  [A(13), E(15), 'And since every further integration divides by 2 again, we get 1/4, 1/8, and finally 1/16.'],
  [A(16), E(16), 'Now we start on the left with a plus, and switch the sign in every row.'],
  [A(17), E(17), 'And now comes the real trick.'],
  [A(18), E(18), 'We simply multiply diagonally, down to the right, and keep the sign of that row.'],
  [A(19), E(19), 'So, x^{3} times 1/2 e^{2x}.'],
  [A(20), E(20), 'Minus 3x^{2} times 1/4 e^{2x}.'],
  [A(21), E(21), 'Plus 6x times 1/8 e^{2x}.'],
  [A(22), E(22), 'And minus 6 times 1/16 e^{2x}.'],
  [A(23), E(24), 'Now we just simplify, factor out e^{2x}, and add the constant of integration.'],
  [A(25), E(25), "And just like that, we've integrated by parts three times, without ever writing out the long formula."],
];
