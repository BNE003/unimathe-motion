// Timeline des Klausurvideos „Grenzwert √(n² + 6n) − n“.
// Aufnahme gw-take1.mp3 (104,72 s, Chris, eleven_v4, 1.569 Credits). Abschnitte aus tools/pauses.mjs (Mindestpause 0,25 s),
// Wortmarken aus den kürzeren Pausen (0,07 s). Schnitt wie im Gruppe-Quadrat-Video v3 (lückenlos, VOICE_PIECES).

export const VOICE = 'voice/gw-take1.mp3';
export const MUSIC = 'music-gw.wav';

const S: [number, number][] = [
  [0, 0.78], // 0 Mathe eins –
  [1.08, 2.02], // 1 Klausuraufgabe.
  [2.66, 4.52], // 2 Beide Terme gehen gegen unendlich (≈3.6).
  [5.06, 7.56], // 3 Aber was passiert, wenn wir sie voneinander abziehen (≈6.7)?
  [8.26, 10.98], // 4 Überraschenderweise kommt hier genau drei (≈9.6) heraus (10.18).
  [11.6, 14.66], // 5 Unendlich minus unendlich ist ein unbestimmter (≈13.3) Ausdruck.
  [15.02, 17.18], // 6 Es kommt darauf an, wie schnell die Terme wachsen.
  [17.86, 20.34], // 7 N plus fünf, minus N (18.74), geht gegen fünf (≈19.5).
  [21.02, 23.42], // 8 N Quadrat minus N geht gegen unendlich (22.6).
  [23.96, 24.92], // 9 Und unsere Terme?
  [25.5, 28.32], // 10 Bei N gleich zehn ist der Abstand (≈27.0) zwei Komma sechs fünf.
  [28.96, 30.94], // 11 Bei hundert (29.74) zwei Komma neun sechs.
  [31.46, 33.9], // 12 Bei tausend (32.3) zwei Komma neun neun sechs.
  [34.48, 35.5], // 13 Beide laufen davon,
  [35.8, 38.16], // 14 aber ihr Abstand schleicht sich an die Drei (≈37.4) heran.
  [38.82, 43.18], // 15 Um das zu beweisen, erweitern (≈39.9) wir mit dem Konjugierten (≈40.6), also mit Plus statt Minus (41.66).
  [43.78, 46.8], // 16 Oben und unten (44.58), wir multiplizieren also nur mit eins (≈46.3).
  [47.46, 49.5], // 17 Der Grund ist die dritte binomische Formel:
  [50.02, 52.14], // 18 A minus B, mal (50.62) A plus B,
  [52.44, 54.52], // 19 ist A Quadrat minus B Quadrat.
  [54.94, 56.44], // 20 Das Quadrat hebt die Wurzel auf.
  [57.14, 61.8], // 21 Oben steht N Quadrat plus sechs N minus N Quadrat (≈58.0), also nur noch sechs N (60.6).
  [62.4, 65.12], // 22 Unten klammern wir unter der Wurzel N Quadrat aus (≈64.2).
  [65.58, 67.46], // 23 Die Wurzel aus N Quadrat ist N (66.98).
  [68.14, 70.06], // 24 Jetzt steckt im ganzen Nenner (68.7) ein N.
  [70.5, 73.38], // 25 Wir klammern es aus und kürzen (≈71.9) es gegen das N im Zähler.
  [74.04, 77.1], // 26 Für N gegen unendlich geht (75.68) sechs durch N gegen null (≈76.6).
  [77.6, 81.0], // 27 Im Nenner steht dann Wurzel (79.22) aus eins plus eins, also zwei (80.36).
  [81.5, 83.22], // 28 Und sechs durch zwei ist drei (82.72).
  [83.64, 85.62], // 29 Der Grenzwert ist genau drei.
  [86.18, 87.3], // 30 Und das ist kein Zufall:
  [87.82, 92.02], // 31 N plus drei zum Quadrat ist N Quadrat (89.74) plus sechs N plus neun (≈91.3).
  [92.54, 94.34], // 32 Unter der Wurzel fehlt nur die Neun (93.46).
  [95.44, 96.7], // 33 Du schreibst bald Mathe eins?
  [97.12, 102.02], // 34 In UniMathe findest du weitere Klausuraufgaben mit ausführlichen Lösungen (99.34) und Erklärvideos.
  [102.4, 104.72], // 35 Suche einfach nach UniMathe (≈103.5) im App Store.
];

// Stille nach einem Abschnitt im Video; ohne Eintrag bleibt die Pause der Aufnahme
const GAP: Record<number, number> = {
  1: 0.55, // Karte gleitet hoch
  4: 0.9, // „= 3 ?“
  6: 0.6,
  8: 0.9, // zweites Beispiel steht
  9: 0.7, // Zahlengerade erscheint
  10: 0.9,
  11: 0.8,
  12: 0.9,
  14: 1.1, // Punkt an n + 3
  15: 0.8, // Erweiterung steht
  16: 1.0,
  19: 0.9,
  21: 1.1, // 6n
  23: 0.8,
  25: 1.1, // gekürzt
  26: 0.6,
  27: 0.7,
  28: 0.8,
  29: 1.4, // Ergebnis 3
  31: 0.7,
  32: 1.3,
  33: 0.45,
};

// Schnittpunkte: leiseste Stelle jeder Pause der Aufnahme (gemessen, RMS ≤ 0,001)
const CUT = [0.995, 2.61, 4.78, 7.71, 11.075, 14.945, 17.775, 20.77, 23.82, 25.46, 28.94, 31.06, 34.04, 35.71, 38.71, 43.64, 47.45, 49.795, 52.395, 54.83, 57.09, 62.33, 65.36, 68.055, 70.365, 73.895, 77.32, 81.285, 83.415, 85.97, 87.415, 92.26, 95.335, 96.9, 102.325];
const VOICE_END = 104.72;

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
  // Hook
  frage: A(2) - 0.35, // Karte gleitet hoch
  beide: A(2),
  unendl: V(3.6),
  abzieh: V(6.6),
  drei: V(9.55),
  // ∞ − ∞
  uu: A(5),
  unbest: V(13.2),
  schnell: A(6),
  bsp1: A(7),
  bsp1b: V(18.74),
  bsp1c: V(19.45),
  bsp2: A(8),
  bsp2b: V(22.6),
  // Zahlengerade
  unsere: A(9),
  n10: A(10),
  abst10: V(26.95),
  n100: A(11),
  abst100: V(29.74),
  n1000: A(12),
  abst1000: V(32.3),
  davon: A(13),
  schleicht: A(14),
  an3: V(37.35),
  // erweitern
  erw: A(15),
  konj: V(40.55),
  plus: V(41.66),
  oben: A(16),
  unten: V(44.58),
  eins: V(46.25),
  grund: A(17),
  binA: A(18),
  binMal: V(50.62),
  binB: A(19),
  quad: A(20),
  obenSteht: A(21),
  n2: V(58.0),
  nurNoch: V(60.6),
  // ausklammern
  untenK: A(22),
  n2aus: V(64.15),
  wurzelN: A(23),
  istN: V(66.98),
  jetzt: A(24),
  nenner: V(68.7),
  klammern: A(25),
  kuerzen: V(71.85),
  // Grenzwert
  fuerN: A(26),
  geht: V(75.68),
  null: V(76.55),
  imNenner: A(27),
  wurzel1: V(79.22),
  zwei: V(80.36),
  sechsDurch: A(28),
  istDrei: V(82.72),
  result: A(29),
  zufall: A(30),
  nPlus3: V(87.82),
  istN2: V(89.74),
  plus9: V(91.3),
  fehlt: A(32),
  fehltNeun: V(93.46),
  // CTA
  cta: A(33),
  findest: A(34),
  loesungen: V(99.34),
  such: A(35),
  tippt: V(103.45),
};

// Untertitel: [Start, Ende] in Sekunden der Sprachdatei, Text. Im CTA keine.
const SUB: [number, number, string][] = [
  [0, 4.52, 'Mathe 1 – Klausuraufgabe. Beide Terme gehen gegen unendlich.'],
  [5.06, 10.98, 'Aber was passiert, wenn wir sie voneinander abziehen? Überraschenderweise kommt hier genau 3 heraus.'],
  [11.6, 17.18, 'Unendlich minus unendlich ist ein unbestimmter Ausdruck. Es kommt darauf an, wie schnell die Terme wachsen.'],
  [17.86, 23.42, '(n + 5) − n geht gegen 5, n² − n geht gegen unendlich.'],
  [23.96, 28.32, 'Und unsere Terme? Bei n = 10 ist der Abstand 2,65.'],
  [28.96, 33.9, 'Bei 100: 2,96. Bei 1000: 2,996.'],
  [34.48, 38.16, 'Beide laufen davon, aber ihr Abstand schleicht sich an die 3 heran.'],
  [38.82, 43.18, 'Um das zu beweisen, erweitern wir mit dem Konjugierten, also mit Plus statt Minus.'],
  [43.78, 46.8, 'Oben und unten, wir multiplizieren also nur mit 1.'],
  [47.46, 54.52, 'Der Grund ist die dritte binomische Formel: (a − b)(a + b) = a² − b².'],
  [54.94, 61.8, 'Das Quadrat hebt die Wurzel auf. Oben steht n² + 6n − n², also nur noch 6n.'],
  [62.4, 67.46, 'Unten klammern wir unter der Wurzel n² aus. Die Wurzel aus n² ist n.'],
  [68.14, 73.38, 'Jetzt steckt im ganzen Nenner ein n. Wir klammern es aus und kürzen es gegen das n im Zähler.'],
  [74.04, 77.1, 'Für n → ∞ geht 6/n gegen 0.'],
  [77.6, 83.22, 'Im Nenner steht dann √1 + 1, also 2. Und 6 durch 2 ist 3.'],
  [83.64, 87.3, 'Der Grenzwert ist genau 3. Und das ist kein Zufall:'],
  [87.82, 94.34, '(n + 3)² = n² + 6n + 9. Unter der Wurzel fehlt nur die 9.'],
];
export const SUBTITLES: [number, number, string][] = SUB.map(([a, b, s]) => [V(a), V(b), s]);
