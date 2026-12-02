// Timeline „Das Paradoxon der unerwarteten Hinrichtung“ (v2, Sprechtext des Nutzers, ohne CTA).
// Stimme: voice/uh-take2.mp3 (88,08 s, Chris, eleven_v4, 1494 Credits). Abschnitte aus tools/pauses.mjs (Mindestpause 0,25 s),
// Sekunden in der Sprachdatei; Wortpositionen aus der feineren Messung (0,07 s), mit ≈ geschätzt.

export const VOICE = 'voice/uh-take2.mp3';
// Musik aus dem Klausur-Rang-Video (übliches UniMathe-Schema), leise und vor der Tür ausgeblendet
export const MUSIC = 'music-kr.wav';

const S: [number, number][] = [
  [0, 3.86], // 0 Ein Gefangener beweist mit Mathematik, dass er nicht hingerichtet werden kann.
  [4.36, 6.82], // 1 Doch genau dieser Beweis wird ihm zum Verhängnis.
  [7.4, 11.28], // 2 Ein Richter verkündet, dass er an einem Tag (≈9.0) der kommenden Woche hingerichtet wird.
  [11.78, 13.32], // 3 Allerdings unter einer Bedingung:
  [13.86, 17.44], // 4 Er darf am Vorabend (≈14.6) noch nicht wissen, dass es am nächsten Tag passiert.
  [18.16, 19.9], // 5 Der Gefangene beginnt nachzudenken.
  [20.6, 21.98], // 6 Freitag kann es nicht sein.
  [22.36, 26.84], // 7 Denn wenn er am Donnerstagabend (≈23.4) noch lebt, (24.38) weiß er, dass nur noch Freitag (≈25.6) übrig bleibt.
  [27.18, 28.32], // 8 Es wäre keine Überraschung.
  [28.76, 30.32], // 9 Doch jetzt wird es interessant.
  [30.98, 35.0], // 10 Wenn Freitag ausgeschlossen ist, (33.02) ist Donnerstag der letzte mögliche Tag.
  [35.48, 38.28], // 11 Also kann es aus demselben Grund auch nicht Donnerstag (≈37.5) sein.
  [38.74, 41.54], // 12 Und diese Logik lässt sich immer weiter fortsetzen.
  [42.14, 45.42], // 13 In der Mathematik nennt man dieses Verfahren Rückwärtsinduktion (≈43.9).
  [45.96, 48.16], // 14 Aus fünf (≈46.3) möglichen Tagen werden vier (≈47.8),
  [48.5, 48.92], // 15 drei,
  [49.24, 49.7], // 16 zwei,
  [50.1, 50.5], // 17 einer –
  [50.86, 51.72], // 18 und schließlich null (≈51.4).
  [52.24, 54.28], // 19 Die Menge der möglichen Tage ist leer (≈53.9).
  [55.02, 58.76], // 20 Zufrieden mit seinem scheinbar perfekten Beweis ist sich der Gefangene sicher:
  [59.2, 60.1], // 21 Er wird überleben.
  [60.8, 62.94], // 22 Doch am Mittwoch öffnet sich seine Zellentür (≈62.3).
  [63.44, 64.76], // 23 Er ist vollkommen überrascht.
  [65.32, 67.42], // 24 Und genau hier entsteht das Paradoxon.
  [67.98, 71.74], // 25 Sein Beweis sollte zeigen, dass eine überraschende Hinrichtung unmöglich ist.
  [72.22, 76.34], // 26 Doch gerade weil er an seinen Beweis glaubt, (74.86) wird die Überraschung wieder möglich.
  [76.96, 81.42], // 27 Das Problem liegt an der Grenze zwischen (79.72) Mathematik, (80.4) Logik und menschlichem Wissen (≈81.0).
  [81.86, 88.08], // 28 Denn was passiert, wenn die Schlussfolgerung (≈84.0) eines Beweises die Voraussetzungen (≈85.6) verändert, auf denen er selbst beruht?
];

// Stille nach einem Abschnitt im Video; ohne Eintrag bleibt die Pause der Aufnahme
const GAP: Record<number, number> = {
  0: 0.45,
  1: 0.8, // Rückspulen endet
  4: 0.8,
  5: 0.6,
  8: 0.9, // Freitag kippt, Licht wieder warm
  9: 0.4,
  11: 0.7, // Donnerstag fällt
  12: 0.5,
  13: 0.5,
  19: 0.8, // ∅ rastet ein
  21: 2.6, // Stille, nur die Uhr
  22: 1.1, // Tür geht auf
  23: 1.0,
  24: 0.6,
  25: 0.5,
  26: 0.7,
  27: 0.6,
};

type Clip = {from: number; to: number; at: number; i: number};
export const CLIPS: Clip[] = (() => {
  const out: Clip[] = [];
  let cur = 0;
  S.forEach(([from, to], i) => {
    const gap = i === 0 ? 0 : (GAP[i - 1] ?? from - S[i - 1][1]);
    const at = i === 0 ? 0 : cur + gap;
    out.push({from, to, at, i});
    cur = at + (to - from);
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
// nach der letzten Frage noch stehen lassen
export const TOTAL = Math.round((LAST.at + (LAST.to - LAST.from) + 3.2) * 10) / 10;

export const T = {
  // Hook: Kette fällt in den ersten Sekunden, ∅ knallt, dann Rückspulen
  hookFall: 0.15,
  hookEmpty: 1.55,
  rewind: A(1) + 0.3,
  verhaengnis: A(1),
  // Urteil
  urteil: A(2),
  tag: V(9.0),
  bedingung: A(3),
  abend: A(4),
  urteilEnde: E(4),
  // Freitag
  nachdenken: A(5),
  freitag: A(6),
  lebt: A(7),
  donnerstagabend: V(23.4),
  nurFreitag: V(25.6),
  keine: A(8),
  frFall: A(8) + 0.3,
  wach: E(8) + 0.35,
  // Donnerstag
  interessant: A(9),
  wennFr: A(10),
  letzter: V(33.02),
  also: A(11),
  doFall: V(37.3),
  // Kette
  logik: A(12),
  miFall: V(40.0),
  induktion: A(13),
  rueck: V(43.9),
  // Zählen 5 → 0
  fuenf: V(46.3),
  vier: V(47.8),
  drei: A(15),
  zwei: A(16),
  diFall: A(16) + 0.2,
  einer: A(17),
  null: V(51.3),
  moFall: A(18) + 0.05,
  leer: A(19),
  leerWort: V(53.9),
  // Zufrieden, Stille
  zufrieden: A(20),
  ueberleben: A(21),
  stille: E(21),
  // Tür
  tuerSatz: A(22),
  tuer: V(62.3),
  ueberrascht: A(23),
  // Paradoxon
  paradox: A(24),
  sollte: A(25),
  glaubt: A(26),
  moeglich: V(74.86),
  grenze: A(27),
  mathe: V(79.72),
  logikW: V(80.4),
  wissen: V(81.0),
  frage: A(28),
  schluss: V(84.0),
  voraus: V(85.6),
  end: E(28),
  // kein CTA in diesem Video
  cta: 1e6,
};

// Untertitel: [Start, Ende] in Sekunden der Sprachdatei, Text
const SUB: [number, number, string][] = [
  [0, 3.86, 'Ein Gefangener beweist mit Mathematik, dass er nicht hingerichtet werden kann.'],
  [4.36, 6.82, 'Doch genau dieser Beweis wird ihm zum Verhängnis.'],
  [7.4, 11.28, 'Ein Richter verkündet, dass er an einem Tag der kommenden Woche hingerichtet wird.'],
  [11.78, 17.44, 'Allerdings unter einer Bedingung: Er darf am Vorabend noch nicht wissen, dass es am nächsten Tag passiert.'],
  [18.16, 19.9, 'Der Gefangene beginnt nachzudenken.'],
  [20.6, 21.98, 'Freitag kann es nicht sein.'],
  [22.36, 26.84, 'Denn wenn er am Donnerstagabend noch lebt, weiß er, dass nur noch Freitag übrig bleibt.'],
  [27.18, 28.32, 'Es wäre keine Überraschung.'],
  [28.76, 30.32, 'Doch jetzt wird es interessant.'],
  [30.98, 35.0, 'Wenn Freitag ausgeschlossen ist, ist Donnerstag der letzte mögliche Tag.'],
  [35.48, 38.28, 'Also kann es aus demselben Grund auch nicht Donnerstag sein.'],
  [38.74, 41.54, 'Und diese Logik lässt sich immer weiter fortsetzen.'],
  [42.14, 45.42, 'In der Mathematik nennt man dieses Verfahren Rückwärtsinduktion.'],
  [45.96, 51.72, 'Aus fünf möglichen Tagen werden vier, drei, zwei, einer – und schließlich null.'],
  [52.24, 54.28, 'Die Menge der möglichen Tage ist leer.'],
  [55.02, 60.1, 'Zufrieden mit seinem scheinbar perfekten Beweis ist sich der Gefangene sicher: Er wird überleben.'],
  [60.8, 62.94, 'Doch am Mittwoch öffnet sich seine Zellentür.'],
  [63.44, 64.76, 'Er ist vollkommen überrascht.'],
  [65.32, 67.42, 'Und genau hier entsteht das Paradoxon.'],
  [67.98, 71.74, 'Sein Beweis sollte zeigen, dass eine überraschende Hinrichtung unmöglich ist.'],
  [72.22, 76.34, 'Doch gerade weil er an seinen Beweis glaubt, wird die Überraschung wieder möglich.'],
  [76.96, 81.42, 'Das Problem liegt an der Grenze zwischen Mathematik, Logik und menschlichem Wissen.'],
  [81.86, 88.08, 'Denn was passiert, wenn die Schlussfolgerung eines Beweises die Voraussetzungen verändert, auf denen er selbst beruht?'],
];
export const SUBTITLES: [number, number, string][] = SUB.map(([a, b, s]) => [V(a), V(b), s]);
