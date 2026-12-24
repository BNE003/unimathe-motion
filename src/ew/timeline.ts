// Zeitplan zu „Eigenwerte ohne charakteristisches Polynom“ (englische Fassung, Linear Algebra“.
// Aufnahme ew-en-take1.mp3 (Adam Spencer, xKhbyU7E3bC6T89Kn26c, eleven_v4), Schlusssatz mit „UniMathe“ aus ew-en-cta.mp3,
// zusammen in ew-en.wav (Atmen abgesenkt). Abschnitte an gemessenen Pausen, Wortmarken aus den Zeitstempeln der Aufnahme.
// Zusätzliche Stille (GAP) nur am Satzende und nur in stillen Pausen ab MIN_PAUSE. Text: voice.txt

export const VOICE = 'voice/ew-en.wav';
export const MUSIC = 'music-ew.wav';

const S: [number, number, string][] = [
  [0.00, 5.00, 'For this linear algebra exam problem, you\'d normally have to find the roots of a cubic polynomial.'], // 0
  [5.59, 6.65, 'But if you look closely,'], // 1
  [6.85, 9.22, 'you can read off the first eigenvalue right away.'], // 2
  [9.95, 12.25, 'Take a look at the individual rows of this matrix.'], // 3
  [12.78, 15.40, 'Four plus one plus one equals six.'], // 4
  [15.96, 18.64, 'One plus three plus two also equals six.'], // 5
  [19.13, 20.99, 'And the last row adds up to six as well.'], // 6
  [21.71, 22.66, 'And here comes the trick.'], // 7
  [23.11, 25.57, 'If all the row sums of a matrix are equal,'], // 8
  [25.88, 28.13, 'then exactly that sum is an eigenvalue.'], // 9
  [28.83, 29.15, 'Why?'], // 10
  [29.57, 32.65, 'If we multiply the matrix by a vector of all ones,'], // 11
  [32.91, 34.61, 'we get exactly the same vector,'], // 12
  [34.76, 35.96, 'just multiplied by six.'], // 13
  [36.32, 40.69, 'And that is exactly the definition of an eigenvector with eigenvalue six.'], // 14
  [41.17, 43.36, 'But how do we find the other two eigenvalues?'], // 15
  [43.93, 45.94, 'For that, we use two more properties.'], // 16
  [46.40, 50.09, 'The sum of all eigenvalues equals the trace of the matrix.'], // 17
  [50.39, 52.34, 'That is, the sum of its main diagonal.'], // 18
  [52.97, 55.43, 'Four plus three plus three equals ten.'], // 19
  [55.90, 57.94, 'Since we already know one eigenvalue,'], // 20
  [58.11, 59.88, 'the other two must add up to four.'], // 21
  [60.53, 64.67, 'The second property is that the product of all eigenvalues equals the determinant.'], // 22
  [65.02, 67.38, 'And we calculate that using the rule of Sarrus.'], // 23
  [67.91, 71.43, 'We multiply along the three downward diagonals and add the results.'], // 24
  [71.89, 74.88, 'Then we subtract the products of the three upward diagonals.'], // 25
  [75.30, 76.47, 'That gives us eighteen.'], // 26
  [77.11, 78.26, 'And now it\'s your turn.'], // 27
  [78.89, 81.64, 'Which two numbers add up to four and multiply to three?'], // 28
  [82.45, 82.96, 'Exactly.'], // 29
  [83.28, 84.22, 'One and three.'], // 30
  [84.66, 87.37, 'And with that, we\'ve found all three eigenvalues,'], // 31
  [87.54, 90.12, 'without ever having to set up the characteristic polynomial.'], // 32
  [90.87, 93.45, 'UniMathe, on the App Store and Google Play.'], // 33
  [93.95, 95.04, 'For your next math exam.'], // 34
];
// Wortanfänge je Abschnitt in Sekunden der Sprachdatei (Zeitstempel der Aufnahme)
const WORDS: [string, number][][] = [
  [['For', 0.00], ['this', 0.28], ['linear', 0.56], ['algebra', 0.80], ['exam', 1.20], ['problem', 1.60], ['you\'d', 2.24], ['normally', 2.56], ['have', 2.80], ['to', 2.96], ['find', 3.12], ['the', 3.32], ['roots', 3.52], ['of', 3.84], ['a', 3.92], ['cubic', 4.08], ['polynomial', 4.40]],
  [['But', 5.60], ['if', 5.68], ['you', 5.80], ['look', 5.92], ['closely', 6.08]],
  [['you', 6.88], ['can', 7.04], ['read', 7.20], ['off', 7.36], ['the', 7.60], ['first', 7.80], ['eigenvalue', 8.08], ['right', 8.72], ['away', 9.08]],
  [['Take', 9.92], ['a', 10.16], ['look', 10.24], ['at', 10.36], ['the', 10.48], ['individual', 10.80], ['rows', 11.20], ['of', 11.48], ['this', 11.60], ['matrix', 11.76]],
  [['Four', 12.80], ['plus', 13.28], ['one', 13.60], ['plus', 13.92], ['one', 14.24], ['equals', 14.64], ['six', 15.04]],
  [['One', 16.00], ['plus', 16.32], ['three', 16.68], ['plus', 16.88], ['two', 17.20], ['also', 17.60], ['equals', 18.08], ['six', 18.32]],
  [['And', 19.12], ['the', 19.24], ['last', 19.36], ['row', 19.68], ['adds', 19.92], ['up', 20.16], ['to', 20.28], ['six', 20.40], ['as', 20.64], ['well', 20.80]],
  [['And', 21.68], ['here', 21.84], ['comes', 22.12], ['the', 22.28], ['trick', 22.40]],
  [['If', 23.20], ['all', 23.52], ['the', 23.76], ['row', 23.92], ['sums', 24.16], ['of', 24.44], ['a', 24.56], ['matrix', 24.64], ['are', 25.04], ['equal', 25.20]],
  [['then', 25.92], ['exactly', 26.16], ['that', 26.72], ['sum', 26.96], ['is', 27.36], ['an', 27.52], ['eigenvalue', 27.64]],
  [['Why', 28.88]],
  [['If', 29.76], ['we', 30.00], ['multiply', 30.28], ['the', 30.56], ['matrix', 30.64], ['by', 31.12], ['a', 31.28], ['vector', 31.36], ['of', 31.68], ['all', 31.92], ['ones', 32.24]],
  [['we', 32.92], ['get', 33.04], ['exactly', 33.20], ['the', 33.80], ['same', 33.92], ['vector', 34.16]],
  [['just', 34.80], ['multiplied', 34.96], ['by', 35.44], ['six', 35.60]],
  [['And', 36.48], ['that', 36.72], ['is', 37.04], ['exactly', 37.24], ['the', 37.76], ['definition', 37.84], ['of', 38.44], ['an', 38.56], ['eigenvector', 38.72], ['with', 39.44], ['eigenvalue', 39.68], ['six', 40.32]],
  [['But', 41.36], ['how', 41.52], ['do', 41.64], ['we', 41.76], ['find', 41.92], ['the', 42.08], ['other', 42.24], ['two', 42.48], ['eigenvalues', 42.64]],
  [['For', 43.92], ['that', 44.08], ['we', 44.52], ['use', 44.64], ['two', 44.96], ['more', 45.20], ['properties', 45.44]],
  [['The', 46.56], ['sum', 46.80], ['of', 47.12], ['all', 47.36], ['eigenvalues', 47.60], ['equals', 48.40], ['the', 48.80], ['trace', 48.96], ['of', 49.36], ['the', 49.48], ['matrix', 49.60]],
  [['That', 50.40], ['is', 50.56], ['the', 50.96], ['sum', 51.12], ['of', 51.40], ['its', 51.52], ['main', 51.68], ['diagonal', 51.92]],
  [['Four', 53.04], ['plus', 53.44], ['three', 53.68], ['plus', 54.08], ['three', 54.48], ['equals', 54.80], ['ten', 55.20]],
  [['Since', 56.08], ['we', 56.32], ['already', 56.56], ['know', 56.80], ['one', 57.04], ['eigenvalue', 57.28]],
  [['the', 58.16], ['other', 58.32], ['two', 58.56], ['must', 58.88], ['add', 59.20], ['up', 59.36], ['to', 59.48], ['four', 59.68]],
  [['The', 60.72], ['second', 60.88], ['property', 61.20], ['is', 61.68], ['that', 61.84], ['the', 62.00], ['product', 62.16], ['of', 62.56], ['all', 62.72], ['eigenvalues', 62.88], ['equals', 63.60], ['the', 64.00], ['determinant', 64.08]],
  [['And', 65.12], ['we', 65.28], ['calculate', 65.60], ['that', 65.92], ['using', 66.16], ['the', 66.44], ['rule', 66.56], ['of', 66.76], ['Sarrus', 66.88]],
  [['We', 67.92], ['multiply', 68.08], ['along', 68.72], ['the', 68.96], ['three', 69.12], ['downward', 69.44], ['diagonals', 69.84], ['and', 70.48], ['add', 70.72], ['the', 70.84], ['results', 71.16]],
  [['Then', 71.92], ['we', 72.24], ['subtract', 72.40], ['the', 72.84], ['products', 72.96], ['of', 73.36], ['the', 73.48], ['three', 73.60], ['upward', 73.92], ['diagonals', 74.32]],
  [['That', 75.28], ['gives', 75.52], ['us', 75.76], ['eighteen', 76.00]],
  [['And', 77.20], ['now', 77.36], ['it\'s', 77.68], ['your', 77.92], ['turn', 78.08]],
  [['Which', 78.88], ['two', 79.12], ['numbers', 79.36], ['add', 79.76], ['up', 79.92], ['to', 80.04], ['four', 80.24], ['and', 80.64], ['multiply', 80.80], ['to', 81.24], ['three', 81.44]],
  [['Exactly', 82.48]],
  [['One', 83.36], ['and', 83.76], ['three', 84.00]],
  [['And', 84.80], ['with', 84.96], ['that', 85.16], ['we\'ve', 85.48], ['found', 85.84], ['all', 86.08], ['three', 86.40], ['eigenvalues', 86.64]],
  [['without', 87.68], ['ever', 87.92], ['having', 88.16], ['to', 88.44], ['set', 88.56], ['up', 88.72], ['the', 88.88], ['characteristic', 89.12], ['polynomial', 89.60]],
  [['UniMathe', 90.82], ['on', 91.86], ['the', 91.98], ['App', 92.10], ['Store', 92.34], ['and', 92.74], ['Google', 92.90], ['Play', 93.22]],
  [['For', 93.94], ['your', 94.10], ['next', 94.30], ['math', 94.50], ['exam', 94.74]],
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
  25: 2.9, // dritte rote Diagonale, Summe
  26: 4.4, // 6 · λ₂ · λ₃ = 18, durch 6
  28: 2.4, // Denkpause
  30: 1.3, // Haken
  32: 2.4, // Zusammenfassung lesen
};

// Schnittpunkte: Mitte der stillen Stelle jeder Pause (gemessen)
const CUT = [5.295, 6.75, 9.585, 12.515, 15.68, 18.885, 21.35, 22.885, 25.725, 28.48, 29.36, 32.78, 34.685, 36.14, 40.93, 43.645, 46.17, 50.24, 52.655, 55.665, 58.025, 60.205, 64.845, 67.645, 71.66, 75.09, 76.79, 78.575, 82.045, 83.12, 84.44, 87.455, 90.495, 93.7];
const VOICE_END = 95.3000;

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
  det: 0.8,
  mat: 1.75,
  poly: W(0, 'roots'),
  dritten: W(0, 'cubic'),
  schau: W(1, 'look'),
  ab: W(2, 'right'),
  // Zeilensummen
  zeilen: A(3),
  r1: A(4),
  r2: A(5),
  r3: A(6),
  trick: W(7, 'trick'),
  gleich: W(8, 'equal'),
  summe: W(9, 'sum'),
  eigen: W(9, 'eigenvalue'),
  // Warum
  warum: A(10),
  mult: A(11),
  vektor: W(11, 'vector'),
  einsen: W(11, 'ones'),
  sechs: W(13, 'six'),
  def: W(14, 'definition'),
  defV: W(14, 'eigenvector'),
  defL: W(14, 'eigenvalue'),
  // Spur
  wie: A(15),
  beiden: W(15, 'other'),
  sum: A(17) + 0.11,
  spur: W(17, 'trace'),
  haupt: W(18, 'main'),
  vier: A(19),
  zehn: W(19, 'ten'),
  kennen: W(20, 'know'),
  minus: W(20, 'eigenvalue') + 0.35,
  zus4: W(21, 'up'),
  legS: E(21) + 0.85,
  // Determinante
  prod: W(22, 'product'),
  detA: W(22, 'determinant'),
  regel: W(23, 'rule'),
  gruen: A(24) + 0.09,
  rot: A(25) + 0.16,
  sumD: E(25) + 1.25,
  acht: W(26, 'eighteen'),
  back: E(26) + 0.55,
  legP: E(26) + 3.6, // Rahmen um λ₂ · λ₃ = 3
  // Mitraten
  dran: A(27),
  welche: A(28) + 0.16,
  add4: W(28, 'add'),
  mal3: W(28, 'multiply'),
  pause: E(28) + 0.1,
  auf: A(30) - 0.3,
  haken: W(30, 'three'),
  // Ergebnis
  fertig: A(31),
  alle: W(31, 'all'),
  ohne: A(32),
  // CTA
  cta: A(33),
  stores: W(33, 'App'),
};

// Untertitel: [Start, Ende] im Video. Im CTA keine.
export const SUBTITLES: [number, number, string][] = [
  [A(0), E(0), "For this linear algebra exam problem, you'd normally have to find the roots of a cubic polynomial."],
  [A(1), E(2), 'But if you look closely, you can read off the first eigenvalue right away.'],
  [A(3), E(3), 'Take a look at the individual rows of this matrix.'],
  [A(4), E(4), '4 plus 1 plus 1 equals 6.'],
  [A(5), E(5), '1 plus 3 plus 2 also equals 6.'],
  [A(6), E(6), 'And the last row adds up to 6 as well.'],
  [A(7), E(7), 'And here comes the trick.'],
  [A(8), E(9), 'If all the row sums of a matrix are equal, then exactly that sum is an eigenvalue.'],
  [A(10), E(10), 'Why?'],
  [A(11), E(11), 'If we multiply the matrix by a vector of all ones,'],
  [A(12), E(13), 'we get exactly the same vector, just multiplied by 6.'],
  [A(14), E(14), 'And that is exactly the definition of an eigenvector with eigenvalue 6.'],
  [A(15), E(15), 'But how do we find the other two eigenvalues?'],
  [A(16), E(16), 'For that, we use two more properties.'],
  [A(17), E(17), 'The sum of all eigenvalues equals the trace of the matrix.'],
  [A(18), E(18), 'That is, the sum of its main diagonal.'],
  [A(19), E(19), '4 plus 3 plus 3 equals 10.'],
  [A(20), E(21), 'Since we already know one eigenvalue, the other two must add up to 4.'],
  [A(22), E(22), 'The second property is that the product of all eigenvalues equals the determinant.'],
  [A(23), E(23), 'And we calculate that using the rule of Sarrus.'],
  [A(24), E(24), 'We multiply along the three downward diagonals and add the results.'],
  [A(25), E(25), 'Then we subtract the products of the three upward diagonals.'],
  [A(26), E(26), 'That gives us 18.'],
  [A(27), E(27), "And now it's your turn."],
  [A(28), E(28), 'Which two numbers add up to 4 and multiply to 3?'],
  [A(29), E(30), 'Exactly. 1 and 3.'],
  [A(31), E(31), "And with that, we've found all three eigenvalues,"],
  [A(32), E(32), 'without ever having to set up the characteristic polynomial.'],
];
