// Zeitplan zu „Taylorreihe: Sinus aus Potenzen“, englische Fassung.
// Aufnahme tay-en-take1.mp3 (Adam Spencer, xKhbyU7E3bC6T89Kn26c, eleven_v4), Atmen abgesenkt in tay-en.wav. Text: voice.txt
// Abschnitte an gemessenen Pausen, Wortmarken aus den Zeitstempeln der Aufnahme.
// Zusätzliche Stille (GAP) nur in stillen Pausen ab MIN_PAUSE.
export const VOICE = 'voice/tay-en.wav';
export const MUSIC = 'music-tay.wav';

const S: [number, number, string][] = [
  [0.00, 3.08, 'How does your calculator actually compute the sine of a number?'], // 0
  [3.72, 8.51, 'Surprisingly, you can rebuild a sine curve using nothing but simple powers of X.'], // 1
  [8.97, 11.69, 'Let\'s start with the function F of X equals X.'], // 2
  [12.30, 15.59, 'Near zero, it already looks surprisingly similar to sine.'], // 3
  [16.06, 17.96, 'But the further we move away from zero,'], // 4
  [18.13, 19.45, 'the bigger the difference gets.'], // 5
  [19.90, 22.83, 'If we now subtract X cubed over three factorial,'], // 6
  [23.09, 24.40, 'our line starts to bend.'], // 7
  [24.96, 27.58, 'If we add X to the fifth over five factorial,'], // 8
  [27.84, 29.23, 'it gets even closer to sine.'], // 9
  [29.78, 35.14, 'With every additional term, the region where the two functions are nearly identical keeps getting bigger.'], // 10
  [35.83, 39.56, 'If we keep this process going forever, we get exactly the sine function.'], // 11
  [40.17, 41.76, 'This is called a Taylor series.'], // 12
  [42.17, 43.69, 'And here\'s the fascinating part.'], // 13
  [44.24, 49.12, 'With simple powers, we can also rebuild functions like the exponential function, or cosine.'], // 14
  [49.62, 53.53, 'Suddenly, complicated math can be described with simple arithmetic.'], // 15
  [54.07, 59.00, 'If you really want to understand higher math, you\'ll find more explanations like this in UniMath,'], // 16
  [59.34, 60.68, 'for iOS and Android.'], // 17
];
// Wortanfänge je Abschnitt in Sekunden der Sprachdatei (Zeitstempel der Aufnahme)
const WORDS: [string, number][][] = [
  [['How', 0.00], ['does', 0.24], ['your', 0.40], ['calculator', 0.80], ['actually', 1.20], ['compute', 1.68], ['the', 2.12], ['sine', 2.32], ['of', 2.60], ['a', 2.68], ['number', 2.80]],
  [['Surprisingly', 3.68], ['you', 4.76], ['can', 4.88], ['rebuild', 5.04], ['a', 5.48], ['sine', 5.60], ['curve', 5.92], ['using', 6.24], ['nothing', 6.72], ['but', 6.96], ['simple', 7.20], ['powers', 7.60], ['of', 8.00], ['X', 8.16]],
  [['Let\'s', 9.12], ['start', 9.40], ['with', 9.56], ['the', 9.68], ['function', 9.96], ['F', 10.32], ['of', 10.52], ['X', 10.64], ['equals', 11.04], ['X', 11.36]],
  [['Near', 12.32], ['zero', 12.56], ['it', 13.12], ['already', 13.48], ['looks', 13.76], ['surprisingly', 14.04], ['similar', 14.72], ['to', 15.12], ['sine', 15.28]],
  [['But', 16.16], ['the', 16.32], ['further', 16.44], ['we', 16.80], ['move', 16.96], ['away', 17.16], ['from', 17.36], ['zero', 17.60]],
  [['the', 18.16], ['bigger', 18.28], ['the', 18.56], ['difference', 18.80], ['gets', 19.04]],
  [['If', 20.00], ['we', 20.16], ['now', 20.32], ['subtract', 20.48], ['X', 21.04], ['cubed', 21.36], ['over', 21.68], ['three', 21.92], ['factorial', 22.24]],
  [['our', 23.12], ['line', 23.28], ['starts', 23.68], ['to', 23.88], ['bend', 24.00]],
  [['If', 25.04], ['we', 25.20], ['add', 25.36], ['X', 25.60], ['to', 25.80], ['the', 25.92], ['fifth', 26.08], ['over', 26.40], ['five', 26.72], ['factorial', 26.96]],
  [['it', 27.84], ['gets', 28.00], ['even', 28.16], ['closer', 28.40], ['to', 28.84], ['sine', 28.96]],
  [['With', 29.92], ['every', 30.28], ['additional', 30.48], ['term', 30.96], ['the', 31.56], ['region', 31.68], ['where', 32.08], ['the', 32.20], ['two', 32.32], ['functions', 32.56], ['are', 32.96], ['nearly', 33.20], ['identical', 33.52], ['keeps', 34.24], ['getting', 34.56], ['bigger', 34.88]],
  [['If', 35.84], ['we', 35.96], ['keep', 36.08], ['this', 36.24], ['process', 36.40], ['going', 36.80], ['forever', 37.04], ['we', 37.84], ['get', 38.00], ['exactly', 38.16], ['the', 38.80], ['sine', 38.96], ['function', 39.28]],
  [['This', 40.16], ['is', 40.32], ['called', 40.48], ['a', 40.80], ['Taylor', 40.96], ['series', 41.36]],
  [['And', 42.24], ['here\'s', 42.48], ['the', 42.80], ['fascinating', 42.92], ['part', 43.52]],
  [['With', 44.24], ['simple', 44.56], ['powers', 44.80], ['we', 45.48], ['can', 45.64], ['also', 45.92], ['rebuild', 46.16], ['functions', 46.56], ['like', 47.04], ['the', 47.16], ['exponential', 47.28], ['function', 47.92], ['or', 48.52], ['cosine', 48.64]],
  [['Suddenly', 49.84], ['complicated', 50.56], ['math', 51.20], ['can', 51.60], ['be', 51.72], ['described', 51.88], ['with', 52.40], ['simple', 52.56], ['arithmetic', 52.96]],
  [['If', 54.24], ['you', 54.40], ['really', 54.68], ['want', 54.88], ['to', 55.00], ['understand', 55.12], ['higher', 55.60], ['math', 55.92], ['you\'ll', 56.56], ['find', 56.80], ['more', 56.96], ['explanations', 57.24], ['like', 57.88], ['this', 58.12], ['in', 58.32], ['UniMath', 58.56]],
  [['for', 59.36], ['iOS', 59.52], ['and', 60.08], ['Android', 60.24]],
];

// Stille nach einem Abschnitt im Video; ohne Eintrag bleibt die Pause der Aufnahme
const GAP: Record<number, number> = {
  0: 0.9, // Zoom ins Ergebnis
  1: 1.5, // Zeitraffer: Potenzen bauen den Sinus
  2: 0.7,
  3: 0.8,
  5: 0.8,
  7: 1.0, // Krümmung steht
  9: 1.0,
  10: 1.0,
  11: 1.3, // alle Ziffern stimmen
  12: 0.9, // Reihe steht
  14: 2.3, // Kosinus baut sich auf
  15: 0.9,
};

// Schnittpunkte: Mitte der stillen Stelle jeder Pause (gemessen)
const CUT = [3.4, 8.74, 11.995, 15.825, 18.045, 19.675, 22.96, 24.68, 27.71, 29.505, 35.485, 39.865, 41.965, 43.965, 49.37, 53.8, 59.17];
const VOICE_END = 60.8800;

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

// Wortanfang im Video: Abschnitt, Wort, wievieltes Vorkommen
export const W = (i: number, word: string, nth = 0) => {
  const hits = WORDS[i].filter(([w]) => w === word);
  if (!hits[nth]) throw new Error(`Wort „${word}“ fehlt in Abschnitt ${i}`);
  return CLIPS[i].at + Math.max(0, hits[nth][1] - CLIPS[i].from);
};
export const A = (i: number) => CLIPS[i].at;
export const E = (i: number) => CLIPS[i].at + (CLIPS[i].to - CLIPS[i].from);
const LAST = CLIPS[CLIPS.length - 1];
export const TOTAL = Math.round((LAST.at + (LAST.to - LAST.from) + 1.2) * 10) / 10;

export const T = {
  // Hook: Rechner
  rechner: 0,
  ergebnis: W(0, 'sine'), // „den Sinus einer Zahl“
  zoom: E(0) + 0.05,
  graph: A(1) + 0.3,
  potenzen: W(1, 'simple'), // „einfache Potenzen nachbauen“
  zeitraffer: W(1, 'simple') + 0.6,
  // f(x) = x
  beginnen: A(2),
  fx: W(2, 'F'),
  istX: W(2, 'equals'),
  naehe: A(3),
  aehnlich: W(3, 'surprisingly'),
  weiter: A(4),
  unterschied: A(5),
  // Terme
  sub: A(6),
  x3: W(6, 'X'),
  fak3: W(6, 'three'),
  kruemmen: A(7),
  add: A(8),
  x5: W(8, 'X'),
  naehert: A(9),
  jeder: A(10),
  bereich: W(10, 'region'),
  groesser: W(10, 'bigger'),
  // Zeitraffer bis Grad 25
  fuehren: A(11),
  prozess: W(11, 'process'),
  exakt: W(11, 'exactly'),
  taylor: A(12),
  taylorWort: W(12, 'Taylor'),
  // e^x und cos
  faszin: A(13),
  potenzen2: A(14),
  expo: W(14, 'functions'),
  kosinus: W(14, 'cosine') - 0.3,
  kompliziert: A(15),
  rechenop: W(15, 'with'),
  // CTA
  cta: A(16),
  unimathe: W(16, 'UniMath'),
  ios: A(17),
  android: W(17, 'Android'),
};

// Untertitel: [Start, Ende] im Video. Im CTA keine.
export const SUBTITLES: [number, number, string][] = [
  [A(0), E(0), 'How does your calculator actually compute the sine of a number?'],
  [A(1), E(1), 'Surprisingly, you can rebuild a sine curve using nothing but simple powers of x.'],
  [A(2), E(2), "Let's start with the function f(x) = x."],
  [A(3), E(3), 'Near 0, it already looks surprisingly similar to sine.'],
  [A(4), E(5), 'But the further we move away from 0, the bigger the difference gets.'],
  [A(6), E(7), 'If we now subtract x³/3!, our line starts to bend.'],
  [A(8), E(9), 'If we add x⁵/5!, it gets even closer to sine.'],
  [A(10), E(10), 'With every additional term, the region where the two functions are nearly identical keeps getting bigger.'],
  [A(11), E(11), 'If we keep this process going forever, we get exactly the sine function.'],
  [A(12), E(12), 'This is called a Taylor series.'],
  [A(13), E(13), "And here's the fascinating part:"],
  [A(14), E(14), 'With simple powers, we can also rebuild functions like the exponential function, or cosine.'],
  [A(15), E(15), 'Suddenly, complicated math can be described with simple arithmetic.'],
];
