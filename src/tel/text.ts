// Alle Texte der Fassung (Englisch): sichtbare Texte, Untertitel je Abschnitt, Wörter für die Zeitmarken.
export const TX = {
  app: 'UniMath',
  pillHalf: 290,
  features: ['Practice exams', 'Practice problems', 'Explainer videos'],
  ctaTop: 'For your next math exam',
  stores: ['On the', ''],
  head: 'CALCULUS EXAM QUESTION',
  topic: 'Infinite Series',
  name: 'TELESCOPING SERIES',
  num: (n: number) => (n >= 1000 ? `${Math.floor(n / 1000)}{,}${`${n % 1000}`.padStart(3, '0')}` : `${n}`),
  forN: '\\text{for } N \\ge 3',
};

// Zeitmarken: [Wort, wievieltes Vorkommen] in dem Abschnitt, den timeline.ts nennt
export const WD = {
  inf: ['infinitely'], trick: ['trick'], three: ['three'], two: ['two'],
  w3: ['three'], wAs: ['as'], wN: ['N'], wMinus: ['minus'], wN2: ['N', 1],
  series: ['substitute'], write: ['write'],
  neg: ['negative'], cancels: ['cancels'], pos: ['positive'],
  fifth: ['one-fifth'], sixth: ['one-sixth'], all: ['every'],
  first3: ['first'], last3: ['last'], name: ['telescoping'],
  lim: ['N'], inf2: ['infinity'], rest: ['three'], zero: ['zero'],
  only: ['three'], sum: ['eleven'], app: ['App'],
} satisfies Record<string, [string, number?]>;

// Untertitel zu den Abschnitten aus voice.ts, im CTA keine
export const SUB: string[] = [
  'This calculus exam question asks you to add infinitely many fractions.',
  'But with one simple trick, only three terms survive.',
  'The trick is to split each fraction into two simpler ones.',
  'To do that, we can rewrite 3 as n + 3 − n.',
  "Now let's substitute this back into our series and write out the first few terms.",
  'Now watch what happens.',
  'The negative one-fourth in the first row cancels with the positive one-fourth in the fourth row.',
  'The same thing happens with one-fifth, one-sixth, and every other fraction that has a matching term.',
  "For any partial sum with at least three terms, we're left with the first three positive terms and the last three negative ones.",
  'This is called a telescoping series.',
  "But since we're adding infinitely many terms, we take the limit as N approaches infinity.",
  'And all three remaining fractions at the end approach 0.',
  'And out of that entire infinite series, only these three terms remain.',
  'Adding them up gives us eleven sixths.',
];
