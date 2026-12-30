// Zeitplan des Lösungsvideos zu ana-folgen, Aufgabe „Zwei Fixpunkte, ein Grenzwert“.
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/afo-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.4, [
  ['und der Winkelhalbierenden.', 0.6],
  ['und warum?', 3.0],
  ['unbedingt dazu.', 0.6],
], 'AFO');
const {W, WE} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  reveal: 3.2,
  teile: W('erst die Schranken'),
  schm: W('Rechne auf dem'),
  start: W('Die Folge startet bei vier'),
  regel: W('das nächste Glied ist immer'),
  a2: W('Also kommt drei'),
  a3: W('danach ungefähr'),
  fallt: W('Sie fällt also'),
  treppe: W('als Treppe'),
  a: W('Teil a. Zeig'),
  ind: W('das ist ein Fall'),
  anf: W('Der Anfang ist'),
  schritt: W('Jetzt der Schritt'),
  ann: W('Du nimmst an'),
  br: W('Dann bildest du'),
  um1: W('Die Reihenfolge dreht'),
  br2: W('und der Bruch liegt'),
  ab: W('Jetzt ziehst du ihn'),
  um2: W('Dabei dreht'),
  erg: W('Das nächste Glied liegt'),
  aEnd: W('und damit erst recht'),
  b: W('Teil b, die'),
  diff: W('Dafür untersuchst'),
  nenner: W('Bring alles'),
  zaehl: W('Im Zähler steht'),
  zerf: W('Das zerfällt'),
  hilft: W('Und jetzt hilft'),
  weil: W('Weil a n'),
  neg: W('wird kein Faktor'),
  minus: W('Mit dem Minus davor'),
  mono: W('Die Folge fällt monoton'),
  c: W('Teil c, der'),
  fu: W('Die Folge fällt und'),
  konv: W('Also konvergiert'),
  nenn: W('Nenn ihn a'),
  mind: W('Er ist mindestens'),
  fix: W('a ist gleich fünf'),
  quad: W('Mal a genommen'),
  loes: W('mit den Lösungen'),
  frage: W('Welcher von beiden'),
  frageEnd: WE('und warum'),
  drei: W('Es ist die Drei'),
  alle: W('Alle Folgenglieder sind'),
  aus: W('Die Zwei scheidet'),
  schreib: W('Schreib diese'),
  d: W('Teil d. Jetzt'),
  d2: W('Fünf minus sechs Halbe'),
  d2b: W('ist fünf minus drei'),
  d2e: W('also wieder zwei'),
  fixp: W('Die Zwei ist ein'),
  konst: W('Die Folge bleibt'),
  dEnd: W('und konvergiert gegen'),
  regel2: W('Die Regel ist dieselbe'),
  merk: W('Merk dir'),
  m1: W('Erst die Konvergenz'),
  m2: W('Und die Gleichung'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 1.4;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
