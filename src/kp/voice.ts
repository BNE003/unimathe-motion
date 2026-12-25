// Gemessen mit tools/voicemap.mjs aus alignment.json und public/voice/kp-en.wav: Abschnitte [Beginn, Ende, Text], Schnittstellen, Wortanfänge.
export const VOICE = 'voice/kp-en.wav';
export const VOICE_END = 53.36;
export const S: [number, number, string][] = [
  [0, 4.39, "How do you raise this complex number to the hundredth power without using a calculator?"], // 0
  [4.99, 10.26, "Instead of multiplying this number by itself a hundred times, let's first see what happens when we square it."], // 1
  [10.75, 13.7, "Now we use the defining property of the imaginary unit."], // 2
  [14.14, 15.85, "I squared equals negative one."], // 3
  [16.34, 17.36, "The ones cancel out,"], // 4
  [17.59, 19.14, "leaving us with just two I."], // 5
  [19.68, 22.58, "Now we can substitute that back into our original expression."], // 6
  [23.02, 27.09, "And using the exponent rules, we can separate the two from the imaginary unit."], // 7
  [27.54, 28.18, "Here's the trick."], // 8
  [28.67, 31.28, "The powers of I repeat every four steps."], // 9
  [31.73, 35.47, "I, negative one, negative I, and finally back to one."], // 10
  [35.97, 38.39, "Fifty is twelve times four plus two."], // 11
  [38.89, 42.1, "So after twelve full rotations, we have two more steps to go."], // 12
  [42.56, 44.05, "And that takes us to negative one."], // 13
  [44.53, 48.57, "And just like that, we've reduced this huge power to a single real number."], // 14
  [49.11, 51.54, "UniMath, on the App Store and Google Play."], // 15
  [51.94, 53.04, "For your next math exam."], // 16
];
export const CUT = [4.705, 10.526, 13.889, 16.257, 17.546, 19.614, 22.939, 27.463, 28.377, 31.493, 35.84, 38.63, 42.286, 44.423, 48.924, 51.855];
export const WORDS: [string, number][][] = [
  [["How", 0], ["do", 0.2], ["you", 0.32], ["raise", 0.52], ["this", 0.8], ["complex", 1.04], ["number", 1.52], ["to", 1.84], ["the", 1.96], ["hundredth", 2.08], ["power", 2.56], ["without", 3.04], ["using", 3.52], ["a", 3.813], ["calculator", 3.92]],
  [["Instead", 4.96], ["of", 5.32], ["multiplying", 5.44], ["this", 6], ["number", 6.16], ["by", 6.4], ["itself", 6.6], ["a", 7.08], ["hundred", 7.2], ["times", 7.44], ["let's", 8.24], ["first", 8.48], ["see", 8.8], ["what", 8.92], ["happens", 9.04], ["when", 9.44], ["we", 9.6], ["square", 9.76], ["it", 10.16]],
  [["Now", 10.8], ["we", 11.12], ["use", 11.36], ["the", 11.52], ["defining", 11.6], ["property", 12.08], ["of", 12.56], ["the", 12.68], ["imaginary", 12.88], ["unit", 13.44]],
  [["I", 14.16], ["squared", 14.4], ["equals", 14.88], ["negative", 15.28], ["one", 15.68]],
  [["The", 16.32], ["ones", 16.48], ["cancel", 16.92], ["out", 17.24]],
  [["leaving", 17.6], ["us", 17.92], ["with", 18.16], ["just", 18.32], ["two", 18.64], ["I", 18.96]],
  [["Now", 19.68], ["we", 20], ["can", 20.16], ["substitute", 20.32], ["that", 20.92], ["back", 21.12], ["into", 21.36], ["our", 21.6], ["original", 21.88], ["expression", 22.16]],
  [["And", 23.04], ["using", 23.44], ["the", 23.72], ["exponent", 23.84], ["rules", 24.32], ["we", 24.84], ["can", 24.96], ["separate", 25.2], ["the", 25.6], ["two", 25.76], ["from", 25.92], ["the", 26.12], ["imaginary", 26.32], ["unit", 26.8]],
  [["Here's", 27.52], ["the", 27.8], ["trick", 27.92]],
  [["The", 28.64], ["powers", 28.8], ["of", 29.2], ["I", 29.36], ["repeat", 29.76], ["every", 30.08], ["four", 30.56], ["steps", 30.8]],
  [["I", 31.76], ["negative", 32.4], ["one", 32.8], ["negative", 33.52], ["I", 33.84], ["and", 34.28], ["finally", 34.48], ["back", 34.88], ["to", 35.12], ["one", 35.28]],
  [["Fifty", 36], ["is", 36.48], ["twelve", 36.72], ["times", 37.12], ["four", 37.52], ["plus", 37.84], ["two", 38.16]],
  [["So", 38.92], ["after", 39.04], ["twelve", 39.36], ["full", 39.84], ["rotations", 40.12], ["we", 40.76], ["have", 40.88], ["two", 41.12], ["more", 41.28], ["steps", 41.52], ["to", 41.8], ["go", 41.92]],
  [["And", 42.56], ["that", 42.72], ["takes", 43], ["us", 43.2], ["to", 43.36], ["negative", 43.52], ["one", 43.92]],
  [["And", 44.6], ["just", 44.8], ["like", 45.08], ["that", 45.32], ["we've", 45.64], ["reduced", 45.84], ["this", 46.24], ["huge", 46.48], ["power", 47], ["to", 47.28], ["a", 47.44], ["single", 47.6], ["real", 48], ["number", 48.32]],
  [["UniMath", 49.2], ["on", 50.04], ["the", 50.16], ["App", 50.32], ["Store", 50.48], ["and", 50.84], ["Google", 50.96], ["Play", 51.28]],
  [["For", 51.96], ["your", 52.08], ["next", 52.32], ["math", 52.56], ["exam", 52.92]],
];
