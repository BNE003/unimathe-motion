// Gemessen mit tools/voicemap.mjs aus alignment.json und public/voice/tel-en.wav: Abschnitte [Beginn, Ende, Text], Schnittstellen, Wortanfänge.
export const VOICE = 'voice/tel-en.wav';
export const VOICE_END = 63.44;
export const S: [number, number, string][] = [
  [0, 4.07, "This calculus exam question asks you to add infinitely many fractions."], // 0
  [4.52, 7.26, "But with one simple trick, only three terms survive."], // 1
  [7.89, 11.2, "The trick is to split each fraction into two simpler ones."], // 2
  [11.67, 15.55, "To do that, we can rewrite three as N plus three minus N."], // 3
  [16.35, 20.08, "Now let's substitute this back into our series and write out the first few terms."], // 4
  [20.61, 21.61, "Now watch what happens."], // 5
  [22.25, 26.8, "The negative one-fourth in the first row cancels with the positive one-fourth in the fourth row."], // 6
  [27.32, 32.58, "The same thing happens with one-fifth, one-sixth, and every other fraction that has a matching term."], // 7
  [33.18, 39.89, "For any partial sum with at least three terms, we're left with the first three positive terms and the last three negative ones."], // 8
  [40.5, 42.47, "This is called a telescoping series."], // 9
  [43.04, 47.5, "But since we're adding infinitely many terms, we take the limit as N approaches infinity."], // 10
  [48.07, 51.01, "And all three remaining fractions at the end approach zero."], // 11
  [51.64, 55.53, "And out of that entire infinite series, only these three terms remain."], // 12
  [56.17, 58.3, "Adding them up gives us eleven sixths."], // 13
  [59.14, 61.62, "UniMath, on the App Store and Google Play."], // 14
  [62.06, 63.11, "For your next math exam."], // 15
];
export const CUT = [4.232, 7.775, 11.419, 16.025, 20.291, 21.839, 27.107, 32.895, 40.118, 42.704, 47.834, 51.325, 55.909, 58.699, 61.939];
export const WORDS: [string, number][][] = [
  [["This", 0], ["calculus", 0.32], ["exam", 0.88], ["question", 1.12], ["asks", 1.6], ["you", 2], ["to", 2.16], ["add", 2.36], ["infinitely", 2.56], ["many", 3.2], ["fractions", 3.44]],
  [["But", 4.48], ["with", 4.68], ["one", 4.88], ["simple", 5.04], ["trick", 5.36], ["only", 6.08], ["three", 6.32], ["terms", 6.56], ["survive", 6.96]],
  [["The", 7.84], ["trick", 8.08], ["is", 8.48], ["to", 8.64], ["split", 8.88], ["each", 9.12], ["fraction", 9.36], ["into", 9.96], ["two", 10.16], ["simpler", 10.48], ["ones", 10.88]],
  [["To", 11.68], ["do", 11.84], ["that", 12.04], ["we", 12.44], ["can", 12.56], ["rewrite", 12.72], ["three", 13.2], ["as", 13.76], ["N", 14.08], ["plus", 14.32], ["three", 14.64], ["minus", 15.12], ["N", 15.44]],
  [["Now", 16.32], ["let's", 16.56], ["substitute", 16.8], ["this", 17.32], ["back", 17.56], ["into", 17.76], ["our", 17.92], ["series", 18.08], ["and", 18.56], ["write", 18.72], ["out", 18.88], ["the", 19.04], ["first", 19.2], ["few", 19.44], ["terms", 19.68]],
  [["Now", 20.56], ["watch", 20.8], ["what", 21.04], ["happens", 21.2]],
  [["The", 22.24], ["negative", 22.4], ["one-fourth", 22.8], ["in", 23.28], ["the", 23.36], ["first", 23.52], ["row", 23.84], ["cancels", 24.32], ["with", 24.84], ["the", 24.96], ["positive", 25.12], ["one-fourth", 25.6], ["in", 26.12], ["the", 26.24], ["fourth", 26.4], ["row", 26.64]],
  [["The", 27.44], ["same", 27.72], ["thing", 27.92], ["happens", 28.08], ["with", 28.48], ["one-fifth", 28.64], ["one-sixth", 29.6], ["and", 30.44], ["every", 30.64], ["other", 30.96], ["fraction", 31.2], ["that", 31.6], ["has", 31.76], ["a", 31.88], ["matching", 32], ["term", 32.4]],
  [["For", 33.28], ["any", 33.64], ["partial", 33.84], ["sum", 34.24], ["with", 34.48], ["at", 34.6], ["least", 34.72], ["three", 35.04], ["terms", 35.28], ["we're", 35.96], ["left", 36.16], ["with", 36.4], ["the", 36.56], ["first", 36.76], ["three", 36.96], ["positive", 37.28], ["terms", 37.76], ["and", 38.32], ["the", 38.44], ["last", 38.56], ["three", 38.96], ["negative", 39.2], ["ones", 39.6]],
  [["This", 40.48], ["is", 40.64], ["called", 40.8], ["a", 41.2], ["telescoping", 41.36], ["series", 42.08]],
  [["But", 43.04], ["since", 43.2], ["we're", 43.36], ["adding", 43.52], ["infinitely", 43.92], ["many", 44.48], ["terms", 44.72], ["we", 45.44], ["take", 45.6], ["the", 45.76], ["limit", 45.84], ["as", 46.24], ["N", 46.48], ["approaches", 46.68], ["infinity", 47.32]],
  [["And", 48.16], ["all", 48.32], ["three", 48.56], ["remaining", 48.8], ["fractions", 49.2], ["at", 49.64], ["the", 49.76], ["end", 49.92], ["approach", 50.36], ["zero", 50.72]],
  [["And", 51.68], ["out", 51.8], ["of", 51.92], ["that", 52.04], ["entire", 52.16], ["infinite", 52.8], ["series", 53.2], ["only", 54], ["these", 54.4], ["three", 54.72], ["terms", 54.96], ["remain", 55.28]],
  [["Adding", 56.28], ["them", 56.44], ["up", 56.56], ["gives", 57.013], ["us", 57.2], ["eleven", 57.36], ["sixths", 57.84]],
  [["UniMath", 59.2], ["on", 60.08], ["the", 60.2], ["App", 60.32], ["Store", 60.56], ["and", 60.96], ["Google", 61.16], ["Play", 61.36]],
  [["For", 62.08], ["your", 62.24], ["next", 62.44], ["math", 62.64], ["exam", 63]],
];
