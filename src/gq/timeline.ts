// Timeline des Klausurvideos „Gruppentheorie: Symmetrien eines Quadrats“.
// Aufnahme gq-take1.mp3 (129,52 s, Chris, eleven_v4, 2.038 Credits). Abschnitte aus tools/pauses.mjs (Mindestpause 0,25 s).
// 20/21 an einer echten 0,05-s-Pause geteilt; 31/32 und 38/39 sind nur Zeitmarken und laufen ohne Lücke durch.

export const VOICE = 'voice/gq-take1.mp3';
// eigene Musik im üblichen Klausur-Schema, an diese Timeline gekoppelt (tools/music-gq.mjs)
export const MUSIC = 'music-gq.wav';

const S: [number, number][] = [
  [0, 0.82], // 0 Mathe eins –
  [1.16, 2.1], // 1 Klausuraufgabe.
  [2.92, 6.04], // 2 Heute schauen wir uns eine typische Aufgabe zur Gruppentheorie an.
  [6.7, 9.78], // 3 Die Ecken eines Quadrats sind gegen den Uhrzeigersinn nummeriert.
  [10.34, 13.02], // 4 Bilden seine Drehungen eine Untergruppe von S vier?
  [13.48, 15.06], // 5 Und mit zwei Spiegelungen dazu?
  [15.94, 17.82], // 6 Drehen wir das Quadrat um neunzig Grad.
  [18.34, 20.46], // 7 Ecke eins landet, wo vorher zwei war.
  [20.88, 22.12], // 8 Zwei landet bei drei,
  [22.4, 23.2], // 9 drei bei vier,
  [23.48, 24.56], // 10 und vier bei eins.
  [25.22, 27.5], // 11 So eine Vertauschung heißt Permutation.
  [28.12, 34.14], // 12 S vier enthält alle vierundzwanzig (29.44) Permutationen von vier Elementen, also auch jede Drehung (32.34) des Quadrats.
  [34.76, 37.02], // 13 Verknüpft wird durch Hintereinanderausführen.
  [37.64, 39.04], // 14 Sigma nach Tau heißt:
  [39.34, 40.78], // 15 erst Tau, dann Sigma (40.2).
  [41.64, 44.2], // 16 Für eine Untergruppe prüfen wir vier Eigenschaften.
  [44.76, 45.26], // 17 Teil A:
  [45.8, 50.18], // 18 die Drehungen um null (≈46.7), neunzig (47.26), hundertachtzig (48.02) und zweihundertsiebzig (≈49.1) Grad.
  [50.86, 51.76], // 19 Abgeschlossenheit:
  [52.36, 53.45], // 20 Erst neunzig Grad,
  [53.5, 54.52], // 21 dann hundertachtzig.
  [54.9, 57.82], // 22 Zusammen zweihundertsiebzig, wieder (56.56) eine unserer Drehungen.
  [58.44, 60.34], // 23 Allgemein addieren sich die Winkel,
  [60.64, 62.0], // 24 volle Umdrehungen fallen weg.
  [62.4, 64.56], // 25 Es bleibt immer ein Vielfaches von neunzig.
  [65.3, 68.46], // 26 Assoziativ ist die Hintereinanderausführung schon in S vier.
  [68.8, 70.16], // 27 Das erbt jede Teilmenge.
  [70.76, 72.78], // 28 Neutral ist die Drehung um null Grad.
  [73.06, 74.16], // 29 Keine Ecke bewegt sich.
  [74.84, 75.4], // 30 Inverse:
  [75.88, 76.65], // 31 Neunzig Grad
  [76.66, 78.6], // 32 macht man mit zweihundertsiebzig (76.9) rückgängig.
  [79.02, 81.02], // 33 Hundertachtzig ist zu sich selbst invers.
  [81.68, 82.38], // 34 Alles erfüllt:
  [82.82, 85.26], // 35 Die Drehungen bilden eine Untergruppe von S vier.
  [86.2, 86.74], // 36 Teil B:
  [87.36, 90.98], // 37 Dazu kommen die Spiegelungen an der senkrechten und der waagerechten Achse.
  [91.56, 92.85], // 38 Wir drehen um neunzig Grad
  [92.86, 94.98], // 39 und spiegeln dann an der senkrechten Achse.
  [95.52, 97.54], // 40 Eins und drei sind an ihrem Platz geblieben,
  [97.84, 99.42], // 41 zwei und vier haben getauscht.
  [100.02, 103.02], // 42 Das ist die Spiegelung an der Diagonalen durch eins und drei (102.24),
  [103.3, 105.6], // 43 und die gehört nicht zu unseren sechs Abbildungen.
  [106.1, 107.62], // 44 Die Abgeschlossenheit ist verletzt,
  [107.96, 109.28], // 45 also keine Untergruppe.
  [110.16, 114.06], // 46 Da alle vier Eigenschaften nötig sind, reicht dieses eine Gegenbeispiel.
  [114.52, 117.32], // 47 Mit den beiden Spiegelungen an den Diagonalen sind es acht:
  [117.72, 119.52], // 48 vier Drehungen, vier Spiegelungen (118.68).
  [120.06, 122.16], // 49 Jetzt bleibt jede Komposition in der Menge:
  [122.54, 124.02], // 50 die Diedergruppe D vier,
  [124.4, 125.92], // 51 alle Symmetrien des Quadrats.
  [126.62, 127.22], // 52 Mehr davon?
  [127.64, 129.52], // 53 Such im App Store nach UniMathe.
];

// Stille nach einem Abschnitt im Video; ohne Eintrag bleibt die Pause der Aufnahme
const GAP: Record<number, number> = {
  2: 0.7, // Karte gleitet hoch
  5: 1.0,
  6: 0.55, // Drehung fertig
  10: 0.9, // Zweizeilenform komplett
  12: 0.8,
  15: 1.0, // Pfeil von rechts nach links
  16: 0.9, // Chips teilen sich
  18: 0.8,
  20: 0.75, // erste Drehung fertig
  21: 0.9, // zweite Drehung fertig
  22: 0.9,
  25: 1.2, // Zeiger auf der Skala
  27: 0.9,
  29: 0.8,
  32: 1.0, // zurück in der Ausgangslage
  33: 0.9,
  35: 1.4, // Untergruppe ✓
  37: 1.0, // sechs Kacheln
  39: 1.6, // Klappen fertig
  41: 0.9,
  42: 1.8, // Geisterquadrat klappt um die Diagonale
  43: 1.0,
  46: 1.2,
  48: 1.3, // acht Kacheln
  51: 1.2,
  52: 0.42,
};

// Schnittpunkte: leiseste Stelle jeder Pause der Aufnahme (gemessen, RMS < 0,004).
// Jeder Clip spielt von Schnitt zu Schnitt, also jedes Sample der Aufnahme genau einmal, mit Atmern.
// Zusätzliche Stille wird nur an diesen Stellen eingefügt.
const CUT = [1.03, 2.82, 6.62, 10.19, 13.215, 15.81, 18.15, 20.72, 22.375, 23.425, 24.67, 28.085, 34.335, 37.19, 39.165, 41.49, 44.585, 45.63, 50.675, 51.92, 53.475, 54.795, 58.08, 60.495, 62.22, 65.22, 68.685, 70.68, 72.92, 74.525, 75.495, 76.655, 78.835, 81.435, 82.485, 86.1, 87.18, 91.285, 92.855, 95.275, 97.745, 99.675, 103.235, 105.87, 107.67, 110.06, 114.31, 117.475, 119.79, 122.31, 124.235, 126.105, 127.375];
const VOICE_END = 129.52;

type Clip = {from: number; to: number; at: number; i: number; a0: number; a1: number};
export const CLIPS: Clip[] = (() => {
  const out: Clip[] = [];
  let cur = 0;
  S.forEach(([from, to], i) => {
    const natural = i === 0 ? 0 : from - S[i - 1][1];
    // nie kürzer als die echte Pause, sonst würde Aufnahme fehlen
    const gap = i === 0 ? 0 : Math.max(natural, GAP[i - 1] ?? natural);
    const at = i === 0 ? 0 : cur + gap;
    out.push({from, to, at, i, a0: i === 0 ? 0 : CUT[i - 1], a1: i === S.length - 1 ? VOICE_END : CUT[i]});
    cur = at + (to - from);
  });
  return out;
})();

// Tonstücke: Clips ohne eingefügte Stille dazwischen laufen als ein Stück (keine Schnitte mitten im Wort)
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

// Sekunde in der Sprachdatei → Sekunde im Video
export const V = (s: number) => {
  let c = CLIPS[0];
  for (const x of CLIPS) if (x.from <= s + 1e-6) c = x;
  return c.at + (s - c.from);
};
export const A = (i: number) => CLIPS[i].at;
export const E = (i: number) => CLIPS[i].at + (CLIPS[i].to - CLIPS[i].from);

const LAST = CLIPS[CLIPS.length - 1];
export const TOTAL = Math.round((LAST.at + (LAST.to - LAST.from) + 0.8) * 10) / 10;

export const T = {
  // Einstieg
  frage: A(3),
  ecken: A(3),
  q1: A(4),
  q2: A(5),
  // Grundlagen
  dreh: A(6),
  e1: A(7),
  e2: A(8),
  e3: A(9),
  e4: A(10),
  perm: A(11),
  s4: A(12),
  s24: V(29.44),
  auch: V(32.34),
  verkn: A(13),
  sigma: A(14),
  erst: A(15),
  dannS: V(40.2),
  ug: A(16),
  // Teil a
  teilA: A(17),
  dlist: A(18),
  w0: V(46.7),
  w90: V(47.26),
  w180: V(48.02),
  w270: V(49.1),
  abg: A(19),
  erst90: A(20),
  dann180: A(21),
  zusammen: A(22),
  wieder: V(56.56),
  allg: A(23),
  volle: A(24),
  bleibt: A(25),
  abgOk: E(25) + 0.3,
  assoz: A(26),
  erbt: A(27),
  assozOk: E(27) + 0.2,
  neutral: A(28),
  keine: A(29),
  neutralOk: E(29) + 0.2,
  inverse: A(30),
  inv90: A(31),
  inv270: V(76.9),
  inv180: A(33),
  invOk: E(33) + 0.2,
  alles: A(34),
  aOk: A(35),
  // Teil b
  teilB: A(36),
  dazu: A(37),
  bRot: A(38),
  bFlip: A(39),
  vergl: A(40),
  getauscht: A(41),
  diag: A(42),
  durch13: V(102.24),
  nicht: A(43),
  verletzt: A(44),
  keineUG: A(45),
  daAlle: A(46),
  // Abschluss
  acht: A(47),
  vierVier: A(48),
  vierSp: V(118.68),
  jetzt: A(49),
  d4: A(50),
  alleSym: A(51),
  cta: A(52),
  such: A(53),
  tippt: V(128.95),
};

// Untertitel: [Start, Ende] in Sekunden der Sprachdatei, Text. Im CTA keine.
const SUB: [number, number, string][] = [
  [0, 6.04, 'Mathe 1 – Klausuraufgabe. Heute schauen wir uns eine typische Aufgabe zur Gruppentheorie an.'],
  [6.7, 9.78, 'Die Ecken eines Quadrats sind gegen den Uhrzeigersinn nummeriert.'],
  [10.34, 15.06, 'Bilden seine Drehungen eine Untergruppe von S₄? Und mit zwei Spiegelungen dazu?'],
  [15.94, 17.82, 'Drehen wir das Quadrat um 90°.'],
  [18.34, 24.56, 'Ecke 1 landet, wo vorher 2 war. 2 landet bei 3, 3 bei 4 und 4 bei 1.'],
  [25.22, 27.5, 'So eine Vertauschung heißt Permutation.'],
  [28.12, 34.14, 'S₄ enthält alle 24 Permutationen von vier Elementen, also auch jede Drehung des Quadrats.'],
  [34.76, 40.78, 'Verknüpft wird durch Hintereinanderausführen. σ nach τ heißt: erst τ, dann σ.'],
  [41.64, 44.2, 'Für eine Untergruppe prüfen wir vier Eigenschaften.'],
  [44.76, 50.18, 'Teil a: die Drehungen um 0°, 90°, 180° und 270°.'],
  [50.86, 54.52, 'Abgeschlossenheit: Erst 90°, dann 180°.'],
  [54.9, 57.82, 'Zusammen 270°, wieder eine unserer Drehungen.'],
  [58.44, 64.56, 'Allgemein addieren sich die Winkel, volle Umdrehungen fallen weg. Es bleibt immer ein Vielfaches von 90°.'],
  [65.3, 70.16, 'Assoziativ ist die Hintereinanderausführung schon in S₄. Das erbt jede Teilmenge.'],
  [70.76, 74.16, 'Neutral ist die Drehung um 0°. Keine Ecke bewegt sich.'],
  [74.84, 81.02, 'Inverse: 90° macht man mit 270° rückgängig. 180° ist zu sich selbst invers.'],
  [81.68, 85.26, 'Alles erfüllt: Die Drehungen bilden eine Untergruppe von S₄.'],
  [86.2, 90.98, 'Teil b: Dazu kommen die Spiegelungen an der senkrechten und der waagerechten Achse.'],
  [91.56, 94.98, 'Wir drehen um 90° und spiegeln dann an der senkrechten Achse.'],
  [95.52, 99.42, '1 und 3 sind an ihrem Platz geblieben, 2 und 4 haben getauscht.'],
  [100.02, 105.6, 'Das ist die Spiegelung an der Diagonalen durch 1 und 3, und die gehört nicht zu unseren sechs Abbildungen.'],
  [106.1, 109.28, 'Die Abgeschlossenheit ist verletzt, also keine Untergruppe.'],
  [110.16, 114.06, 'Da alle vier Eigenschaften nötig sind, reicht dieses eine Gegenbeispiel.'],
  [114.52, 119.52, 'Mit den beiden Spiegelungen an den Diagonalen sind es acht: vier Drehungen, vier Spiegelungen.'],
  [120.06, 125.92, 'Jetzt bleibt jede Komposition in der Menge: die Diedergruppe D₄, alle Symmetrien des Quadrats.'],
];
export const SUBTITLES: [number, number, string][] = SUB.map(([a, b, s]) => [V(a), V(b), s]);
