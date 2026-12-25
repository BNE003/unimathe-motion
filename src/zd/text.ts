// Alle Texte der Fassung (Englisch): sichtbare Texte, Untertitel je Abschnitt, Wörter für die Zeitmarken.
export const TX = {
  app: 'UniMath',
  pillHalf: 290,
  features: ['Practice exams', 'Practice problems', 'Explainer videos'],
  ctaTop: 'For your next math exam',
  stores: ['On the', ''],
  head: 'LINEAR ALGEBRA EXAM',
  topic: '4×4 Determinant',
  row: 'R',
  laplace: 'Laplace expansion',
  sarrus: 'Rule of Sarrus',
  only: 'only for 3×3 matrices',
  same: 'Determinant unchanged',
  tri: 'Lower triangular matrix',
  rules: ['Use row replacement.', 'Create a triangular matrix.', 'Multiply the diagonal entries.'],
};

// Zeitmarken: [Wort, wievieltes Vorkommen] in dem Abschnitt, den timeline.ts nennt
export const WD = {
  det: ['determinant'], four: ['four-by-four'], sarrus: ['Sarrus'], not: ["won't"],
  prop: ['property'], mult: ['multiple'], other: ['another'], same: ['unchanged'],
  first: ['first'], zeros: ['zeros'], ones: ['ones'],
  r2: ['second'], r3: ['third'], r4: ['fourth'], tri: ['lower'],
  diag: ['determinant'], mul: ['diagonal'],
  five: ['Five'], o1: ['one'], o2: ['one', 1], o3: ['one', 2], eq: ['gives'],
  done: ['determinant'], without: ['without'], app: ['App'],
} satisfies Record<string, [string, number?]>;

// Untertitel zu den Abschnitten aus voice.ts, im CTA keine
export const SUB: string[] = [
  'How do you find the determinant of this 4×4 matrix in just a few seconds?',
  "The rule of Sarrus won't work here.",
  "Instead, we'll use a particularly useful property of determinants.",
  'Adding a multiple of one row to another leaves the determinant unchanged.',
  "Let's subtract the first row from each of the other three rows.",
  'And watch how many zeros suddenly appear.',
  'Now we just need to eliminate the three ones in the first row.',
  'To do that, we subtract the second, third, and fourth rows from the first row, one at a time.',
  "And now we've created a lower triangular matrix.",
  'The great thing about triangular matrices is that their determinant is simply the product of the diagonal entries.',
  '5 times 1 times 1 times 1 gives us 5.',
  "And that's the determinant of our 4×4 matrix, without calculating a single minor.",
];
