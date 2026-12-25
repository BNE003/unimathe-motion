// Alle Texte der Fassung (Deutsch): sichtbare Texte, Untertitel je Abschnitt, Wörter für die Zeitmarken.
export const TX = {
  app: 'UniMathe',
  pillHalf: 318,
  features: ['Probeklausuren', 'Übungsaufgaben', 'Erklärvideos'],
  ctaTop: 'Für deine nächste Matheklausur',
  stores: ['Im', 'bei '],
  head: 'MATHE 1 KLAUSURAUFGABE',
  topic: 'Komplexe Zahlen',
  factors: '100 Faktoren',
  re: 'Realteil',
  im: 'Imaginärteil',
  turns: (n: number) => (n === 1 ? 'Umdrehung' : 'Umdrehungen'),
  steps: (n: number) => (n === 1 ? '+ 1 Schritt' : '+ 2 Schritte'),
  decimal: '-1\\,125\\,899\\,906\\,842\\,624',
};

// Zeitmarken: [Wort, wievieltes Vorkommen] in dem Abschnitt, den timeline.ts nennt
export const WD = {
  coll: ['ganz'], look: ['schauen'], square: ['quadrieren'],
  iq: ['I'], iqNeg: ['minus'], ones: ['Einsen'], cancel: ['gegenseitig'], two: ['zweimal'],
  orig: ['ursprüngliche'], rules: ['Potenzgesetzen'], sepTwo: ['Zwei'], sepI: ['I'],
  four: ['vier'], s1: ['I'], s2: ['minus'], s3: ['minus', 1], s4: ['eins', 1],
  n50: ['fünfzig'], nEq: ['als'], n12: ['zwölf'], nMal: ['mal'], n4: ['vier'], nPlus: ['plus'], n2: ['zwei'],
  left: ['bleiben'], step1: ['zwei'], step2: ['landen'], neg: ['minus'],
  huge: ['riesige'], single: ['einzige'], app: ['App'],
} satisfies Record<string, [string, number?]>;

// Untertitel zu den Abschnitten aus voice.ts, im CTA keine
export const SUB: string[] = [
  'Wie berechnest du in deiner Mathe-1-Klausur diese komplexe Zahl hoch 100 – ganz ohne Taschenrechner?',
  'Anstatt die Zahl hundertmal miteinander zu multiplizieren, schauen wir uns zunächst einfach an, was passiert, wenn wir sie quadrieren.',
  'Und jetzt nutzen wir die wichtigste Eigenschaft der imaginären Einheit.',
  'i² ist −1.',
  'Die beiden Einsen heben sich also gegenseitig auf.',
  'Übrig bleibt zweimal i.',
  'Diese Erkenntnis setzen wir jetzt einfach in unsere ursprüngliche Aufgabe ein.',
  'Und mit den Potenzgesetzen können wir die 2 und das i getrennt betrachten.',
  'Und jetzt kommt der eigentliche Trick.',
  'Die Potenzen von i wiederholen sich nach genau vier Schritten.',
  'i, −1, −i und schließlich wieder 1.',
  'Die 50 lässt sich als 12 mal 4 plus 2 schreiben.',
  'Nach zwölf vollständigen Umdrehungen bleiben also noch zwei Schritte übrig.',
  'Und damit landen wir bei −1.',
  'Und damit haben wir diese riesige Potenz auf eine einzige reelle Zahl reduziert.',
];
