// Alle Texte der Fassung (Deutsch): sichtbare Texte, Untertitel je Abschnitt, Wörter für die Zeitmarken.
export const TX = {
  app: 'UniMathe',
  pillHalf: 318,
  features: ['Probeklausuren', 'Übungsaufgaben', 'Erklärvideos'],
  ctaTop: 'Für deine nächste Matheklausur',
  stores: ['Im', 'bei '],
  head: 'MATHE 1 KLAUSURAUFGABE',
  topic: '4×4-Determinante',
  row: 'Z',
  laplace: 'Laplace-Entwicklung',
  sarrus: 'Regel von Sarrus',
  only: 'nur für 3×3-Matrizen',
  same: 'Determinante bleibt gleich',
  tri: 'Untere Dreiecksmatrix',
  rules: ['Zeilen geschickt subtrahieren.', 'Dreiecksmatrix erzeugen.', 'Diagonaleinträge multiplizieren.'],
};

// Zeitmarken: [Wort, wievieltes Vorkommen] in dem Abschnitt, den timeline.ts nennt
export const WD = {
  det: ['Determinante'], four: ['Vier-mal-vier-Matrix'], sarrus: ['Sarrus'], not: ['nicht'],
  prop: ['Eigenschaft'], mult: ['Vielfaches'], other: ['anderen'], same: ['verändert'],
  first: ['erste'], zeros: ['Nullen'], ones: ['Einsen'],
  r2: ['zweite'], r3: ['dritte'], r4: ['vierte'], tri: ['Dreiecksmatrix'],
  diag: ['Einträge'], mul: ['multiplizieren'],
  five: ['Fünf'], o1: ['eins'], o2: ['eins', 1], o3: ['eins', 2], eq: ['ergibt'],
  done: ['Determinante'], without: ['ohne'], app: ['App'],
} satisfies Record<string, [string, number?]>;

// Untertitel zu den Abschnitten aus voice.ts, im CTA keine
export const SUB: string[] = [
  'Wie berechnest du die Determinante dieser 4×4-Matrix in wenigen Sekunden?',
  'Mit der Regel von Sarrus kommst du hier nämlich nicht weiter.',
  'Dafür nutzen wir eine besonders praktische Eigenschaft von Determinanten.',
  'Wenn wir ein Vielfaches einer Zeile zu einer anderen Zeile addieren, verändert sich die Determinante nicht.',
  'Wir ziehen jetzt einfach die erste Zeile von jeder der drei anderen Zeilen ab.',
  'Und schau dir an, wie viele Nullen dadurch plötzlich entstehen.',
  'Jetzt müssen wir nur noch die drei Einsen in der ersten Zeile loswerden.',
  'Dafür ziehen wir die zweite, dritte und vierte Zeile nacheinander von der ersten Zeile ab.',
  'Und damit haben wir eine untere Dreiecksmatrix erzeugt.',
  'Das Praktische daran ist, dass wir für ihre Determinante nur noch die Einträge auf der Hauptdiagonale miteinander multiplizieren müssen.',
  '5 mal 1 mal 1 mal 1 ergibt 5.',
  'Und damit haben wir die Determinante dieser 4×4-Matrix berechnet, ohne eine einzige Unterdeterminante auszurechnen.',
];
