// Zeitplan zu „Stammfunktion von e^{2x} cos x (partielle Integration)“, englische Fassung.
// Aufnahme pi-en-take1.mp3 (Adam Spencer, xKhbyU7E3bC6T89Kn26c, eleven_v4), Atmen abgesenkt in pi-en.wav. Text: voice.txt
// Abschnitte an gemessenen Pausen, Wortmarken aus den Zeitstempeln der Aufnahme.
// Zusätzliche Stille (GAP) nur in stillen Pausen ab MIN_PAUSE.

export const VOICE = 'voice/pi-en.wav';
export const MUSIC = 'music-pi.wav';

const S: [number, number, string][] = [
  [0.00, 2.51, 'Calculus exam problem, worth eight points.'], // 0
  [3.03, 6.88, 'With this integral, halfway through the calculation, you\'ll think you made a mistake.'], // 1
  [7.33, 9.52, 'But you\'re actually on exactly the right track.'], // 2
  [9.97, 14.08, 'We\'re looking for an antiderivative of E to the two X times cosine X.'], // 3
  [14.52, 16.10, 'Under the integral, there\'s a product,'], // 4
  [16.41, 19.04, 'and that\'s exactly what integration by parts is for.'], // 5
  [19.47, 20.32, 'Here\'s the formula.'], // 6
  [20.60, 24.09, 'The integral of U times V prime equals U times V,'], // 7
  [24.40, 26.80, 'minus the integral of U prime times V.'], // 8
  [27.25, 30.32, 'E to the two X stays almost the same when you differentiate it.'], // 9
  [30.65, 35.44, 'So we choose U equals E to the two X, and V prime equals cosine X.'], // 10
  [35.88, 40.09, 'Then U prime is two E to the two X, and V is sine X.'], // 11
  [40.51, 41.36, 'Let\'s plug that in.'], // 12
  [41.73, 47.68, 'E to the two X times sine X, minus two times the integral of E to the two X times sine X.'], // 13
  [48.12, 50.04, 'And this is where many people get stuck.'], // 14
  [50.48, 52.10, 'The new integral isn\'t any simpler.'], // 15
  [52.49, 53.68, 'Did you do something wrong?'], // 16
  [54.03, 54.33, 'No.'], // 17
  [54.73, 57.00, 'We just integrate by parts one more time.'], // 18
  [57.39, 59.96, 'Once again, U is E to the two X.'], // 19
  [60.33, 64.19, 'V prime is now sine X, so V is negative cosine X.'], // 20
  [64.59, 67.88, 'That gives us negative E to the two X times cosine X.'], // 21
  [68.27, 69.76, 'Minus times minus is plus,'], // 22
  [70.03, 74.36, 'so plus two times the integral of E to the two X times cosine X.'], // 23
  [74.75, 75.39, 'Wait a second.'], // 24
  [75.79, 77.31, 'Take a close look at this integral.'], // 25
  [77.70, 79.78, 'That\'s exactly the integral we started with!'], // 26
  [80.18, 81.65, 'We\'ll call both of them I.'], // 27
  [81.91, 86.68, 'We plug everything into the first line, and distribute the minus two over the parentheses.'], // 28
  [87.03, 88.85, 'Now we have I on both sides.'], // 29
  [89.19, 91.24, 'That\'s not a dead end, it\'s an equation.'], // 30
  [91.53, 94.82, 'Adding four I to both sides gives us five I on the left.'], // 31
  [95.21, 96.16, 'We divide by five,'], // 32
  [96.53, 99.47, 'factor out E to the two X, and add the constant C.'], // 33
  [99.89, 100.47, 'The result.'], // 34
  [100.82, 103.42, 'F of X equals E to the two X over five,'], // 35
  [103.66, 107.16, 'times the quantity two cosine X plus sine X, plus C.'], // 36
  [107.55, 109.40, 'To check, we differentiate F.'], // 37
  [109.80, 115.06, 'The sine terms cancel out, and what\'s left is exactly E to the two X times cosine X.'], // 38
  [115.43, 121.98, 'If you want to practice problems like this, UniMath has full practice exams, practice problems, and animated explainer videos.'], // 39
];
// Wortanfänge je Abschnitt in Sekunden der Sprachdatei (Zeitstempel der Aufnahme)
const WORDS: [string, number][][] = [
  [['Calculus', 0.00], ['exam', 0.56], ['problem', 1.08], ['worth', 1.64], ['eight', 1.84], ['points', 2.08]],
  [['With', 3.04], ['this', 3.20], ['integral', 3.44], ['halfway', 4.20], ['through', 4.56], ['the', 4.68], ['calculation', 4.84], ['you\'ll', 5.64], ['think', 5.92], ['you', 6.08], ['made', 6.20], ['a', 6.32], ['mistake', 6.53]],
  [['But', 7.32], ['you\'re', 7.44], ['actually', 7.68], ['on', 8.16], ['exactly', 8.40], ['the', 8.88], ['right', 8.96], ['track', 9.28]],
  [['We\'re', 9.96], ['looking', 10.24], ['for', 10.44], ['an', 10.56], ['antiderivative', 10.72], ['of', 11.72], ['E', 11.92], ['to', 12.08], ['the', 12.24], ['two', 12.40], ['X', 12.64], ['times', 13.04], ['cosine', 13.28], ['X', 13.76]],
  [['Under', 14.56], ['the', 14.80], ['integral', 14.88], ['there\'s', 15.40], ['a', 15.56], ['product', 15.68]],
  [['and', 16.48], ['that\'s', 16.60], ['exactly', 16.88], ['what', 17.36], ['integration', 17.72], ['by', 18.04], ['parts', 18.24], ['is', 18.56], ['for', 18.80]],
  [['Here\'s', 19.52], ['the', 19.68], ['formula', 19.96]],
  [['The', 20.80], ['integral', 21.08], ['of', 21.36], ['U', 21.60], ['times', 21.84], ['V', 22.16], ['prime', 22.40], ['equals', 22.88], ['U', 23.28], ['times', 23.60], ['V', 23.84]],
  [['minus', 24.48], ['the', 24.96], ['integral', 25.24], ['of', 25.52], ['U', 25.68], ['prime', 26.00], ['times', 26.24], ['V', 26.48]],
  [['E', 27.28], ['to', 27.44], ['the', 27.60], ['two', 27.76], ['X', 27.92], ['stays', 28.20], ['almost', 28.56], ['the', 28.96], ['same', 29.12], ['when', 29.40], ['you', 29.48], ['differentiate', 29.60], ['it', 30.24]],
  [['So', 30.80], ['we', 30.96], ['choose', 31.20], ['U', 31.60], ['equals', 32.00], ['E', 32.32], ['to', 32.48], ['the', 32.60], ['two', 32.72], ['X', 32.96], ['and', 33.52], ['V', 33.68], ['prime', 34.04], ['equals', 34.32], ['cosine', 34.64], ['X', 35.12]],
  [['Then', 35.92], ['U', 36.48], ['prime', 36.80], ['is', 37.04], ['two', 37.36], ['E', 37.68], ['to', 37.88], ['the', 38.00], ['two', 38.16], ['X', 38.40], ['and', 38.88], ['V', 39.12], ['is', 39.44], ['sine', 39.56], ['X', 39.84]],
  [['Let\'s', 40.52], ['plug', 40.72], ['that', 40.88], ['in', 41.12]],
  [['E', 41.80], ['to', 41.92], ['the', 42.08], ['two', 42.24], ['X', 42.48], ['times', 42.72], ['sine', 43.00], ['X', 43.44], ['minus', 44.00], ['two', 44.24], ['times', 44.72], ['the', 45.04], ['integral', 45.20], ['of', 45.68], ['E', 45.92], ['to', 46.08], ['the', 46.20], ['two', 46.32], ['X', 46.64], ['times', 46.92], ['sine', 47.12], ['X', 47.44]],
  [['And', 48.16], ['this', 48.40], ['is', 48.64], ['where', 48.84], ['many', 49.08], ['people', 49.28], ['get', 49.60], ['stuck', 49.76]],
  [['The', 50.48], ['new', 50.64], ['integral', 51.00], ['isn\'t', 51.28], ['any', 51.56], ['simpler', 51.72]],
  [['Did', 52.53], ['you', 52.64], ['do', 52.76], ['something', 52.88], ['wrong', 53.20]],
  [['No', 54.20]],
  [['We', 54.80], ['just', 54.96], ['integrate', 55.28], ['by', 55.68], ['parts', 56.00], ['one', 56.32], ['more', 56.48], ['time', 57.00]],
  [['Once', 57.44], ['again', 57.60], ['U', 58.40], ['is', 58.72], ['E', 58.96], ['to', 59.08], ['the', 59.20], ['two', 59.36], ['X', 59.68]],
  [['V', 60.40], ['prime', 60.64], ['is', 61.04], ['now', 61.24], ['sine', 61.44], ['X', 61.84], ['so', 62.32], ['V', 62.56], ['is', 62.80], ['negative', 63.24], ['cosine', 63.56], ['X', 64.00]],
  [['That', 64.64], ['gives', 64.80], ['us', 65.04], ['negative', 65.44], ['E', 65.92], ['to', 66.08], ['the', 66.24], ['two', 66.40], ['X', 66.64], ['times', 66.92], ['cosine', 67.12], ['X', 67.68]],
  [['Minus', 68.32], ['times', 68.64], ['minus', 69.04], ['is', 69.28], ['plus', 69.68]],
  [['so', 70.08], ['plus', 70.52], ['two', 71.00], ['times', 71.40], ['the', 71.60], ['integral', 71.92], ['of', 72.24], ['E', 72.40], ['to', 72.56], ['the', 72.72], ['two', 72.88], ['X', 73.12], ['times', 73.28], ['cosine', 73.64], ['X', 74.08]],
  [['Wait', 74.80], ['a', 74.96], ['second', 75.40]],
  [['Take', 75.84], ['a', 76.00], ['close', 76.16], ['look', 76.48], ['at', 76.60], ['this', 76.72], ['integral', 77.28]],
  [['That\'s', 77.76], ['exactly', 77.92], ['the', 78.52], ['integral', 78.64], ['we', 78.96], ['started', 79.12], ['with', 79.52]],
  [['We\'ll', 80.21], ['call', 80.44], ['both', 80.68], ['of', 80.84], ['them', 80.96], ['I', 81.44]],
  [['We', 82.11], ['plug', 82.28], ['everything', 82.48], ['into', 83.00], ['the', 83.20], ['first', 83.40], ['line', 83.60], ['and', 84.16], ['distribute', 84.40], ['the', 84.80], ['minus', 84.96], ['two', 85.36], ['over', 85.68], ['the', 85.84], ['parentheses', 86.04]],
  [['Now', 87.12], ['we', 87.36], ['have', 87.56], ['I', 87.84], ['on', 88.00], ['both', 88.24], ['sides', 88.40]],
  [['That\'s', 89.31], ['not', 89.52], ['a', 89.68], ['dead', 89.76], ['end', 90.00], ['it\'s', 90.45], ['an', 90.56], ['equation', 90.64]],
  [['Adding', 91.68], ['four', 92.08], ['I', 92.40], ['to', 92.56], ['both', 92.76], ['sides', 92.96], ['gives', 93.36], ['us', 93.64], ['five', 93.84], ['I', 94.24], ['on', 94.32], ['the', 94.44], ['left', 94.56]],
  [['We', 95.25], ['divide', 95.36], ['by', 95.76], ['five', 95.92]],
  [['factor', 96.64], ['out', 96.96], ['E', 97.20], ['to', 97.36], ['the', 97.44], ['two', 97.60], ['X', 97.92], ['and', 98.24], ['add', 98.48], ['the', 98.64], ['constant', 98.96], ['C', 99.28]],
  [['The', 99.92], ['result', 100.40]],
  [['F', 100.96], ['of', 101.04], ['X', 101.36], ['equals', 101.52], ['E', 102.00], ['to', 102.12], ['the', 102.24], ['two', 102.40], ['X', 102.64], ['over', 102.88], ['five', 103.40]],
  [['times', 103.84], ['the', 103.96], ['quantity', 104.28], ['two', 104.68], ['cosine', 104.96], ['X', 105.44], ['plus', 105.72], ['sine', 105.88], ['X', 106.32], ['plus', 106.56], ['C', 106.88]],
  [['To', 107.60], ['check', 107.76], ['we', 108.35], ['differentiate', 108.64], ['F', 109.20]],
  [['The', 109.84], ['sine', 110.00], ['terms', 110.36], ['cancel', 110.56], ['out', 110.96], ['and', 111.41], ['what\'s', 111.52], ['left', 111.92], ['is', 112.16], ['exactly', 112.40], ['E', 113.12], ['to', 113.24], ['the', 113.36], ['two', 113.52], ['X', 113.76], ['times', 114.08], ['cosine', 114.36], ['X', 114.80]],
  [['If', 115.49], ['you', 115.60], ['want', 115.68], ['to', 115.80], ['practice', 115.92], ['problems', 116.44], ['like', 116.72], ['this', 116.88], ['UniMath', 117.36], ['has', 117.84], ['full', 118.16], ['practice', 118.52], ['exams', 118.84], ['practice', 119.36], ['problems', 119.76], ['and', 120.32], ['animated', 120.64], ['explainer', 121.12], ['videos', 121.76]],
];

// Stille nach einem Abschnitt im Video; ohne Eintrag bleibt die Pause der Aufnahme
const GAP: Record<number, number> = {
  2: 0.6, // Hook steht
  5: 0.7, // partielle Integration
  8: 0.9, // Formel steht
  10: 0.7,
  11: 0.8, // Tabelle steht
  13: 1.1, // erste Zeile steht
  17: 0.6,
  20: 0.8,
  22: 0.6,
  23: 1.0, // letztes Integral steht
  24: 1.1, // „Moment.“ – Stille
  26: 0.9, // Bogen zwischen den Integralen
  27: 0.8,
  28: 1.0, // ausmultipliziert
  29: 0.6,
  31: 0.9, // 5I
  33: 0.9,
  34: 0.6,
  36: 1.4, // Ergebnis im Rahmen
  37: 0.9,
  38: 1.3, // Probe fertig
};

// Schnittpunkte: Mitte der stillen Stelle jeder Pause (gemessen)
const CUT = [2.77, 7.105, 9.745, 14.3, 16.255, 19.255, 20.46, 24.245, 27.025, 30.485, 35.66, 40.3, 41.545, 47.9, 50.26, 52.295, 53.855, 54.53, 57.195, 60.145, 64.39, 68.075, 69.895, 74.555, 75.59, 77.505, 79.98, 81.78, 86.855, 89.02, 91.385, 95.015, 96.345, 99.68, 100.645, 103.54, 107.355, 109.6, 115.245];
const VOICE_END = 122.2400;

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
export const TOTAL = Math.round((LAST.at + (LAST.to - LAST.from) + 2.2) * 10) / 10;

export const T = {
  // Hook
  frage: 1.9, // Karte gleitet hoch
  integ: W(1, 'integral'),
  mitten: W(1, 'halfway'),
  falsch: W(1, 'mistake'),
  weg: W(2, 'right'),
  // Aufgabe
  gesucht: A(3),
  e2x: W(3, 'E'),
  cos: W(3, 'cosine'),
  produkt: W(4, 'product'),
  partiell: W(5, 'integration'),
  // Formel
  formel: A(6),
  fL: A(7),
  fUV: W(7, 'U', 1),
  fR: A(8),
  fast: A(9),
  ableit: W(9, 'differentiate'),
  waehlen: A(10),
  uIs: W(10, 'U'),
  vIs: W(10, 'V'),
  uS: A(11),
  u2: W(11, 'two'),
  vSin: W(11, 'sine'),
  // 1. Runde
  eing: A(12),
  uv: A(13),
  minus1: W(13, 'minus'),
  int2: W(13, 'integral'),
  stutzen: A(14),
  einfacher: W(15, 'any'),
  falsch2: A(16),
  nein: A(17),
  // 2. Runde
  runde2: A(18),
  uAgain: W(19, 'U'),
  vSin2: W(20, 'sine'),
  vIsV: W(20, 'V', 1),
  vCos: W(20, 'negative'),
  ergibt: A(21),
  r2uv: W(21, 'negative'),
  mm: A(22),
  plus: W(22, 'plus'),
  alsoPlus: A(23),
  r2int: W(23, 'integral'),
  r2cos: W(23, 'cosine'),
  // Aha
  moment: A(24),
  schau: A(25),
  exakt: A(26),
  angef: W(26, 'integral'),
  nennen: A(27),
  iLabel: W(27, 'I'),
  // auflösen
  einsetzen: A(28),
  minus2: W(28, 'minus'),
  klammer: W(28, 'parentheses'),
  beide: A(29),
  beideI: W(29, 'I'),
  sackgasse: A(30),
  gleichung: W(30, 'equation'),
  plus4: A(31),
  links5: W(31, 'gives'),
  fuenfI: W(31, 'five'),
  teilen: A(32),
  ausk: A(33),
  konst: W(33, 'constant'),
  // Ergebnis
  ergebnis: A(34),
  res: A(35),
  resE: W(35, 'over'),
  res2cos: A(36),
  resSin: W(36, 'sine'),
  resC: W(36, 'C'),
  // Probe
  probe: A(37),
  sinWeg: A(38),
  uebrig: W(38, 'left'),
  ecos: W(38, 'cosine'),
  // CTA
  cta: A(39),
  unimathe: W(39, 'UniMath'),
  probekl: W(39, 'exams'),
  uebung: W(39, 'problems', 1),
  videos: W(39, 'animated'),
};

// Untertitel: [Start, Ende] im Video. Im CTA keine.
export const SUBTITLES: [number, number, string][] = [
  [A(0), E(0), 'Calculus exam problem, worth 8 points.'],
  [A(1), E(1), "With this integral, halfway through the calculation, you'll think you made a mistake."],
  [A(2), E(2), "But you're actually on exactly the right track."],
  [A(3), E(3), "We're looking for an antiderivative of e²ˣ · cos(x)."],
  [A(4), E(5), "Under the integral, there's a product, and that's exactly what integration by parts is for."],
  [A(6), E(8), "Here's the formula: ∫ u·v' dx = u·v − ∫ u'·v dx."],
  [A(9), E(9), 'e²ˣ stays almost the same when you differentiate it.'],
  [A(10), E(10), "So we choose u = e²ˣ, and v' = cos(x)."],
  [A(11), E(11), "Then u' = 2e²ˣ, and v = sin(x)."],
  [A(12), E(13), "Let's plug that in: e²ˣ · sin(x) − 2 · ∫ e²ˣ · sin(x) dx."],
  [A(14), E(15), "And this is where many people get stuck. The new integral isn't any simpler."],
  [A(16), E(17), 'Did you do something wrong? No.'],
  [A(18), E(19), 'We just integrate by parts one more time. Once again, u = e²ˣ.'],
  [A(20), E(20), "v' is now sin(x), so v = −cos(x)."],
  [A(21), E(21), 'That gives us −e²ˣ · cos(x).'],
  [A(22), E(23), 'Minus times minus is plus, so + 2 · ∫ e²ˣ · cos(x) dx.'],
  [A(24), E(25), 'Wait a second. Take a close look at this integral.'],
  [A(26), E(27), "That's exactly the integral we started with! We'll call both of them I."],
  [A(28), E(28), 'We plug everything into the first line, and distribute the −2 over the parentheses.'],
  [A(29), E(30), "Now we have I on both sides. That's not a dead end, it's an equation."],
  [A(31), E(31), 'Adding 4I to both sides gives us 5I on the left.'],
  [A(32), E(33), 'We divide by 5, factor out e²ˣ, and add the constant C.'],
  [A(34), E(36), 'The result: F(x) = e²ˣ/5 · (2cos(x) + sin(x)) + C.'],
  [A(37), E(38), "To check, we differentiate F. The sine terms cancel out, and what's left is exactly e²ˣ · cos(x)."],
];
