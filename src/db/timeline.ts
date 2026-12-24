// Zeitplan zu „What actually is a determinant?“ (englische Fassung von „Was ist eigentlich eine Determinante?“.
// Aufnahme db-en-take1.mp3 (Adam Spencer, xKhbyU7E3bC6T89Kn26c, eleven_v4), Schlusssatz mit „UniMathe“ aus db-en-cta.mp3,
// zusammen in db-en.wav (Atmen abgesenkt). Abschnitte an gemessenen Pausen, Wortmarken aus den Zeitstempeln der Aufnahme.
// Zusätzliche Stille (GAP) nur am Satzende und nur in stillen Pausen ab MIN_PAUSE. Text: voice.txt

export const VOICE = 'voice/db-en.wav';
export const MUSIC = 'music-db.wav';

const S: [number, number, string][] = [
  [0.00, 2.88, 'You can probably calculate the determinant of a matrix.'], // 0
  [3.34, 5.60, 'But do you actually know what that number means?'], // 1
  [6.03, 7.84, 'Why five, of all numbers?'], // 2
  [8.30, 12.16, 'To understand that, let\'s start by picturing a perfectly ordinary square.'], // 3
  [12.58, 14.02, 'Both sides have length one.'], // 4
  [14.41, 16.16, 'So the area is also one.'], // 5
  [16.59, 19.52, 'You can think of a matrix as a transformation of space.'], // 6
  [19.96, 23.60, 'The first column of the matrix tells us where our first basis vector lands.'], // 7
  [24.05, 25.38, 'And the second column tells us'], // 8
  [25.42, 27.07, 'where the second basis vector lands.'], // 9
  [27.64, 29.60, 'Now take a look at what happened to our square.'], // 10
  [29.98, 32.48, 'One unit of area has suddenly become five.'], // 11
  [32.87, 35.60, 'So the area is exactly five times as large.'], // 12
  [36.08, 39.56, 'And that\'s exactly what the absolute value of the determinant describes.'], // 13
  [40.06, 40.79, 'But wait a second.'], // 14
  [41.17, 42.95, 'A determinant can also be negative.'], // 15
  [43.53, 45.17, 'How can an area become negative?'], // 16
  [45.74, 47.96, 'The area itself stays positive, of course.'], // 17
  [48.31, 51.70, 'The minus sign tells us that the orientation has been reversed.'], // 18
  [52.18, 54.34, 'In this example, the area has doubled,'], // 19
  [54.60, 56.40, 'and the shape was flipped at the same time.'], // 20
  [56.86, 61.22, 'And now you can also see why a matrix with determinant zero has no inverse.'], // 21
  [61.75, 63.37, 'Look at what happens with this matrix.'], // 22
  [63.94, 67.50, 'All of two-dimensional space gets squashed onto a single line.'], // 23
  [67.90, 69.68, 'An entire dimension is lost.'], // 24
  [70.10, 73.62, 'As a result, different points can suddenly land on the same point.'], // 25
  [74.19, 77.83, 'If you now want to go back, you can\'t tell which of the two points you started from.'], // 26
  [78.33, 81.13, 'That\'s exactly why there is no inverse matrix.'], // 27
  [81.65, 85.38, 'So the absolute value of the determinant describes how areas change.'], // 28
  [85.81, 88.04, 'The sign tells you something about the orientation.'], // 29
  [88.46, 91.88, 'And in three-dimensional space, the same thing works with volume.'], // 30
  [92.59, 95.17, 'UniMathe, on the App Store and Google Play.'], // 31
  [95.67, 96.76, 'For your next math exam.'], // 32
];
// Wortanfänge je Abschnitt in Sekunden der Sprachdatei (Zeitstempel der Aufnahme)
const WORDS: [string, number][][] = [
  [['You', 0.00], ['can', 0.24], ['probably', 0.40], ['calculate', 1.08], ['the', 1.40], ['determinant', 1.60], ['of', 2.12], ['a', 2.24], ['matrix', 2.32]],
  [['But', 3.36], ['do', 3.60], ['you', 3.80], ['actually', 4.12], ['know', 4.40], ['what', 4.56], ['that', 4.72], ['number', 4.88], ['means', 5.12]],
  [['Why', 6.12], ['five', 6.48], ['of', 6.96], ['all', 7.12], ['numbers', 7.44]],
  [['To', 8.28], ['understand', 8.40], ['that', 9.00], ['let\'s', 9.44], ['start', 9.60], ['by', 9.92], ['picturing', 10.05], ['a', 10.48], ['perfectly', 10.84], ['ordinary', 11.20], ['square', 11.68]],
  [['Both', 12.64], ['sides', 12.88], ['have', 13.28], ['length', 13.44], ['one', 13.76]],
  [['So', 14.48], ['the', 14.72], ['area', 15.08], ['is', 15.36], ['also', 15.52], ['one', 15.96]],
  [['You', 16.60], ['can', 16.72], ['think', 16.88], ['of', 17.04], ['a', 17.17], ['matrix', 17.28], ['as', 17.80], ['a', 17.92], ['transformation', 18.16], ['of', 18.84], ['space', 18.96]],
  [['The', 20.00], ['first', 20.20], ['column', 20.40], ['of', 20.68], ['the', 20.76], ['matrix', 20.88], ['tells', 21.36], ['us', 21.60], ['where', 21.76], ['our', 22.04], ['first', 22.28], ['basis', 22.48], ['vector', 22.88], ['lands', 23.20]],
  [['And', 24.04], ['the', 24.16], ['second', 24.24], ['column', 24.56], ['tells', 25.00], ['us', 25.28]],
  [['where', 25.44], ['the', 25.60], ['second', 25.68], ['basis', 26.08], ['vector', 26.40], ['lands', 26.72]],
  [['Now', 27.68], ['take', 27.92], ['a', 28.08], ['look', 28.16], ['at', 28.28], ['what', 28.40], ['happened', 28.53], ['to', 28.84], ['our', 28.96], ['square', 29.12]],
  [['One', 30.08], ['unit', 30.32], ['of', 30.56], ['area', 30.80], ['has', 31.04], ['suddenly', 31.28], ['become', 31.68], ['five', 32.08]],
  [['So', 32.92], ['the', 33.04], ['area', 33.32], ['is', 33.60], ['exactly', 33.80], ['five', 34.40], ['times', 34.72], ['as', 35.08], ['large', 35.20]],
  [['And', 36.08], ['that\'s', 36.24], ['exactly', 36.52], ['what', 37.04], ['the', 37.20], ['absolute', 37.36], ['value', 37.84], ['of', 38.16], ['the', 38.28], ['determinant', 38.45], ['describes', 39.00]],
  [['But', 40.00], ['wait', 40.24], ['a', 40.36], ['second', 40.48]],
  [['A', 41.12], ['determinant', 41.24], ['can', 41.84], ['also', 42.08], ['be', 42.40], ['negative', 42.56]],
  [['How', 43.52], ['can', 43.68], ['an', 43.84], ['area', 44.08], ['become', 44.48], ['negative', 44.80]],
  [['The', 45.84], ['area', 46.00], ['itself', 46.36], ['stays', 46.76], ['positive', 47.04], ['of', 47.52], ['course', 47.76]],
  [['The', 48.48], ['minus', 48.64], ['sign', 49.04], ['tells', 49.36], ['us', 49.68], ['that', 49.80], ['the', 49.92], ['orientation', 50.08], ['has', 50.88], ['been', 51.04], ['reversed', 51.20]],
  [['In', 52.24], ['this', 52.40], ['example', 52.68], ['the', 53.24], ['area', 53.36], ['has', 53.68], ['doubled', 54.00]],
  [['and', 54.60], ['the', 54.72], ['shape', 54.88], ['was', 55.20], ['flipped', 55.36], ['at', 55.72], ['the', 55.80], ['same', 55.92], ['time', 56.16]],
  [['And', 56.88], ['now', 57.04], ['you', 57.20], ['can', 57.36], ['also', 57.52], ['see', 57.92], ['why', 58.16], ['a', 58.28], ['matrix', 58.40], ['with', 58.80], ['determinant', 58.96], ['zero', 59.60], ['has', 60.00], ['no', 60.40], ['inverse', 60.72]],
  [['Look', 61.76], ['at', 61.92], ['what', 62.00], ['happens', 62.16], ['with', 62.48], ['this', 62.72], ['matrix', 62.88]],
  [['All', 63.92], ['of', 64.24], ['two-dimensional', 64.40], ['space', 65.12], ['gets', 65.52], ['squashed', 65.76], ['onto', 66.44], ['a', 66.64], ['single', 66.80], ['line', 67.20]],
  [['An', 67.92], ['entire', 68.00], ['dimension', 68.48], ['is', 69.12], ['lost', 69.28]],
  [['As', 70.24], ['a', 70.36], ['result', 70.48], ['different', 71.20], ['points', 71.52], ['can', 71.96], ['suddenly', 72.12], ['land', 72.48], ['on', 72.80], ['the', 72.92], ['same', 73.04], ['point', 73.36]],
  [['If', 74.16], ['you', 74.32], ['now', 74.40], ['want', 74.56], ['to', 74.72], ['go', 74.80], ['back', 75.12], ['you', 75.60], ['can\'t', 75.76], ['tell', 76.00], ['which', 76.32], ['of', 76.48], ['the', 76.56], ['two', 76.72], ['points', 76.88], ['you', 77.16], ['started', 77.28], ['from', 77.72]],
  [['That\'s', 78.32], ['exactly', 78.68], ['why', 79.28], ['there', 79.52], ['is', 79.68], ['no', 79.92], ['inverse', 80.16], ['matrix', 80.64]],
  [['So', 81.68], ['the', 81.84], ['absolute', 82.00], ['value', 82.48], ['of', 82.80], ['the', 82.92], ['determinant', 83.00], ['describes', 83.68], ['how', 84.16], ['areas', 84.40], ['change', 84.96]],
  [['The', 85.76], ['sign', 86.12], ['tells', 86.36], ['you', 86.56], ['something', 86.80], ['about', 87.08], ['the', 87.24], ['orientation', 87.36]],
  [['And', 88.56], ['in', 88.72], ['three-dimensional', 88.96], ['space', 89.60], ['the', 90.24], ['same', 90.44], ['thing', 90.64], ['works', 90.96], ['with', 91.28], ['volume', 91.52]],
  [['UniMathe', 92.54], ['on', 93.58], ['the', 93.70], ['App', 93.82], ['Store', 94.06], ['and', 94.46], ['Google', 94.62], ['Play', 94.94]],
  [['For', 95.66], ['your', 95.82], ['next', 96.02], ['math', 96.22], ['exam', 96.46]],
];

// Stille nach einem Abschnitt im Video; ohne Eintrag bleibt die Pause der Aufnahme
const GAP: Record<number, number> = {
  1: 0.65, // Vorschau wieder aufklappen
  5: 1.3, // Fläche = 1 lesen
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

// Schnittpunkte: Mitte der stillen Stelle jeder Pause (gemessen)
const CUT = [3.11, 5.815, 8.07, 12.37, 14.215, 16.375, 19.74, 23.825, 25.4, 27.355, 29.79, 32.675, 35.84, 39.81, 40.98, 43.24, 45.455, 48.135, 51.94, 54.47, 56.63, 61.485, 63.655, 67.7, 69.89, 73.905, 78.08, 81.39, 85.595, 88.25, 92.235, 95.42];
const VOICE_END = 97.0250;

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
  d1: W(0, 'calculate'),
  d2: W(0, 'determinant'),
  fuenf: W(0, 'matrix'),
  gitter: W(1, 'do'),
  platt: W(1, 'that'),
  warum: A(2),
  // Einheitsquadrat
  ebene: E(2) + 0.1,
  e1: W(3, "let's"),
  e2: W(3, 'picturing'),
  quad: W(3, 'perfectly'),
  seite1: W(4, 'sides'),
  seite2: W(4, 'length'),
  rechn: W(5, 'So'),
  flaeche: W(5, 'one'),
  // Matrix
  mat: A(6) - 0.25,
  wackel: W(6, 'transformation'),
  sp1: W(7, 'first'),
  fly1: W(7, 'tells'),
  ziel1: W(7, 'basis'),
  sp2: W(8, 'second'),
  fly2: W(8, 'tells'),
  ziel2: W(9, 'basis'),
  trans: E(9) + 0.15,
  // Fläche 5
  vorher: W(10, 'take'),
  nachher: W(10, 'happened'),
  recht: E(10) + 0.1,
  weg1: A(11) + 0.05,
  weg2: A(11) + 0.75,
  weg3: A(11) + 1.45,
  gleich5: W(11, 'five'),
  det5: A(12) - 0.1,
  flug5: W(12, 'five'),
  faktor: W(13, 'absolute'),
  kreis: A(13) - 0.05,
  kreis2: W(13, 'determinant'),
  // negativ
  zurueckB: A(14) - 0.15,
  matB: A(15) - 0.13,
  detB: A(15) + 0.17,
  minus: W(15, 'be'),
  frage: A(16) + 0.15,
  transB: A(17) + 0.15,
  arc1: W(18, 'sign'),
  arc2: W(18, 'orientation'),
  mal2: W(19, 'doubled'),
  orient: W(20, 'flipped'),
  // null
  zurueckC: A(21) - 0.2,
  matC: W(21, 'see'),
  detC: W(21, 'matrix') + 0.25,
  null0: W(21, 'zero'),
  spalten: A(22) + 0.08,
  zielC1: W(22, 'happens'),
  zielC2: W(22, 'this'),
  gerade: W(22, 'matrix') + 0.2,
  kollaps: A(23) + 0.1,
  dim: W(24, 'dimension'),
  zurueckP: E(24) + 0.15,
  punkte: W(25, 'different'),
  transP: W(25, 'suddenly'),
  rueck: W(26, 'go'),
  fragez: W(26, 'which'),
  folge: A(27) - 0.1,
  // Zusammenfassung
  karten: A(28) - 0.3,
  k1: W(28, 'absolute'),
  k2: A(29) + 0.1,
  k3: W(29, 'about'),
  raum: A(30) - 0.2,
  spat: W(30, 'space'),
  vol: W(30, 'volume'),
  // CTA
  cta: A(31),
  stores: W(31, 'App'),
};
export const DUR = {trans: 2.35, transB: 2.4, kollaps: 3.45, transP: 1.75};

// Untertitel: [Start, Ende] im Video. Im CTA keine.
export const SUBTITLES: [number, number, string][] = [
  [A(0), E(0), 'You can probably calculate the determinant of a matrix.'],
  [A(1), E(1), 'But do you actually know what that number means?'],
  [A(2), E(2), 'Why 5, of all numbers?'],
  [A(3), E(3), "To understand that, let's start by picturing a perfectly ordinary square."],
  [A(4), E(4), 'Both sides have length 1.'],
  [A(5), E(5), 'So the area is also 1.'],
  [A(6), E(6), 'You can think of a matrix as a transformation of space.'],
  [A(7), E(7), 'The first column of the matrix tells us where our first basis vector lands.'],
  [A(8), E(9), 'And the second column tells us where the second basis vector lands.'],
  [A(10), E(10), 'Now take a look at what happened to our square.'],
  [A(11), E(11), 'One unit of area has suddenly become 5.'],
  [A(12), E(12), 'So the area is exactly five times as large.'],
  [A(13), E(13), "And that's exactly what the absolute value of the determinant describes."],
  [A(14), E(14), 'But wait a second.'],
  [A(15), E(15), 'A determinant can also be negative.'],
  [A(16), E(16), 'How can an area become negative?'],
  [A(17), E(17), 'The area itself stays positive, of course.'],
  [A(18), E(18), 'The minus sign tells us that the orientation has been reversed.'],
  [A(19), E(20), 'In this example, the area has doubled, and the shape was flipped at the same time.'],
  [A(21), E(21), 'And now you can also see why a matrix with determinant 0 has no inverse.'],
  [A(22), E(22), 'Look at what happens with this matrix.'],
  [A(23), E(23), 'All of two-dimensional space gets squashed onto a single line.'],
  [A(24), E(24), 'An entire dimension is lost.'],
  [A(25), E(25), 'As a result, different points can suddenly land on the same point.'],
  [A(26), E(26), "If you now want to go back, you can't tell which of the two points you started from."],
  [A(27), E(27), "That's exactly why there is no inverse matrix."],
  [A(28), E(28), 'So the absolute value of the determinant describes how areas change.'],
  [A(29), E(29), 'The sign tells you something about the orientation.'],
  [A(30), E(30), 'And in three-dimensional space, the same thing works with volume.'],
];
