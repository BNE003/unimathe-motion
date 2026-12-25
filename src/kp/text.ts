// Alle Texte der Fassung (Englisch): sichtbare Texte, Untertitel je Abschnitt, Wörter für die Zeitmarken.
export const TX = {
  app: 'UniMath',
  pillHalf: 290,
  features: ['Practice exams', 'Practice problems', 'Explainer videos'],
  ctaTop: 'For your next math exam',
  stores: ['On the', ''],
  head: 'EXAM QUESTION',
  topic: 'Complex Numbers',
  factors: '100 factors',
  re: 'Real part',
  im: 'Imaginary part',
  turns: (n: number) => (n === 1 ? 'full rotation' : 'full rotations'),
  steps: (n: number) => (n === 1 ? '+ 1 step' : '+ 2 steps'),
  decimal: '-1{,}125{,}899{,}906{,}842{,}624',
};

// Zeitmarken: [Wort, wievieltes Vorkommen] in dem Abschnitt, den timeline.ts nennt
export const WD = {
  coll: ['without'], look: ["let's"], square: ['square'],
  iq: ['I'], iqNeg: ['negative'], ones: ['ones'], cancel: ['cancel'], two: ['two'],
  orig: ['original'], rules: ['exponent'], sepTwo: ['two'], sepI: ['imaginary'],
  four: ['four'], s1: ['I'], s2: ['negative'], s3: ['negative', 1], s4: ['back'],
  n50: ['Fifty'], nEq: ['is'], n12: ['twelve'], nMal: ['times'], n4: ['four'], nPlus: ['plus'], n2: ['two'],
  left: ['we'], step1: ['two'], step2: ['takes'], neg: ['negative'],
  huge: ['huge'], single: ['single'], app: ['App'],
} satisfies Record<string, [string, number?]>;

// Untertitel zu den Abschnitten aus voice.ts, im CTA keine
export const SUB: string[] = [
  'How do you raise this complex number to the hundredth power without using a calculator?',
  "Instead of multiplying this number by itself a hundred times, let's first see what happens when we square it.",
  'Now we use the defining property of the imaginary unit.',
  'i² equals −1.',
  'The ones cancel out,',
  'leaving us with just 2i.',
  'Now we can substitute that back into our original expression.',
  'And using the exponent rules, we can separate the 2 from the imaginary unit.',
  "Here's the trick.",
  'The powers of i repeat every four steps.',
  'i, −1, −i, and finally back to 1.',
  '50 is 12 times 4 plus 2.',
  'So after 12 full rotations, we have two more steps to go.',
  'And that takes us to −1.',
  "And just like that, we've reduced this huge power to a single real number.",
];
