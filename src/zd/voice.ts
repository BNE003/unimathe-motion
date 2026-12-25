// Gemessen mit tools/voicemap.mjs aus alignment.json und public/voice/zd.wav: Abschnitte [Beginn, Ende, Text], Schnittstellen, Wortanfänge.
export const VOICE = 'voice/zd.wav';
export const VOICE_END = 61.12;
export const S: [number, number, string][] = [
  [0, 4.55, "Wie berechnest du die Determinante dieser Vier-mal-vier-Matrix in wenigen Sekunden?"], // 0
  [5.06, 7.63, "Mit der Regel von Sarrus kommst du hier nämlich nicht weiter."], // 1
  [8.05, 11.66, "Dafür nutzen wir eine besonders praktische Eigenschaft von Determinanten."], // 2
  [12.19, 17.78, "Wenn wir ein Vielfaches einer Zeile zu einer anderen Zeile addieren, verändert sich die Determinante nicht."], // 3
  [18.29, 22.28, "Wir ziehen jetzt einfach die erste Zeile von jeder der drei anderen Zeilen ab."], // 4
  [22.77, 25.54, "Und schau dir an, wie viele Nullen dadurch plötzlich entstehen."], // 5
  [26.08, 29.32, "Jetzt müssen wir nur noch die drei Einsen in der ersten Zeile loswerden."], // 6
  [29.77, 34.79, "Dafür ziehen wir die zweite, dritte und vierte Zeile nacheinander von der ersten Zeile ab."], // 7
  [35.26, 38.21, "Und damit haben wir eine untere Dreiecksmatrix erzeugt."], // 8
  [38.69, 45.44, "Das Praktische daran ist, dass wir für ihre Determinante nur noch die Einträge auf der Hauptdiagonale miteinander multiplizieren müssen."], // 9
  [45.97, 49.09, "Fünf mal eins mal eins mal eins ergibt fünf."], // 10
  [49.58, 56.36, "Und damit haben wir die Determinante dieser Vier-mal-vier-Matrix berechnet, ohne eine einzige Unterdeterminante auszurechnen."], // 11
  [57.07, 58.96, "UniMathe im App- und Play Store –"], // 12
  [59.31, 60.93, "für deine nächste Matheklausur."], // 13
];
export const CUT = [4.763, 7.862, 11.93, 17.964, 22.647, 25.784, 29.493, 35.139, 38.453, 45.67, 49.346, 56.613, 59.187];
export const WORDS: [string, number][][] = [
  [["Wie", 0], ["berechnest", 0.24], ["du", 0.72], ["die", 0.84], ["Determinante", 1.12], ["dieser", 1.76], ["Vier-mal-vier-Matrix", 2.16], ["in", 3.36], ["wenigen", 3.64], ["Sekunden", 4]],
  [["Mit", 5.04], ["der", 5.2], ["Regel", 5.28], ["von", 5.6], ["Sarrus", 5.76], ["kommst", 6.24], ["du", 6.48], ["hier", 6.587], ["nämlich", 6.72], ["nicht", 7.04], ["weiter", 7.28]],
  [["Dafür", 8.24], ["nutzen", 8.64], ["wir", 8.907], ["eine", 9.04], ["besonders", 9.28], ["praktische", 9.76], ["Eigenschaft", 10.28], ["von", 10.8], ["Determinanten", 11.08]],
  [["Wenn", 12.32], ["wir", 12.507], ["ein", 12.64], ["Vielfaches", 12.88], ["einer", 13.52], ["Zeile", 13.84], ["zu", 14.24], ["einer", 14.48], ["anderen", 14.72], ["Zeile", 15.12], ["addieren", 15.44], ["verändert", 16.12], ["sich", 16.56], ["die", 16.76], ["Determinante", 16.88], ["nicht", 17.52]],
  [["Wir", 18.24], ["ziehen", 18.44], ["jetzt", 18.68], ["einfach", 18.92], ["die", 19.36], ["erste", 19.52], ["Zeile", 19.92], ["von", 20.32], ["jeder", 20.56], ["der", 20.88], ["drei", 21], ["anderen", 21.28], ["Zeilen", 21.68], ["ab", 22.08]],
  [["Und", 22.72], ["schau", 22.92], ["dir", 23.12], ["an", 23.36], ["wie", 23.6], ["viele", 23.76], ["Nullen", 24.08], ["dadurch", 24.4], ["plötzlich", 24.68], ["entstehen", 25.12]],
  [["Jetzt", 26.08], ["müssen", 26.4], ["wir", 26.613], ["nur", 26.773], ["noch", 26.96], ["die", 27.08], ["drei", 27.2], ["Einsen", 27.44], ["in", 27.88], ["der", 28], ["ersten", 28.12], ["Zeile", 28.48], ["loswerden", 28.8]],
  [["Dafür", 29.76], ["ziehen", 30.16], ["wir", 30.4], ["die", 30.48], ["zweite", 30.64], ["dritte", 31.387], ["und", 31.76], ["vierte", 32], ["Zeile", 32.32], ["nacheinander", 32.88], ["von", 33.6], ["der", 33.76], ["ersten", 33.92], ["Zeile", 34.32], ["ab", 34.64]],
  [["Und", 35.28], ["damit", 35.44], ["haben", 35.84], ["wir", 36.027], ["eine", 36.16], ["untere", 36.56], ["Dreiecksmatrix", 36.8], ["erzeugt", 37.76]],
  [["Das", 38.64], ["Praktische", 38.88], ["daran", 39.32], ["ist", 39.72], ["dass", 40.213], ["wir", 40.373], ["für", 40.56], ["ihre", 40.68], ["Determinante", 40.88], ["nur", 41.76], ["noch", 41.92], ["die", 42.12], ["Einträge", 42.24], ["auf", 42.8], ["der", 42.92], ["Hauptdiagonale", 43.04], ["miteinander", 43.96], ["multiplizieren", 44.4], ["müssen", 45.12]],
  [["Fünf", 46], ["mal", 46.4], ["eins", 46.64], ["mal", 47.04], ["eins", 47.28], ["mal", 47.6], ["eins", 47.84], ["ergibt", 48.4], ["fünf", 48.8]],
  [["Und", 49.6], ["damit", 49.76], ["haben", 50.08], ["wir", 50.28], ["die", 50.44], ["Determinante", 50.68], ["dieser", 51.36], ["Vier-mal-vier-Matrix", 51.76], ["berechnet", 52.84], ["ohne", 53.6], ["eine", 53.92], ["einzige", 54.24], ["Unterdeterminante", 54.72], ["auszurechnen", 55.68]],
  [["UniMathe", 57.04], ["im", 57.76], ["App", 58], ["und", 58.24], ["Play", 58.4], ["Store", 58.64]],
  [["für", 59.387], ["deine", 59.52], ["nächste", 59.893], ["Matheklausur", 60.24]],
];
