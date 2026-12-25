// Gemessen mit tools/voicemap.mjs aus alignment.json und public/voice/zd-en.wav: Abschnitte [Beginn, Ende, Text], Schnittstellen, Wortanfänge.
export const VOICE = 'voice/zd-en.wav';
export const VOICE_END = 53.6;
export const S: [number, number, string][] = [
  [0, 4.12, "How do you find the determinant of this four-by-four matrix in just a few seconds?"], // 0
  [4.69, 6.23, "The rule of Sarrus won't work here."], // 1
  [6.81, 10.36, "Instead, we'll use a particularly useful property of determinants."], // 2
  [11, 15.02, "Adding a multiple of one row to another leaves the determinant unchanged."], // 3
  [15.5, 18.74, "Let's subtract the first row from each of the other three rows."], // 4
  [19.17, 21.1, "And watch how many zeros suddenly appear."], // 5
  [21.64, 24.64, "Now we just need to eliminate the three ones in the first row."], // 6
  [25.27, 30.33, "To do that, we subtract the second, third, and fourth rows from the first row, one at a time."], // 7
  [30.94, 33.7, "And now we've created a lower triangular matrix."], // 8
  [34.11, 39.52, "The great thing about triangular matrices is that their determinant is simply the product of the diagonal entries."], // 9
  [40.1, 43.33, "Five times one times one times one gives us five."], // 10
  [43.95, 48.61, "And that's the determinant of our four-by-four matrix, without calculating a single minor."], // 11
  [49.31, 51.78, "UniMath, on the App Store and Google Play."], // 12
  [52.22, 53.33, "For your next math exam."], // 13
];
export const CUT = [4.354, 6.528, 10.619, 15.353, 19.056, 21.494, 24.976, 30.679, 33.958, 39.788, 43.662, 49.05, 52.109];
export const WORDS: [string, number][][] = [
  [["How", 0], ["do", 0.2], ["you", 0.32], ["find", 0.48], ["the", 0.64], ["determinant", 0.72], ["of", 1.32], ["this", 1.44], ["four-by-four", 1.68], ["matrix", 2.32], ["in", 2.88], ["just", 3.12], ["a", 3.36], ["few", 3.44], ["seconds", 3.68]],
  [["The", 4.64], ["rule", 4.8], ["of", 4.96], ["Sarrus", 5.12], ["won't", 5.6], ["work", 5.84], ["here", 6.08]],
  [["Instead", 6.8], ["we'll", 7.6], ["use", 7.76], ["a", 7.92], ["particularly", 8.36], ["useful", 8.8], ["property", 9.2], ["of", 9.64], ["determinants", 9.72]],
  [["Adding", 10.96], ["a", 11.28], ["multiple", 11.36], ["of", 11.84], ["one", 12], ["row", 12.24], ["to", 12.56], ["another", 12.88], ["leaves", 13.36], ["the", 13.64], ["determinant", 13.76], ["unchanged", 14.32]],
  [["Let's", 15.68], ["subtract", 16.04], ["the", 16.28], ["first", 16.48], ["row", 16.8], ["from", 17.12], ["each", 17.36], ["of", 17.56], ["the", 17.68], ["other", 17.84], ["three", 18.08], ["rows", 18.4]],
  [["And", 19.12], ["watch", 19.36], ["how", 19.6], ["many", 19.76], ["zeros", 20], ["suddenly", 20.44], ["appear", 20.92]],
  [["Now", 21.84], ["we", 22.08], ["just", 22.24], ["need", 22.4], ["to", 22.56], ["eliminate", 22.64], ["the", 23.16], ["three", 23.36], ["ones", 23.68], ["in", 23.96], ["the", 24.04], ["first", 24.16], ["row", 24.48]],
  [["To", 25.28], ["do", 25.4], ["that", 25.52], ["we", 26.12], ["subtract", 26.24], ["the", 26.68], ["second", 26.8], ["third", 27.44], ["and", 27.76], ["fourth", 28], ["rows", 28.32], ["from", 28.64], ["the", 28.76], ["first", 28.96], ["row", 29.28], ["one", 29.76], ["at", 29.88], ["a", 30], ["time", 30.08]],
  [["And", 30.96], ["now", 31.12], ["we've", 31.4], ["created", 31.8], ["a", 32.08], ["lower", 32.24], ["triangular", 32.56], ["matrix", 33.2]],
  [["The", 34.24], ["great", 34.44], ["thing", 34.64], ["about", 34.8], ["triangular", 35.04], ["matrices", 35.6], ["is", 36.4], ["that", 36.56], ["their", 36.68], ["determinant", 36.8], ["is", 37.44], ["simply", 37.6], ["the", 37.92], ["product", 38.08], ["of", 38.44], ["the", 38.52], ["diagonal", 38.64], ["entries", 39.28]],
  [["Five", 40.08], ["times", 40.48], ["one", 40.88], ["times", 41.2], ["one", 41.6], ["times", 42], ["one", 42.24], ["gives", 42.72], ["us", 42.88], ["five", 43.04]],
  [["And", 44], ["that's", 44.16], ["the", 44.44], ["determinant", 44.52], ["of", 45.08], ["our", 45.24], ["four-by-four", 45.48], ["matrix", 46.08], ["without", 46.88], ["calculating", 47.12], ["a", 47.72], ["single", 47.92], ["minor", 48.32]],
  [["UniMath", 49.36], ["on", 50.24], ["the", 50.36], ["App", 50.48], ["Store", 50.72], ["and", 51.08], ["Google", 51.2], ["Play", 51.52]],
  [["For", 52.24], ["your", 52.4], ["next", 52.6], ["math", 52.8], ["exam", 53.04]],
];
