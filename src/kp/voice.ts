// Gemessen mit tools/voicemap.mjs aus alignment.json und public/voice/kp.wav: Abschnitte [Beginn, Ende, Text], Schnittstellen, Wortanfänge.
export const VOICE = 'voice/kp.wav';
export const VOICE_END = 64.72;
export const S: [number, number, string][] = [
  [0, 5.99, "Wie berechnest du in deiner Mathe-eins-Klausur diese komplexe Zahl hoch hundert – ganz ohne Taschenrechner?"], // 0
  [6.91, 13.32, "Anstatt die Zahl hundertmal miteinander zu multiplizieren, schauen wir uns zunächst einfach an, was passiert, wenn wir sie quadrieren."], // 1
  [14, 17.43, "Und jetzt nutzen wir die wichtigste Eigenschaft der imaginären Einheit."], // 2
  [18, 19.83, "I Quadrat ist minus eins."], // 3
  [20.31, 23, "Die beiden Einsen heben sich also gegenseitig auf."], // 4
  [23.43, 24.92, "Übrig bleibt zweimal I."], // 5
  [25.7, 29.47, "Diese Erkenntnis setzen wir jetzt einfach in unsere ursprüngliche Aufgabe ein."], // 6
  [30.02, 33.81, "Und mit den Potenzgesetzen können wir die Zwei und das I getrennt betrachten."], // 7
  [34.4, 36.09, "Und jetzt kommt der eigentliche Trick."], // 8
  [36.64, 39.81, "Die Potenzen von I wiederholen sich nach genau vier Schritten."], // 9
  [40.37, 44.25, "I, minus eins, minus I und schließlich wieder eins."], // 10
  [44.9, 48.27, "Die fünfzig lässt sich als zwölf mal vier plus zwei schreiben."], // 11
  [48.77, 52.45, "Nach zwölf vollständigen Umdrehungen bleiben also noch zwei Schritte übrig."], // 12
  [52.91, 54.83, "Und damit landen wir bei minus eins."], // 13
  [55.35, 60.02, "Und damit haben wir diese riesige Potenz auf eine einzige reelle Zahl reduziert."], // 14
  [60.71, 62.57, "UniMathe im App- und Play Store –"], // 15
  [62.91, 64.51, "für deine nächste Matheklausur."], // 16
];
export const CUT = [6.317, 13.703, 17.705, 20.113, 23.226, 25.238, 29.728, 34.071, 36.367, 40.101, 44.552, 48.52, 52.766, 55.067, 60.346, 62.774];
export const WORDS: [string, number][][] = [
  [["Wie", 0], ["berechnest", 0.24], ["du", 0.76], ["in", 0.84], ["deiner", 0.96], ["Mathe-eins-Klausur", 1.2], ["diese", 2.32], ["komplexe", 2.64], ["Zahl", 3.28], ["hoch", 3.56], ["hundert", 3.8], ["ganz", 4.693], ["ohne", 5.04], ["Taschenrechner", 5.28]],
  [["Anstatt", 6.88], ["die", 7.28], ["Zahl", 7.4], ["hundertmal", 7.72], ["miteinander", 8.32], ["zu", 8.8], ["multiplizieren", 8.96], ["schauen", 10.04], ["wir", 10.267], ["uns", 10.4], ["zunächst", 10.56], ["einfach", 11], ["an", 11.36], ["was", 11.627], ["passiert", 11.76], ["wenn", 12.347], ["wir", 12.48], ["sie", 12.64], ["quadrieren", 12.84]],
  [["Und", 14], ["jetzt", 14.28], ["nutzen", 14.56], ["wir", 14.827], ["die", 14.96], ["wichtigste", 15.12], ["Eigenschaft", 15.68], ["der", 16.2], ["imaginären", 16.32], ["Einheit", 16.96]],
  [["I", 18], ["Quadrat", 18.16], ["ist", 18.88], ["minus", 19.12], ["eins", 19.52]],
  [["Die", 20.48], ["beiden", 20.64], ["Einsen", 20.96], ["heben", 21.44], ["sich", 21.68], ["also", 21.84], ["gegenseitig", 22.08], ["auf", 22.72]],
  [["Übrig", 23.44], ["bleibt", 23.92], ["zweimal", 24.24], ["I", 24.72]],
  [["Diese", 25.68], ["Erkenntnis", 26], ["setzen", 26.56], ["wir", 26.88], ["jetzt", 27.04], ["einfach", 27.28], ["in", 27.68], ["unsere", 27.84], ["ursprüngliche", 28.16], ["Aufgabe", 28.8], ["ein", 29.28]],
  [["Und", 30], ["mit", 30.16], ["den", 30.28], ["Potenzgesetzen", 30.4], ["können", 31.36], ["wir", 31.6], ["die", 31.68], ["Zwei", 31.84], ["und", 32.24], ["das", 32.48], ["I", 32.64], ["getrennt", 32.88], ["betrachten", 33.32]],
  [["Und", 34.4], ["jetzt", 34.64], ["kommt", 34.96], ["der", 35.12], ["eigentliche", 35.32], ["Trick", 35.84]],
  [["Die", 36.64], ["Potenzen", 36.8], ["von", 37.36], ["I", 37.6], ["wiederholen", 37.92], ["sich", 38.4], ["nach", 38.56], ["genau", 38.8], ["vier", 39.2], ["Schritten", 39.44]],
  [["I", 40.4], ["minus", 41.04], ["eins", 41.36], ["minus", 42.08], ["I", 42.4], ["und", 42.96], ["schließlich", 43.16], ["wieder", 43.68], ["eins", 43.92]],
  [["Die", 44.88], ["fünfzig", 45.04], ["lässt", 45.6], ["sich", 45.84], ["als", 46], ["zwölf", 46.32], ["mal", 46.72], ["vier", 47.04], ["plus", 47.28], ["zwei", 47.6], ["schreiben", 47.84]],
  [["Nach", 48.8], ["zwölf", 49.04], ["vollständigen", 49.36], ["Umdrehungen", 50], ["bleiben", 50.64], ["also", 51.08], ["noch", 51.28], ["zwei", 51.44], ["Schritte", 51.68], ["übrig", 52.08]],
  [["Und", 52.88], ["damit", 53.16], ["landen", 53.52], ["wir", 53.867], ["bei", 54], ["minus", 54.16], ["eins", 54.56]],
  [["Und", 55.36], ["damit", 55.64], ["haben", 56], ["wir", 56.24], ["diese", 56.4], ["riesige", 56.64], ["Potenz", 57.12], ["auf", 57.68], ["eine", 57.92], ["einzige", 58.16], ["reelle", 58.72], ["Zahl", 59.2], ["reduziert", 59.48]],
  [["UniMathe", 60.72], ["im", 61.44], ["App", 61.6], ["und", 61.84], ["Play", 62], ["Store", 62.24]],
  [["für", 63.04], ["deine", 63.16], ["nächste", 63.493], ["Matheklausur", 63.84]],
];
