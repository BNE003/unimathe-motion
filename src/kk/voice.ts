// Gemessen mit tools/voicemap.mjs aus alignment.json und public/voice/kk-en.wav: Abschnitte [Beginn, Ende, Text], Schnittstellen, Wortanfänge.
export const VOICE = 'voice/kk-en.wav';
export const VOICE_END = 121.04;
export const S: [number, number, string][] = [
  [0, 4.1, "The ratio test, the root test, or the alternating series test?"], // 0
  [4.71, 8.46, "How do you actually know which convergence test to use on your calculus exam?"], // 1
  [9.22, 14.05, "Before choosing a convergence test, always check whether the individual terms approach zero."], // 2
  [14.62, 17.14, "If they don't, the series already diverges."], // 3
  [17.65, 18.23, "But be careful."], // 4
  [18.67, 22.43, "Just because the terms approach zero doesn't mean the series converges."], // 5
  [23.07, 29.21, "If you see factorials, especially combined with exponential terms, the ratio test is often a great choice."], // 6
  [29.66, 34.38, "That's because dividing the next term by the current one usually leads to a lot of cancellation."], // 7
  [35.21, 37.49, "We're left with three divided by N plus one."], // 8
  [38.12, 40.02, "The limit is zero, which is less than one."], // 9
  [40.49, 42.53, "So the series converges absolutely."], // 10
  [43.17, 47.28, "If an entire expression is raised to the power of N, think about the root test."], // 11
  [47.92, 51.25, "Taking the Nth root allows us to eliminate that exponent directly."], // 12
  [51.93, 54.04, "We've already seen this limit in our first example."], // 13
  [54.64, 58.66, "Two-thirds is less than one, so this series also converges absolutely."], // 14
  [59.27, 61.05, "Both tests follow the same rule."], // 15
  [61.47, 64.23, "A limit below one means absolute convergence."], // 16
  [64.58, 66.14, "Above one means divergence."], // 17
  [66.58, 69.33, "And if the limit equals one, the test is inconclusive."], // 18
  [70.07, 74.75, "If the terms alternate between positive and negative, consider the alternating series test."], // 19
  [75.26, 78.74, "Their absolute values must eventually decrease and approach zero."], // 20
  [79.37, 81.97, "Both conditions are satisfied, so the series converges."], // 21
  [82.53, 87.83, "When you see a ratio of polynomials, comparing it with a familiar series is often the easiest approach."], // 22
  [88.43, 91.65, "Start by looking at the highest powers in the numerator and denominator."], // 23
  [92.29, 95.14, "So we expect our series to behave like one over N squared."], // 24
  [95.82, 100.21, "To prove convergence, let's find a larger series that we already know converges."], // 25
  [100.78, 104.63, "Since the larger series converges, our original series must converge as well."], // 26
  [105.25, 107.05, "That's the direct comparison test."], // 27
  [107.62, 109.91, "Here's a quick guide to help you choose the right test."], // 28
  [110.44, 112.26, "Save this for your next calculus exam."], // 29
  [112.89, 116.03, "These are rules of thumb, and sometimes more than one test will work."], // 30
  [116.61, 119.08, "UniMath, on the App Store and Google Play."], // 31
  [119.56, 120.71, "For your next math exam."], // 32
];
export const CUT = [4.428, 8.901, 14.324, 17.334, 18.449, 22.769, 29.433, 34.715, 37.755, 40.219, 42.889, 47.529, 51.613, 54.315, 58.998, 61.252, 64.448, 66.299, 69.784, 75.074, 79.036, 82.221, 88.065, 91.919, 95.463, 100.465, 104.922, 107.325, 110.221, 112.626, 116.318, 119.293];
export const WORDS: [string, number][][] = [
  [["The", 0], ["ratio", 0.08], ["test", 0.56], ["the", 1.28], ["root", 1.36], ["test", 1.6], ["or", 2.44], ["the", 2.64], ["alternating", 2.8], ["series", 3.36], ["test", 3.96]],
  [["How", 4.72], ["do", 4.84], ["you", 4.96], ["actually", 5.36], ["know", 5.68], ["which", 6], ["convergence", 6.24], ["test", 6.88], ["to", 7.12], ["use", 7.28], ["on", 7.56], ["your", 7.64], ["calculus", 7.76], ["exam", 8.24]],
  [["Before", 9.2], ["choosing", 9.6], ["a", 9.92], ["convergence", 10], ["test", 10.56], ["always", 11.2], ["check", 11.68], ["whether", 11.92], ["the", 12.16], ["individual", 12.32], ["terms", 12.88], ["approach", 13.28], ["zero", 13.76]],
  [["If", 14.64], ["they", 14.8], ["don't", 14.96], ["the", 15.52], ["series", 15.6], ["already", 16.08], ["diverges", 16.6]],
  [["But", 17.6], ["be", 17.76], ["careful", 17.96]],
  [["Just", 18.72], ["because", 18.96], ["the", 19.28], ["terms", 19.36], ["approach", 19.68], ["zero", 20.16], ["doesn't", 20.72], ["mean", 21.12], ["the", 21.28], ["series", 21.52], ["converges", 21.76]],
  [["If", 23.04], ["you", 23.2], ["see", 23.36], ["factorials", 23.68], ["especially", 24.48], ["combined", 25.12], ["with", 25.48], ["exponential", 25.6], ["terms", 26.24], ["the", 26.92], ["ratio", 27.04], ["test", 27.52], ["is", 27.84], ["often", 28.08], ["a", 28.36], ["great", 28.48], ["choice", 28.8]],
  [["That's", 29.84], ["because", 30.16], ["dividing", 30.44], ["the", 30.84], ["next", 31.04], ["term", 31.28], ["by", 31.52], ["the", 31.64], ["current", 31.76], ["one", 32.16], ["usually", 32.56], ["leads", 32.96], ["to", 33.24], ["a", 33.36], ["lot", 33.52], ["of", 33.72], ["cancellation", 33.84]],
  [["We're", 35.2], ["left", 35.36], ["with", 35.6], ["three", 35.84], ["divided", 36.16], ["by", 36.64], ["N", 36.8], ["plus", 37.04], ["one", 37.36]],
  [["The", 38.08], ["limit", 38.28], ["is", 38.48], ["zero", 38.76], ["which", 39.2], ["is", 39.32], ["less", 39.44], ["than", 39.68], ["one", 39.84]],
  [["So", 40.48], ["the", 40.64], ["series", 40.8], ["converges", 41.2], ["absolutely", 41.92]],
  [["If", 43.2], ["an", 43.32], ["entire", 43.48], ["expression", 43.84], ["is", 44.48], ["raised", 44.68], ["to", 44.88], ["the", 44.96], ["power", 45.16], ["of", 45.36], ["N", 45.6], ["think", 46.16], ["about", 46.32], ["the", 46.52], ["root", 46.64], ["test", 46.96]],
  [["Taking", 47.92], ["the", 48.24], ["Nth", 48.4], ["root", 48.72], ["allows", 49.2], ["us", 49.44], ["to", 49.56], ["eliminate", 49.68], ["that", 50.24], ["exponent", 50.44], ["directly", 51]],
  [["We've", 51.92], ["already", 52.24], ["seen", 52.48], ["this", 52.72], ["limit", 52.88], ["in", 53.12], ["our", 53.2], ["first", 53.48], ["example", 53.84]],
  [["Two-thirds", 54.64], ["is", 55.28], ["less", 55.44], ["than", 55.68], ["one", 55.92], ["so", 56.48], ["this", 56.64], ["series", 56.8], ["also", 57.28], ["converges", 57.6], ["absolutely", 58.2]],
  [["Both", 59.36], ["tests", 59.6], ["follow", 60.08], ["the", 60.32], ["same", 60.48], ["rule", 60.8]],
  [["A", 61.52], ["limit", 61.68], ["below", 62], ["one", 62.4], ["means", 62.72], ["absolute", 63.04], ["convergence", 63.6]],
  [["Above", 64.56], ["one", 64.96], ["means", 65.28], ["divergence", 65.52]],
  [["And", 66.56], ["if", 66.68], ["the", 66.8], ["limit", 66.88], ["equals", 67.2], ["one", 67.68], ["the", 68.12], ["test", 68.24], ["is", 68.56], ["inconclusive", 68.72]],
  [["If", 70.08], ["the", 70.24], ["terms", 70.48], ["alternate", 70.72], ["between", 71.2], ["positive", 71.52], ["and", 72.08], ["negative", 72.24], ["consider", 73.08], ["the", 73.32], ["alternating", 73.52], ["series", 74.08], ["test", 74.48]],
  [["Their", 75.36], ["absolute", 75.6], ["values", 76], ["must", 76.56], ["eventually", 76.96], ["decrease", 77.36], ["and", 77.96], ["approach", 78.12], ["zero", 78.48]],
  [["Both", 79.36], ["conditions", 79.6], ["are", 79.96], ["satisfied", 80.08], ["so", 80.88], ["the", 81], ["series", 81.12], ["converges", 81.44]],
  [["When", 82.48], ["you", 82.72], ["see", 82.84], ["a", 82.96], ["ratio", 83.24], ["of", 83.48], ["polynomials", 83.6], ["comparing", 84.64], ["it", 85.04], ["with", 85.16], ["a", 85.28], ["familiar", 85.4], ["series", 85.92], ["is", 86.32], ["often", 86.56], ["the", 86.88], ["easiest", 87], ["approach", 87.48]],
  [["Start", 88.48], ["by", 88.76], ["looking", 88.88], ["at", 89.16], ["the", 89.28], ["highest", 89.44], ["powers", 89.84], ["in", 90.28], ["the", 90.36], ["numerator", 90.48], ["and", 91], ["denominator", 91.12]],
  [["So", 92.32], ["we", 92.44], ["expect", 92.56], ["our", 92.96], ["series", 93.12], ["to", 93.44], ["behave", 93.6], ["like", 93.92], ["one", 94.16], ["over", 94.44], ["N", 94.64], ["squared", 94.8]],
  [["To", 95.84], ["prove", 96], ["convergence", 96.32], ["let's", 97.2], ["find", 97.44], ["a", 97.64], ["larger", 97.76], ["series", 98.24], ["that", 98.6], ["we", 98.72], ["already", 99.08], ["know", 99.36], ["converges", 99.6]],
  [["Since", 100.8], ["the", 101.04], ["larger", 101.12], ["series", 101.52], ["converges", 101.84], ["our", 102.72], ["original", 103], ["series", 103.28], ["must", 103.68], ["converge", 103.92], ["as", 104.32], ["well", 104.48]],
  [["That's", 105.2], ["the", 105.56], ["direct", 105.68], ["comparison", 106.08], ["test", 106.72]],
  [["Here's", 107.6], ["a", 107.8], ["quick", 107.92], ["guide", 108.16], ["to", 108.44], ["help", 108.56], ["you", 108.8], ["choose", 109], ["the", 109.2], ["right", 109.36], ["test", 109.6]],
  [["Save", 110.48], ["this", 110.8], ["for", 111.04], ["your", 111.2], ["next", 111.36], ["calculus", 111.52], ["exam", 112]],
  [["These", 112.88], ["are", 113.08], ["rules", 113.2], ["of", 113.44], ["thumb", 113.6], ["and", 114.08], ["sometimes", 114.4], ["more", 114.72], ["than", 114.96], ["one", 115.12], ["test", 115.36], ["will", 115.68], ["work", 115.92]],
  [["UniMath", 116.72], ["on", 117.56], ["the", 117.68], ["App", 117.84], ["Store", 118], ["and", 118.4], ["Google", 118.56], ["Play", 118.88]],
  [["For", 119.56], ["your", 119.68], ["next", 119.96], ["math", 120.16], ["exam", 120.4]],
];
