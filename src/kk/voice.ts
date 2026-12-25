// Gemessen mit tools/voicemap.mjs aus alignment.json und public/voice/kk.wav: Abschnitte [Beginn, Ende, Text], Schnittstellen, Wortanfänge.
export const VOICE = 'voice/kk.wav';
export const VOICE_END = 136.24;
export const S: [number, number, string][] = [
  [0, 3.77, "Quotientenkriterium, Wurzelkriterium oder Leibniz?"], // 0
  [4.37, 9.06, "Woher weißt du in deiner Matheklausur eigentlich, welches Konvergenzkriterium du verwenden sollst?"], // 1
  [9.82, 16.45, "Bevor du überhaupt ein Kriterium auswählst, solltest du immer zuerst überprüfen, ob die einzelnen Summanden gegen null gehen."], // 2
  [17, 19.74, "Wenn das nicht der Fall ist, divergiert die Reihe bereits."], // 3
  [20.32, 21.02, "Aber Vorsicht."], // 4
  [21.39, 25.44, "Nur weil die Summanden gegen null gehen, muss die Reihe noch lange nicht konvergieren."], // 5
  [26.2, 33.46, "Entdeckst du Fakultäten oder eine Kombination aus Fakultäten und Potenzen, ist das Quotientenkriterium häufig eine gute Wahl."], // 6
  [33.93, 39.18, "Denn wenn wir den nächsten Summanden durch den aktuellen teilen, lässt sich meistens sehr viel kürzen."], // 7
  [39.83, 42.08, "Übrig bleibt drei durch N plus eins."], // 8
  [42.57, 45.18, "Der Grenzwert ist null, also kleiner als eins."], // 9
  [45.61, 47.33, "Die Reihe konvergiert absolut."], // 10
  [48.05, 52.57, "Steht dagegen ein ganzer Ausdruck hoch N, solltest du an das Wurzelkriterium denken."], // 11
  [52.99, 56.69, "Denn mit der N-ten Wurzel können wir den Exponenten direkt entfernen."], // 12
  [57.34, 59.99, "Diesen Grenzwert kennen wir bereits aus dem ersten Beispiel."], // 13
  [60.56, 62.43, "Zwei Drittel ist kleiner als eins."], // 14
  [62.9, 65.13, "Also konvergiert auch diese Reihe absolut."], // 15
  [65.87, 68.4, "Für beide Kriterien gilt übrigens dieselbe Regel."], // 16
  [68.96, 71.86, "Kleiner als eins bedeutet absolute Konvergenz."], // 17
  [72.39, 74.53, "Größer als eins bedeutet Divergenz."], // 18
  [74.87, 77.66, "Und bei genau eins kannst du keine Aussage treffen."], // 19
  [78.4, 84.18, "Wechseln sich bei einer Reihe positive und negative Vorzeichen ab, bietet sich das Leibniz-Kriterium an."], // 20
  [84.8, 88.64, "Dafür müssen die Beträge der Summanden monoton fallen und gegen null gehen."], // 21
  [89.29, 90.69, "Beide Bedingungen sind erfüllt."], // 22
  [91.13, 92.29, "Die Reihe konvergiert."], // 23
  [93.02, 97.49, "Bei Brüchen aus Polynomen lohnt sich häufig ein Vergleich mit einer bereits bekannten Reihe."], // 24
  [98, 102.15, "Dafür schaust du dir zunächst nur die höchsten Potenzen im Zähler und Nenner an."], // 25
  [102.68, 107.2, "Wir vermuten also, dass sich unsere Reihe ähnlich wie eins durch N Quadrat verhält."], // 26
  [107.84, 112.19, "Um das zu beweisen, konstruieren wir eine größere, konvergente Vergleichsreihe."], // 27
  [112.72, 117.06, "Da die größere Reihe konvergiert, muss auch unsere ursprüngliche Reihe konvergieren."], // 28
  [117.6, 119.46, "Das ist das Majorantenkriterium."], // 29
  [120.15, 123.67, "Und hier hast du nochmal alle wichtigen Erkennungsmerkmale auf einen Blick."], // 30
  [124.24, 126.72, "Speicher dir die Übersicht für deine nächste Matheklausur."], // 31
  [127.29, 128.49, "Das sind Faustregeln."], // 32
  [128.82, 131.59, "Manchmal führen auch mehrere Kriterien zum Ziel."], // 33
  [132.25, 134.05, "UniMathe im App- und Play Store –"], // 34
  [134.43, 136.04, "für deine nächste Matheklausur."], // 35
];
export const CUT = [4.045, 9.401, 16.758, 20.028, 21.195, 25.771, 33.749, 39.492, 42.296, 45.395, 47.697, 52.782, 56.982, 60.244, 62.609, 65.464, 68.681, 72.071, 74.704, 77.974, 84.512, 88.943, 90.939, 92.591, 97.744, 102.391, 107.509, 112.481, 117.334, 119.707, 123.925, 127.035, 128.7, 131.936, 134.248];
export const WORDS: [string, number][][] = [
  [["Quotientenkriterium", 0], ["Wurzelkriterium", 1.6], ["oder", 2.8], ["Leibniz", 3.2]],
  [["Woher", 4.4], ["weißt", 4.72], ["du", 4.96], ["in", 5.04], ["deiner", 5.173], ["Matheklausur", 5.36], ["eigentlich", 6], ["welches", 6.72], ["Konvergenzkriterium", 7.04], ["du", 8.16], ["verwenden", 8.32], ["sollst", 8.72]],
  [["Bevor", 9.76], ["du", 10.08], ["überhaupt", 10.24], ["ein", 10.76], ["Kriterium", 10.88], ["auswählst", 11.56], ["solltest", 12.28], ["du", 12.64], ["immer", 12.92], ["zuerst", 13.12], ["überprüfen", 13.64], ["ob", 14.32], ["die", 14.48], ["einzelnen", 14.64], ["Summanden", 15.12], ["gegen", 15.68], ["null", 16.04], ["gehen", 16.24]],
  [["Wenn", 17.12], ["das", 17.28], ["nicht", 17.44], ["der", 17.64], ["Fall", 17.76], ["ist", 18.04], ["divergiert", 18.48], ["die", 18.92], ["Reihe", 19.04], ["bereits", 19.28]],
  [["Aber", 20.32], ["Vorsicht", 20.56]],
  [["Nur", 21.6], ["weil", 21.76], ["die", 21.96], ["Summanden", 22.08], ["gegen", 22.52], ["null", 22.8], ["gehen", 23.04], ["muss", 23.573], ["die", 23.72], ["Reihe", 23.84], ["noch", 24.08], ["lange", 24.32], ["nicht", 24.6], ["konvergieren", 24.8]],
  [["Entdeckst", 26.16], ["du", 26.56], ["Fakultäten", 26.68], ["oder", 27.6], ["eine", 27.84], ["Kombination", 28.08], ["aus", 28.88], ["Fakultäten", 29.04], ["und", 29.72], ["Potenzen", 29.84], ["ist", 30.88], ["das", 31.04], ["Quotientenkriterium", 31.16], ["häufig", 32.4], ["eine", 32.773], ["gute", 32.96], ["Wahl", 33.2]],
  [["Denn", 34.08], ["wenn", 34.4], ["wir", 34.56], ["den", 34.72], ["nächsten", 34.853], ["Summanden", 35.2], ["durch", 35.72], ["den", 35.92], ["aktuellen", 36.08], ["teilen", 36.64], ["lässt", 37.32], ["sich", 37.573], ["meistens", 37.76], ["sehr", 38.28], ["viel", 38.48], ["kürzen", 38.72]],
  [["Übrig", 39.84], ["bleibt", 40.24], ["drei", 40.72], ["durch", 40.96], ["N", 41.28], ["plus", 41.56], ["eins", 41.76]],
  [["Der", 42.56], ["Grenzwert", 42.68], ["ist", 43.12], ["null", 43.28], ["also", 43.92], ["kleiner", 44.24], ["als", 44.64], ["eins", 44.88]],
  [["Die", 45.6], ["Reihe", 45.76], ["konvergiert", 46.08], ["absolut", 46.72]],
  [["Steht", 48.08], ["dagegen", 48.32], ["ein", 48.72], ["ganzer", 48.96], ["Ausdruck", 49.36], ["hoch", 49.813], ["N", 50], ["solltest", 50.48], ["du", 50.84], ["an", 50.92], ["das", 51.04], ["Wurzelkriterium", 51.28], ["denken", 52.24]],
  [["Denn", 53.12], ["mit", 53.36], ["der", 53.48], ["N-ten", 53.6], ["Wurzel", 54], ["können", 54.56], ["wir", 54.8], ["den", 54.92], ["Exponenten", 55.04], ["direkt", 55.88], ["entfernen", 56.16]],
  [["Diesen", 57.36], ["Grenzwert", 57.68], ["kennen", 58.24], ["wir", 58.48], ["bereits", 58.64], ["aus", 58.96], ["dem", 59.12], ["ersten", 59.28], ["Beispiel", 59.6]],
  [["Zwei", 60.56], ["Drittel", 60.8], ["ist", 61.28], ["kleiner", 61.52], ["als", 61.92], ["eins", 62.16]],
  [["Also", 62.88], ["konvergiert", 63.28], ["auch", 63.84], ["diese", 64.04], ["Reihe", 64.32], ["absolut", 64.64]],
  [["Für", 65.84], ["beide", 66.04], ["Kriterien", 66.32], ["gilt", 66.96], ["übrigens", 67.16], ["dieselbe", 67.56], ["Regel", 68.08]],
  [["Kleiner", 68.96], ["als", 69.36], ["eins", 69.6], ["bedeutet", 70], ["absolute", 70.56], ["Konvergenz", 71.2]],
  [["Größer", 72.4], ["als", 72.8], ["eins", 72.96], ["bedeutet", 73.36], ["Divergenz", 73.84]],
  [["Und", 74.96], ["bei", 75.2], ["genau", 75.4], ["eins", 75.76], ["kannst", 76.24], ["du", 76.48], ["keine", 76.64], ["Aussage", 76.92], ["treffen", 77.36]],
  [["Wechseln", 78.4], ["sich", 78.8], ["bei", 79], ["einer", 79.12], ["Reihe", 79.36], ["positive", 79.68], ["und", 80.4], ["negative", 80.56], ["Vorzeichen", 81.12], ["ab", 81.76], ["bietet", 82.24], ["sich", 82.52], ["das", 82.72], ["Leibniz-Kriterium", 82.96], ["an", 84]],
  [["Dafür", 84.8], ["müssen", 85.16], ["die", 85.4], ["Beträge", 85.52], ["der", 85.96], ["Summanden", 86.08], ["monoton", 86.64], ["fallen", 87.2], ["und", 87.68], ["gegen", 87.88], ["null", 88.16], ["gehen", 88.4]],
  [["Beide", 89.28], ["Bedingungen", 89.6], ["sind", 90.08], ["erfüllt", 90.32]],
  [["Die", 91.12], ["Reihe", 91.28], ["konvergiert", 91.68]],
  [["Bei", 92.96], ["Brüchen", 93.2], ["aus", 93.6], ["Polynomen", 93.76], ["lohnt", 94.56], ["sich", 94.8], ["häufig", 95], ["ein", 95.36], ["Vergleich", 95.52], ["mit", 96], ["einer", 96.133], ["bereits", 96.32], ["bekannten", 96.72], ["Reihe", 97.2]],
  [["Dafür", 98.16], ["schaust", 98.56], ["du", 98.84], ["dir", 98.96], ["zunächst", 99.08], ["nur", 99.547], ["die", 99.68], ["höchsten", 99.867], ["Potenzen", 100.24], ["im", 100.88], ["Zähler", 101.04], ["und", 101.52], ["Nenner", 101.68], ["an", 102]],
  [["Wir", 102.8], ["vermuten", 103.04], ["also", 103.44], ["dass", 103.973], ["sich", 104.133], ["unsere", 104.32], ["Reihe", 104.64], ["ähnlich", 105.04], ["wie", 105.44], ["eins", 105.68], ["durch", 105.96], ["N", 106.16], ["Quadrat", 106.36], ["verhält", 106.88]],
  [["Um", 107.84], ["das", 108], ["zu", 108.16], ["beweisen", 108.32], ["konstruieren", 109.12], ["wir", 109.707], ["eine", 109.84], ["größere", 110.08], ["konvergente", 110.84], ["Vergleichsreihe", 111.44]],
  [["Da", 112.88], ["die", 113.08], ["größere", 113.2], ["Reihe", 113.68], ["konvergiert", 113.92], ["muss", 114.853], ["auch", 115.04], ["unsere", 115.2], ["ursprüngliche", 115.6], ["Reihe", 116.24], ["konvergieren", 116.48]],
  [["Das", 117.6], ["ist", 118], ["das", 118.16], ["Majorantenkriterium", 118.32]],
  [["Und", 120.16], ["hier", 120.373], ["hast", 120.56], ["du", 120.76], ["nochmal", 120.88], ["alle", 121.28], ["wichtigen", 121.48], ["Erkennungsmerkmale", 121.92], ["auf", 123], ["einen", 123.16], ["Blick", 123.44]],
  [["Speicher", 124.24], ["dir", 124.68], ["die", 124.8], ["Übersicht", 124.92], ["für", 125.4], ["deine", 125.52], ["nächste", 125.76], ["Matheklausur", 126.08]],
  [["Das", 127.4], ["sind", 127.56], ["Faustregeln", 127.84]],
  [["Manchmal", 129.04], ["führen", 129.68], ["auch", 129.92], ["mehrere", 130.16], ["Kriterien", 130.56], ["zum", 131.16], ["Ziel", 131.36]],
  [["UniMathe", 132.36], ["im", 132.88], ["App", 133.12], ["und", 133.387], ["Play", 133.52], ["Store", 133.76]],
  [["für", 134.56], ["deine", 134.68], ["nächste", 135.04], ["Matheklausur", 135.36]],
];
