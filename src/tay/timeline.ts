// Timeline des Taylorreihen-Videos.
// Aufnahme tay-take1.mp3 (67,2 s, Chris, eleven_v4, 566,5 Credits), Sprechtext des Nutzers wörtlich.
// Abschnitte aus tools/pauses.mjs (Mindestpause 0,25 s), Wortmarken aus den kürzeren Pausen (0,07 s).
// Schnitt wie im Gruppe-Quadrat-/Grenzwert-Video: lückenlos an den leisesten Pausenstellen (VOICE_PIECES).
export const VOICE = 'voice/tay-take1.mp3';
export const MUSIC = 'music-tay.wav';

const S: [number, number][] = [
  [0, 3.28], // 0 Wie berechnet dein Taschenrechner eigentlich den Sinus einer Zahl?
  [3.94, 8.5], // 1 Erstaunlicherweise kann man eine Sinuskurve allein durch einfache Potenzen nachbauen.
  [9.14, 12.06], // 2 Beginnen wir mit der Funktion (10.48) Eff von X (11.4) gleich X.
  [12.66, 16.42], // 3 In der Nähe des Nullpunkts sieht sie dem Sinus bereits erstaunlich ähnlich.
  [17.04, 19.08], // 4 Doch je weiter wir uns vom Nullpunkt entfernen,
  [19.34, 20.82], // 5 desto größer wird der Unterschied.
  [21.44, 25.02], // 6 Subtrahieren wir jetzt (22.62) X hoch drei geteilt durch drei (24.14) Fakultät,
  [25.38, 27.12], // 7 beginnt sich unsere Gerade zu krümmen.
  [27.7, 30.88], // 8 Addieren wir (28.5) X hoch fünf geteilt durch fünf (30.32) Fakultät,
  [31.26, 33.18], // 9 nähert sie sich dem Sinus noch weiter an.
  [33.78, 39.3], // 10 Mit jedem weiteren Term wird der Bereich, in dem beide Funktionen nahezu identisch sind, (38.6) immer größer.
  [39.86, 44.38], // 11 Führen wir diesen (41.0) Prozess unendlich oft fort, erhalten wir (43.44) exakt die Sinusfunktion.
  [44.92, 46.36], // 12 Das nennt man eine Taylorreihe.
  [46.96, 48.3], // 13 Und das Faszinierende daran:
  [48.74, 54.54], // 14 Aus einfachen Potenzen können wir (50.68) auch Funktionen wie die Exponentialfunktion (52.28) oder den Kosinus rekonstruieren.
  [55.04, 59.56], // 15 Komplizierte Mathematik lässt sich plötzlich (57.66) durch einfache Rechenoperationen beschreiben.
  [60.22, 65.14], // 16 Wenn du höhere Mathematik wirklich verstehen willst, (62.88) findest du solche Erklärungen auch in UniMathe –
  [65.56, 67.2], // 17 für iOS (66.38) und Android.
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
  14: 0.9,
  15: 0.9,
};

// Schnittpunkte: leiseste Stelle jeder Pause der Aufnahme
const CUT = [3.83, 9.015, 12.545, 16.665, 19.26, 21.345, 25.355, 27.575, 30.92, 33.705, 39.735, 44.55, 46.745, 48.325, 54.97, 60.17, 65.38];
const VOICE_END = 67.2;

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
export const TOTAL = Math.round((LAST.at + (LAST.to - LAST.from) + 1.2) * 10) / 10;

export const T = {
  // Hook: Rechner
  rechner: 0,
  ergebnis: V(2.3), // „den Sinus einer Zahl“
  zoom: E(0) + 0.05,
  graph: A(1) + 0.3,
  potenzen: V(6.9), // „einfache Potenzen nachbauen“
  zeitraffer: V(7.5),
  // f(x) = x
  beginnen: A(2),
  fx: V(10.48),
  istX: V(11.4),
  naehe: A(3),
  aehnlich: V(15.0),
  weiter: A(4),
  unterschied: A(5),
  // Terme
  sub: A(6),
  x3: V(22.62),
  fak3: V(24.14),
  kruemmen: A(7),
  add: A(8),
  x5: V(28.5),
  naehert: A(9),
  jeder: A(10),
  bereich: V(35.2),
  groesser: V(38.6),
  // Zeitraffer bis Grad 25
  fuehren: A(11),
  prozess: V(41.0),
  exakt: V(43.44),
  taylor: A(12),
  taylorWort: V(45.5),
  // e^x und cos
  faszin: A(13),
  potenzen2: A(14),
  expo: V(50.68),
  kosinus: V(52.28),
  kompliziert: A(15),
  rechenop: V(57.66),
  // CTA
  cta: A(16),
  unimathe: V(64.4),
  ios: A(17),
  android: V(66.38),
};

export const SUBTITLES: [number, number, string][] = [
  [A(0), E(0), 'Wie berechnet dein Taschenrechner eigentlich den Sinus einer Zahl?'],
  [A(1), E(1), 'Erstaunlicherweise kann man eine Sinuskurve allein durch einfache Potenzen nachbauen.'],
  [A(2), E(2), 'Beginnen wir mit der Funktion f(x) = x.'],
  [A(3), E(3), 'In der Nähe des Nullpunkts sieht sie dem Sinus bereits erstaunlich ähnlich.'],
  [A(4), E(5), 'Doch je weiter wir uns vom Nullpunkt entfernen, desto größer wird der Unterschied.'],
  [A(6), E(7), 'Subtrahieren wir jetzt x³/3!, beginnt sich unsere Gerade zu krümmen.'],
  [A(8), E(9), 'Addieren wir x⁵/5!, nähert sie sich dem Sinus noch weiter an.'],
  [A(10), E(10), 'Mit jedem weiteren Term wird der Bereich, in dem beide Funktionen nahezu identisch sind, immer größer.'],
  [A(11), E(11), 'Führen wir diesen Prozess unendlich oft fort, erhalten wir exakt die Sinusfunktion.'],
  [A(12), E(12), 'Das nennt man eine Taylorreihe.'],
  [A(13), E(13), 'Und das Faszinierende daran:'],
  [A(14), E(14), 'Aus einfachen Potenzen können wir auch Funktionen wie die Exponentialfunktion oder den Kosinus rekonstruieren.'],
  [A(15), E(15), 'Komplizierte Mathematik lässt sich plötzlich durch einfache Rechenoperationen beschreiben.'],
];
