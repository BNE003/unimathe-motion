// Alle Texte der Fassung (Deutsch): sichtbare Texte, Untertitel je Abschnitt, Wörter für die Zeitmarken.
export const TX = {
  app: 'UniMathe',
  pillHalf: 318,
  features: ['Probeklausuren', 'Übungsaufgaben', 'Erklärvideos'],
  ctaTop: 'Für deine nächste Matheklausur',
  stores: ['Im', 'bei '],
  head: 'MATHE 2 KLAUSURAUFGABE',
  topic: 'Unendliche Reihen',
  name: 'TELESKOPREIHE',
  num: (n: number) => (n >= 1000 ? `${Math.floor(n / 1000)}\\,${`${n % 1000}`.padStart(3, '0')}` : `${n}`),
  forN: '\\text{für } N \\ge 3',
};

// Zeitmarken: [Wort, wievieltes Vorkommen] in dem Abschnitt, den timeline.ts nennt
export const WD = {
  inf: ['unendlich'], trick: ['Trick'], three: ['drei'], two: ['zwei'],
  w3: ['Drei'], wAs: ['als'], wN: ['N'], wMinus: ['minus'], wN2: ['N', 1],
  series: ['Darstellung'], write: ['schreiben'],
  neg: ['negative'], cancels: ['hebt'], pos: ['positiven'],
  fifth: ['Fünftel'], sixth: ['Sechstel'], all: ['allen'],
  first3: ['ersten'], last3: ['letzten'], name: ['Teleskopreihe'],
  lim: ['N'], inf2: ['unendlich', 1], rest: ['letzten'], zero: ['null'],
  only: ['drei'], sum: ['elf'], app: ['App'],
} satisfies Record<string, [string, number?]>;

// Untertitel zu den Abschnitten aus voice.ts, im CTA keine
export const SUB: string[] = [
  'Bei dieser Mathe-2-Klausuraufgabe sollst du unendlich viele Brüche addieren.',
  'Aber mit einem kleinen Trick bleiben am Ende gerade einmal drei Summanden übrig.',
  'Der Trick besteht darin, jeden einzelnen Bruch zunächst in zwei einfachere Brüche zu zerlegen.',
  'Dafür schreiben wir die 3 einfach als n + 3 − n.',
  'Jetzt setzen wir diese Darstellung in unsere Reihe ein und schreiben die ersten Summanden einmal untereinander.',
  'Und jetzt schau dir an, was passiert.',
  'Das negative Viertel aus der ersten Zeile hebt sich mit dem positiven Viertel aus der vierten Zeile auf.',
  'Das Gleiche passiert mit einem Fünftel, einem Sechstel und allen weiteren Brüchen, die ein entsprechendes Gegenstück besitzen.',
  'Für eine endliche Anzahl an Summanden bleiben also die ersten drei positiven und die letzten drei negativen Brüche übrig.',
  'Eine solche Reihe nennt man übrigens Teleskopreihe.',
  'Da wir aber unendlich viele Summanden addieren, lassen wir N gegen unendlich gehen.',
  'Und damit gehen die letzten drei Brüche alle gegen 0.',
  'Und von dieser unendlichen Summe bleiben tatsächlich nur noch diese drei Summanden übrig.',
  'Zusammen ergibt das elf Sechstel.',
];
