// Gemessen mit tools/voicemap.mjs aus alignment.json und public/voice/tel.wav: Abschnitte [Beginn, Ende, Text], Schnittstellen, Wortanfänge.
export const VOICE = 'voice/tel.wav';
export const VOICE_END = 71.28;
export const S: [number, number, string][] = [
  [0, 4.34, "Bei dieser Mathe-zwei-Klausuraufgabe sollst du unendlich viele Brüche addieren."], // 0
  [4.85, 9.26, "Aber mit einem kleinen Trick bleiben am Ende gerade einmal drei Summanden übrig."], // 1
  [9.94, 14.95, "Der Trick besteht darin, jeden einzelnen Bruch zunächst in zwei einfachere Brüche zu zerlegen."], // 2
  [15.37, 19.49, "Dafür schreiben wir die Drei einfach als N plus drei minus N."], // 3
  [20.2, 25.64, "Jetzt setzen wir diese Darstellung in unsere Reihe ein und schreiben die ersten Summanden einmal untereinander."], // 4
  [26.34, 27.85, "Und jetzt schau dir an, was passiert."], // 5
  [28.41, 33.92, "Das negative Viertel aus der ersten Zeile hebt sich mit dem positiven Viertel aus der vierten Zeile auf."], // 6
  [34.49, 40.62, "Das Gleiche passiert mit einem Fünftel, einem Sechstel und allen weiteren Brüchen, die ein entsprechendes Gegenstück besitzen."], // 7
  [41.1, 47.74, "Für eine endliche Anzahl an Summanden bleiben also die ersten drei positiven und die letzten drei negativen Brüche übrig."], // 8
  [48.23, 50.84, "Eine solche Reihe nennt man übrigens Teleskopreihe."], // 9
  [51.37, 55.75, "Da wir aber unendlich viele Summanden addieren, lassen wir N gegen unendlich gehen."], // 10
  [56.15, 58.99, "Und damit gehen die letzten drei Brüche alle gegen null."], // 11
  [59.43, 64.01, "Und von dieser unendlichen Summe bleiben tatsächlich nur noch diese drei Summanden übrig."], // 12
  [64.47, 66.52, "Zusammen ergibt das elf Sechstel."], // 13
  [67.19, 69.06, "UniMathe im App- und Play Store –"], // 14
  [69.41, 71.05, "für deine nächste Matheklausur."], // 15
];
export const CUT = [4.713, 9.603, 15.222, 19.884, 25.93, 28.081, 34.214, 40.843, 47.976, 51.07, 55.975, 59.319, 64.216, 66.76, 69.308];
export const WORDS: [string, number][][] = [
  [["Bei", 0], ["dieser", 0.2], ["Mathe-zwei-Klausuraufgabe", 0.48], ["sollst", 2.08], ["du", 2.4], ["unendlich", 2.72], ["viele", 3.28], ["Brüche", 3.6], ["addieren", 3.92]],
  [["Aber", 4.8], ["mit", 5.2], ["einem", 5.44], ["kleinen", 5.68], ["Trick", 6], ["bleiben", 6.4], ["am", 6.72], ["Ende", 6.88], ["gerade", 7.2], ["einmal", 7.6], ["drei", 8], ["Summanden", 8.32], ["übrig", 8.88]],
  [["Der", 9.92], ["Trick", 10.08], ["besteht", 10.32], ["darin", 10.76], ["jeden", 11.28], ["einzelnen", 11.68], ["Bruch", 12.16], ["zunächst", 12.48], ["in", 12.96], ["zwei", 13.08], ["einfachere", 13.44], ["Brüche", 14.08], ["zu", 14.4], ["zerlegen", 14.56]],
  [["Dafür", 15.52], ["schreiben", 15.92], ["wir", 16.24], ["die", 16.36], ["Drei", 16.48], ["einfach", 16.88], ["als", 17.44], ["N", 17.84], ["plus", 18.2], ["drei", 18.48], ["minus", 18.88], ["N", 19.28]],
  [["Jetzt", 20.24], ["setzen", 20.56], ["wir", 20.853], ["diese", 21.04], ["Darstellung", 21.28], ["in", 21.8], ["unsere", 21.92], ["Reihe", 22.32], ["ein", 22.64], ["und", 22.96], ["schreiben", 23.12], ["die", 23.52], ["ersten", 23.68], ["Summanden", 24], ["einmal", 24.56], ["untereinander", 24.96]],
  [["Und", 26.32], ["jetzt", 26.48], ["schau", 26.8], ["dir", 26.96], ["an", 27.12], ["was", 27.307], ["passiert", 27.44]],
  [["Das", 28.4], ["negative", 28.64], ["Viertel", 29.2], ["aus", 29.6], ["der", 29.8], ["ersten", 29.92], ["Zeile", 30.32], ["hebt", 30.8], ["sich", 31.093], ["mit", 31.28], ["dem", 31.44], ["positiven", 31.6], ["Viertel", 32.24], ["aus", 32.64], ["der", 32.8], ["vierten", 32.96], ["Zeile", 33.36], ["auf", 33.68]],
  [["Das", 34.48], ["Gleiche", 34.64], ["passiert", 35.08], ["mit", 35.44], ["einem", 35.573], ["Fünftel", 35.84], ["einem", 36.533], ["Sechstel", 36.8], ["und", 37.36], ["allen", 37.68], ["weiteren", 37.96], ["Brüchen", 38.4], ["die", 38.84], ["ein", 38.96], ["entsprechendes", 39.16], ["Gegenstück", 39.72], ["besitzen", 40.24]],
  [["Für", 41.12], ["eine", 41.24], ["endliche", 41.56], ["Anzahl", 41.92], ["an", 42.32], ["Summanden", 42.48], ["bleiben", 43.04], ["also", 43.48], ["die", 43.68], ["ersten", 43.84], ["drei", 44.24], ["positiven", 44.56], ["und", 45.44], ["die", 45.6], ["letzten", 45.76], ["drei", 46.16], ["negativen", 46.48], ["Brüche", 47.04], ["übrig", 47.36]],
  [["Eine", 48.24], ["solche", 48.48], ["Reihe", 48.8], ["nennt", 49.04], ["man", 49.28], ["übrigens", 49.4], ["Teleskopreihe", 49.92]],
  [["Da", 51.36], ["wir", 51.52], ["aber", 51.68], ["unendlich", 52], ["viele", 52.64], ["Summanden", 52.88], ["addieren", 53.36], ["lassen", 54.04], ["wir", 54.24], ["N", 54.52], ["gegen", 54.72], ["unendlich", 54.96], ["gehen", 55.52]],
  [["Und", 56.16], ["damit", 56.32], ["gehen", 56.72], ["die", 56.92], ["letzten", 57.04], ["drei", 57.44], ["Brüche", 57.68], ["alle", 58.16], ["gegen", 58.48], ["null", 58.8]],
  [["Und", 59.44], ["von", 59.6], ["dieser", 59.76], ["unendlichen", 60.08], ["Summe", 60.8], ["bleiben", 61.12], ["tatsächlich", 61.52], ["nur", 62.16], ["noch", 62.32], ["diese", 62.56], ["drei", 62.88], ["Summanden", 63.12], ["übrig", 63.6]],
  [["Zusammen", 64.48], ["ergibt", 64.96], ["das", 65.4], ["elf", 65.76], ["Sechstel", 66.08]],
  [["UniMathe", 67.2], ["im", 67.84], ["App", 68.08], ["und", 68.36], ["Play", 68.48], ["Store", 68.72]],
  [["für", 69.44], ["deine", 69.68], ["nächste", 70], ["Matheklausur", 70.32]],
];
