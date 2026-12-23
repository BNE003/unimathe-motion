// Timeline des Klausurvideos „Integral durch Symmetrie“ (Mathe 2).
// Aufnahme sy-take1.mp3 (76,4 s, Chris, eleven_v4, 650 Credits). Abschnitte aus tools/pauses.mjs, Wortmarken per
// Abgleich mit einer Vergleichsstimme gemessen (DTW). Lückenloser Schnitt an den leisesten Pausenstellen (VOICE_PIECES).
// Zusätzliche Stille (GAP) nur am Satzende (Satzzeichen im Text) und nur in Pausen ab MIN_PAUSE.

export const VOICE = 'voice/sy-take1.mp3';
export const MUSIC = 'music-sy.wav';

const S: [number, number, string][] = [
  [0, 4.22, 'Du sitzt in deiner Mathe-Klausur und hast noch dreißig Sekunden für dieses Integral.'], // 0
  [4.84, 6.06, 'Welche Antwort kreuzt du an?'], // 1
  [6.68, 9.06, 'Das Integral sieht ziemlich unangenehm aus.'], // 2
  [9.54, 12.2, 'Aber du brauchst dafür keine einzige Stammfunktion.'], // 3
  [12.74, 15.72, 'Schauen wir uns stattdessen einmal an, wie diese Funktion aussieht.'], // 4
  [16.44, 19.82, 'Diese blaue Fläche ist genau das Integral, das wir berechnen wollen.'], // 5
  [20.38, 22.22, 'Und jetzt machen wir etwas Interessantes.'], // 6
  [22.8, 25.88, 'Wir ersetzen jedes X durch eins minus X.'], // 7
  [26.56, 27.8, 'Geometrisch bedeutet das,'], // 8
  [27.96, 30.82, 'dass wir die Funktion an der Mitte des Intervalls spiegeln.'], // 9
  [31.32, 34.24, 'Durch die Spiegelung verändert sich der Flächeninhalt natürlich nicht.'], // 10
  [34.8, 39.1, 'Aber schau mal, was passiert, wenn wir die beiden Funktionswerte an jeder Stelle addieren.'], // 11
  [39.66, 41.82, 'Egal, welchen Wert wir für X einsetzen,'], // 12
  [42.06, 44.46, 'zusammen ergeben sie immer genau eins.'], // 13
  [45.04, 47.4, 'Und auch rechnerisch lässt sich das ganz einfach zeigen.'], // 14
  [47.92, 52.1, 'Wenn wir beide Brüche addieren, erhalten wir im Zähler exakt dasselbe wie im Nenner.'], // 15
  [52.6, 55.08, 'Und damit ist der gesamte Ausdruck gleich eins.'], // 16
  [55.62, 57.86, 'Wir haben also zweimal dieselbe Fläche.'], // 17
  [58.36, 61.66, 'Und zusammen ergeben sie ein Quadrat mit dem Flächeninhalt eins.'], // 18
  [62.2, 65.36, 'Eine einzelne Fläche muss deshalb genau ein Halb groß sein.'], // 19
  [65.84, 66.84, 'Und das Verrückte ist,'], // 20
  [67.1, 69.44, 'selbst wenn wir aus der Fünf eine Hundert machen,'], // 21
  [69.68, 71.54, 'bleibt das Ergebnis genau dasselbe.'], // 22
  [72.26, 74.22, 'UniMathe im App- und Play Store'], // 23
  [74.56, 76.4, 'für deine nächste Matheklausur.'], // 24
];

// Stille nach einem Abschnitt im Video; ohne Eintrag bleibt die Pause der Aufnahme
const GAP: Record<number, number> = {
  1: 2.35, // Countdown
  4: 1.3, // Kurve zeichnet sich
  7: 2.9, // 1−(1−x) = x
  9: 1.2, // Umklappen ausklingen lassen
  10: 1.0, // beide Flächen gleich groß
  11: 2.0, // erste Stelle: 0,116 + 0,884 = 1
  13: 4.3, // Streifen füllen das Quadrat
  15: 0.8,
  16: 1.0, // f(x) + f(1−x) = 1
  17: 3.3, // Substitution
  19: 4.4, // Ergebnis und Antwort B
  22: 1.8, // Hinweis lesen
};

// Schnittpunkte: leiseste Stelle jeder Pause der Aufnahme (gemessen, 10-ms-Fenster)
const CUT = [4.635, 6.63, 9.38, 12.405, 16.335, 20.07, 22.45, 26.425, 27.835, 31.245, 34.66, 39.61, 41.96, 44.945, 47.635, 52.47, 55.455, 58.3, 61.955, 65.785, 66.985, 69.65, 72.17, 74.4];
const VOICE_END = 76.4;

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
const MIN_PAUSE = 0.4;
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

// Sekunde in der Sprachdatei → Sekunde im Video
export const V = (s: number) => {
  let c = CLIPS[0];
  for (const x of CLIPS) if (x.from <= s + 1e-6) c = x;
  return c.at + (s - c.from);
};
export const A = (i: number) => CLIPS[i].at;
export const E = (i: number) => CLIPS[i].at + (CLIPS[i].to - CLIPS[i].from);

const LAST = CLIPS[CLIPS.length - 1];
export const TOTAL = Math.round((LAST.at + (LAST.to - LAST.from) + 1.0) * 10) / 10;

export const T = {
  // Hook
  cards: 0.9,
  ring: V(4.95),
  zu: A(2) - 0.3, // Karten klappen zu
  stamm: V(7.72),
  keine: V(10.68),
  // Funktion
  schau: A(4) - 0.1,
  kurve: V(14.4),
  blau: V(16.55),
  labelI: V(18.0),
  // Ersetzen und Spiegeln
  ers: A(7) - 0.2,
  neu: V(24.6),
  auf1: E(7) + 0.75,
  auf2: E(7) + 1.7,
  geo: A(8),
  kopie: V(28.2),
  klapp: V(29.1),
  gleich: A(10) - 0.15,
  // Werte addieren
  zusammen: A(11) - 0.15,
  linie: V(36.1),
  s1: V(37.7),
  s2: E(11) + 1.6,
  s3: A(12) + 1.7,
  lauf: A(12) + 3.1,
  streifen: E(13) + 0.25,
  welle: E(13) + 0.85,
  voll: E(13) + 3.05,
  // Rechnung
  rech: A(14) - 0.15,
  brueche: V(46.3),
  tausch: A(15) - 0.35,
  plus: V(48.6),
  zaehler: V(50.0),
  nenner: V(51.75),
  eins: V(54.35),
  sub: A(17) - 0.1,
  // Auflösung
  quad: A(18) - 0.45,
  ii: V(58.5),
  int1: V(60.2),
  eins2: V(61.2),
  zwei: A(19) + 0.25,
  halb: V(64.0),
  erg: E(19) + 0.55,
  // Twist
  twist: A(20) - 0.35,
  n10: V(66.6),
  n25: V(67.3),
  n50: V(68.0),
  n100: V(68.65),
  gilt: V(70.6),
  // CTA
  cta: A(23),
  stores: V(73.33),
};

// Untertitel: [Start, Ende] in Sekunden der Sprachdatei. Im CTA keine.
const SUB: [number, number, string][] = [
  [0, 4.22, 'Du sitzt in deiner Mathe-Klausur und hast noch 30 Sekunden für dieses Integral.'],
  [4.84, 6.06, 'Welche Antwort kreuzt du an?'],
  [6.68, 9.06, 'Das Integral sieht ziemlich unangenehm aus.'],
  [9.54, 12.2, 'Aber du brauchst dafür keine einzige Stammfunktion.'],
  [12.74, 15.72, 'Schauen wir uns stattdessen einmal an, wie diese Funktion aussieht.'],
  [16.44, 19.82, 'Diese blaue Fläche ist genau das Integral, das wir berechnen wollen.'],
  [20.38, 22.22, 'Und jetzt machen wir etwas Interessantes.'],
  [22.8, 25.88, 'Wir ersetzen jedes x durch 1 − x.'],
  [26.56, 30.82, 'Geometrisch bedeutet das, dass wir die Funktion an der Mitte des Intervalls spiegeln.'],
  [31.32, 34.24, 'Durch die Spiegelung verändert sich der Flächeninhalt natürlich nicht.'],
  [34.8, 39.1, 'Aber schau mal, was passiert, wenn wir die beiden Funktionswerte an jeder Stelle addieren.'],
  [39.66, 44.46, 'Egal, welchen Wert wir für x einsetzen, zusammen ergeben sie immer genau 1.'],
  [45.04, 47.4, 'Und auch rechnerisch lässt sich das ganz einfach zeigen.'],
  [47.92, 52.1, 'Wenn wir beide Brüche addieren, erhalten wir im Zähler exakt dasselbe wie im Nenner.'],
  [52.6, 55.08, 'Und damit ist der gesamte Ausdruck gleich 1.'],
  [55.62, 57.86, 'Wir haben also zweimal dieselbe Fläche.'],
  [58.36, 61.66, 'Und zusammen ergeben sie ein Quadrat mit dem Flächeninhalt 1.'],
  [62.2, 65.36, 'Eine einzelne Fläche muss deshalb genau 1/2 groß sein.'],
  [65.84, 69.6, 'Und das Verrückte ist, selbst wenn wir aus der 5 eine 100 machen,'],
  [69.68, 71.54, 'bleibt das Ergebnis genau dasselbe.'],
];
export const SUBTITLES: [number, number, string][] = SUB.map(([a, b, s]) => [V(a), V(b), s]);
