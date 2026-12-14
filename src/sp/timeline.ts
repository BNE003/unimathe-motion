// Timeline des St.-Petersburg-Videos.
// Aufnahme sp-take1.mp3 (89,2 s, Chris, eleven_v4, 716,5 Credits), Sprechtext des Nutzers wörtlich.
// Abschnitte aus tools/pauses.mjs (Mindestpause 0,25 s), Wortmarken aus den kürzeren Pausen (0,07 s) bzw. geschätzt.
// Schnitt an den leisesten Pausenstellen; lange natürliche Pausen werden auf MAXP gekürzt, Stille nur per GAP eingefügt.
export const VOICE = 'voice/sp-take1.mp3';
export const MUSIC = 'music-sp.wav';

const S: [number, number][] = [
  [0, 3.58], // 0 Ich biete dir ein Spiel mit (1.6) unendlich hohem durchschnittlichem Gewinn an.
  [4.14, 6.82], // 1 Würdest du eine (4.75) Million Euro bezahlen, um mitzuspielen?
  [7.3, 8.62], // 2 Oder nicht einmal (8.0) zwanzig?
  [9.38, 10.8], // 3 Wir werfen eine faire Münze.
  [11.34, 13.56], // 4 Fällt sofort Kopf, (12.42) bekommst du (12.95) zwei Euro.
  [14.1, 14.68], // 5 Fällt Zahl,
  [15.0, 17.36], // 6 werfen wir weiter und (16.2) verdoppeln den möglichen Gewinn.
  [17.96, 19.02], // 7 Kopf beim zweiten Wurf:
  [19.44, 19.98], // 8 vier Euro.
  [20.46, 21.0], // 9 Beim dritten:
  [21.28, 21.84], // 10 acht Euro.
  [22.12, 24.24], // 11 Beim zehnten (22.9) bereits (23.5) über tausend.
  [24.8, 26.4], // 12 Das Spiel endet (25.64) beim ersten Kopf.
  [27.34, 29.2], // 13 Was wäre ein fairer Eintrittspreis?
  [29.78, 31.68], // 14 Dafür berechnen wir den (30.7) Erwartungswert:
  [32.0, 33.52], // 15 Gewinn (32.54) mal Wahrscheinlichkeit.
  [34.16, 37.02], // 16 Fünfzig Prozent auf (35.2) zwei Euro ergeben (36.4) einen Euro.
  [37.58, 39.36], // 17 Fünfundzwanzig Prozent auf (38.6) vier Euro?
  [39.78, 40.66], // 18 Wieder einen Euro.
  [41.16, 44.3], // 19 Jeder mögliche Gewinn (42.78) trägt exakt (43.4) einen Euro bei.
  [44.74, 47.22], // 20 Und weil (45.5) es unendlich viele mögliche Gewinne gibt,
  [47.5, 49.38], // 21 ist der Erwartungswert (48.74) unendlich.
  [50.1, 54.24], // 22 Nach dieser Rechnung wäre (51.68) selbst eine Million Euro kein zu hoher Eintrittspreis.
  [54.92, 56.88], // 23 Aber würdest du wirklich bezahlen?
  [57.44, 60.52], // 24 In der Hälfte aller Fälle bekommst du gerade einmal (59.8) zwei Euro.
  [61.02, 65.66], // 25 Und mit (61.18) siebenundachtzig (62.78) Komma fünf Prozent Wahrscheinlichkeit gewinnst du (65.06) höchstens acht Euro.
  [66.48, 68.64], // 26 Das ist das (67.38) Sankt-Petersburg-Paradoxon.
  [69.14, 74.96], // 27 Schon siebzehnhundertachtunddreißig erkannte Daniel Bernoulli, (72.28) dass Geld für uns keinen (73.6) linearen Nutzen besitzt.
  [75.52, 79.76], // 28 Tausend Euro bedeuten einem (76.9) Millionär weniger als (78.2) jemandem, der nichts besitzt.
  [80.48, 83.42], // 29 Vielleicht zeigt uns dieses Paradoxon also vor allem eines:
  [83.86, 86.24], // 30 Was mathematisch (84.8) unendlich wertvoll erscheint,
  [86.6, 89.2], // 31 kann für uns erstaunlich wenig wert sein.
];

// Stille nach einem Abschnitt im Video; ohne Eintrag wird die Pause der Aufnahme höchstens MAXP lang
const MAXP = 0.48;
const GAP: Record<number, number> = {
  2: 0.9, // Entscheidung steht
  3: 0.6, // Münzwurf
  12: 0.9, // ganzer Baum
  18: 0.55,
  21: 1.7, // E(X) = ∞, Höhepunkt, dann harter Schnitt
  22: 0.6,
  25: 1.1, // 87,5 % gegen ∞
  26: 0.6,
  28: 0.7,
  29: 0.5,
};

// Schnittpunkte: leiseste Stelle jeder Pause der Aufnahme
const CUT = [3.99, 7.125, 9.305, 11.12, 13.82, 14.95, 17.555, 19.245, 20.23, 21.205, 21.91, 24.715, 27.295, 29.735, 31.835, 33.715, 37.37, 39.68, 40.855, 44.445, 47.275, 49.82, 54.825, 57.08, 60.74, 66.38, 68.955, 75.42, 80.38, 83.765, 86.28];
if (CUT.length !== S.length - 1) throw new Error('CUT passt nicht zu S');
const VOICE_END = 89.2;

type Clip = {from: number; to: number; at: number; i: number; a0: number; a1: number};
export const CLIPS: Clip[] = (() => {
  const out: Clip[] = [];
  let cur = 0;
  S.forEach(([from, to], i) => {
    let a0 = 0;
    let at = 0;
    if (i > 0) {
      const prev = out[i - 1];
      const natural = from - S[i - 1][1];
      const gap = GAP[i - 1] ?? Math.min(natural, MAXP);
      at = cur + gap;
      if (gap >= natural) {
        a0 = CUT[i - 1];
      } else {
        // Pause kürzen: Schnitt anteilig um die leiseste Stelle
        const f = (CUT[i - 1] - S[i - 1][1]) / natural;
        prev.a1 = S[i - 1][1] + gap * f;
        a0 = from - gap * (1 - f);
      }
    }
    out.push({from, to, at, i, a0, a1: i === S.length - 1 ? VOICE_END : CUT[i]});
    cur = at + (to - from);
  });
  return out;
})();
S.forEach(([a, b], i) => {
  if (i > 0 && !(CUT[i - 1] > S[i - 1][1] && CUT[i - 1] < a)) throw new Error(`Schnitt ${i - 1} liegt nicht in der Pause`);
  if (b <= a) throw new Error(`Abschnitt ${i}`);
});

// Tonstücke: Clips, die in Video und Datei nahtlos aneinander liegen, laufen als ein Stück
export const VOICE_PIECES: {start: number; a0: number; a1: number}[] = (() => {
  const out: {start: number; a0: number; a1: number}[] = [];
  CLIPS.forEach((c) => {
    const start = c.at - (c.from - c.a0);
    const last = out[out.length - 1];
    if (last && Math.abs(last.start + (last.a1 - last.a0) - start) < 1e-6 && Math.abs(last.a1 - c.a0) < 1e-6) last.a1 = c.a1;
    else out.push({start, a0: c.a0, a1: c.a1});
  });
  // Stücke dürfen sich nicht überlappen
  out.forEach((p, k) => {
    if (k > 0) {
      const q = out[k - 1];
      if (q.start + (q.a1 - q.a0) > p.start + 1e-6) throw new Error(`Tonstück ${k} überlappt`);
    }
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
export const HOLD = 2.6; // Schlussfrage steht
export const TOTAL = Math.round((LAST.at + (LAST.to - LAST.from) + HOLD) * 10) / 10;

export const T = {
  // Hook
  unendlich: V(1.6),
  million: V(4.75),
  frage1: A(1),
  zwanzig: V(8.0),
  // Regeln
  werfen: A(3),
  kopf1: A(4),
  zwei: V(12.95),
  zahl: A(5),
  weiter: A(6),
  verdoppeln: V(16.2),
  kopf2: A(7),
  vier: A(8),
  dritten: A(9),
  acht: A(10),
  zehnten: A(11),
  bereits: V(22.9),
  tausend: V(23.5),
  endet: A(12),
  ersten: V(25.64),
  // Erwartungswert
  fair: A(13),
  ew: V(30.7),
  gewinnMal: A(15),
  wahrsch: V(32.54),
  fuenfzig: A(16),
  zweiEuro: V(35.2),
  einen1: V(36.4),
  fuenfund: A(17),
  vierEuro: V(38.6),
  wieder: A(18),
  jeder: A(19),
  exakt: V(42.78),
  einen3: V(43.4),
  undWeil: A(20),
  unendlichViele: V(45.5),
  istDer: A(21),
  inf: V(48.74),
  // Widerspruch
  cut: A(22) - 0.04,
  nach: A(22),
  millionEintritt: V(51.68),
  aber: A(23),
  haelfte: A(24),
  zweiEuro2: V(59.8),
  und875: A(25),
  sieben: V(61.18),
  komma: V(62.78),
  hoechstens: V(65.06),
  // Auflösung
  paradox: A(26),
  sankt: V(67.38),
  bernoulli: A(27),
  dass: V(72.28),
  linear: V(73.6),
  tausendEuro: A(28),
  millionaer: V(76.9),
  nichts: V(78.2),
  vielleicht: A(29),
  was: A(30),
  unendlich2: V(84.8),
  kann: A(31),
  ende: E(31),
};

export const SUBTITLES: [number, number, string][] = [
  [A(0), E(0), 'Ich biete dir ein Spiel mit unendlich hohem durchschnittlichem Gewinn an.'],
  [A(1), E(2), 'Würdest du eine Million Euro bezahlen, um mitzuspielen? Oder nicht einmal zwanzig?'],
  [A(3), E(3), 'Wir werfen eine faire Münze.'],
  [A(4), E(4), 'Fällt sofort Kopf, bekommst du zwei Euro.'],
  [A(5), E(6), 'Fällt Zahl, werfen wir weiter und verdoppeln den möglichen Gewinn.'],
  [A(7), E(10), 'Kopf beim zweiten Wurf: vier Euro. Beim dritten: acht Euro.'],
  [A(11), E(11), 'Beim zehnten bereits über tausend.'],
  [A(12), E(12), 'Das Spiel endet beim ersten Kopf.'],
  [A(13), E(13), 'Was wäre ein fairer Eintrittspreis?'],
  [A(14), E(15), 'Dafür berechnen wir den Erwartungswert: Gewinn mal Wahrscheinlichkeit.'],
  [A(16), E(16), 'Fünfzig Prozent auf zwei Euro ergeben einen Euro.'],
  [A(17), E(18), 'Fünfundzwanzig Prozent auf vier Euro? Wieder einen Euro.'],
  [A(19), E(19), 'Jeder mögliche Gewinn trägt exakt einen Euro bei.'],
  [A(20), E(21), 'Und weil es unendlich viele mögliche Gewinne gibt, ist der Erwartungswert unendlich.'],
  [A(22), E(22), 'Nach dieser Rechnung wäre selbst eine Million Euro kein zu hoher Eintrittspreis.'],
  [A(23), E(23), 'Aber würdest du wirklich bezahlen?'],
  [A(24), E(24), 'In der Hälfte aller Fälle bekommst du gerade einmal zwei Euro.'],
  [A(25), E(25), 'Und mit 87,5 Prozent Wahrscheinlichkeit gewinnst du höchstens acht Euro.'],
  [A(26), E(26), 'Das ist das St.-Petersburg-Paradoxon.'],
  [A(27), E(27), 'Schon 1738 erkannte Daniel Bernoulli, dass Geld für uns keinen linearen Nutzen besitzt.'],
  [A(28), E(28), 'Tausend Euro bedeuten einem Millionär weniger als jemandem, der nichts besitzt.'],
  [A(29), E(29), 'Vielleicht zeigt uns dieses Paradoxon also vor allem eines:'],
  [A(30), E(31), 'Was mathematisch unendlich wertvoll erscheint, kann für uns erstaunlich wenig wert sein.'],
];
