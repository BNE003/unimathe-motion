// Zeitplan des Lösungsvideos zu Mehrfachintegralen, Aufgabe „Erst zeichnen, dann tauschen“.
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ami-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.4, [
  ['die Reihenfolge tauschen.', 0.7],
  ['Streifen rechts auf?', 3.0],
  ['Das stimmt.', 0.7],
], 'AMI');
const {W, WE} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  reveal: 3.2,
  punkte: W('sieben Punkte'),
  beide: W('In beiden Teilen'),
  a: W('Teil a. Innen'),
  keine: W('Dafür gibt es'),
  subst: W('Substituieren'),
  signal: W('Das ist das Signal'),
  lies: W('Lies dafür'),
  xl: W('x läuft von null bis'),
  yl: W('Für jedes x läuft'),
  senk: W('Das sind senkrechte'),
  ueber: W('Das Gebiet liegt also'),
  viele: W('Viele nehmen'),
  dreh: W('Jetzt drehst'),
  waag: W('gehst waagerecht'),
  links: W('Links startest'),
  frage: W('Wo hört der'),
  frageEnd: WE('Streifen rechts auf'),
  er: W('Er endet auf'),
  quad: W('Aus y gleich Wurzel'),
  quadE: W('x gleich y Quadrat. Außen'),
  aussen: W('Außen läuft y'),
  neu: W('Im neuen Integral'),
  mal: W('Du nimmst sie also'),
  laenge: W('und die ist y Quadrat'),
  genau: W('Genau dieser'),
  stamm: W('Eine Stammfunktion ist jetzt'),
  leite: W('Leite sie'),
  grenz: W('kommt ein Drittel Sinus'),
  ungef: W('ungefähr null'),
  bogen: W('Stell den'),
  passt: W('Passt die'),
  hoechst: W('und der Kosinus ist dort'),
  muss: W('Das Ergebnis muss'),
  stimmt: W('Das stimmt'),
  b: W('Teil b. Jetzt'),
  zeichne: W('Zeichne wieder'),
  g1: W('y läuft von der Geraden'),
  g2: W('hinauf zur Geraden'),
  treff: W('Beide treffen'),
  ecken: W('Das Gebiet ist ein Dreieck'),
  nun: W('Nun wieder'),
  aber: W('Aber sein rechtes'),
  unten: W('Unten, für'),
  oben: W('Oben, für'),
  zwei: W('Deshalb brauchst'),
  jeden: W('eins für jeden'),
  wer: W('Wer überall'),
  probe: W('Zur Probe setzt'),
  vorher: W('Vorher ist sie'),
  nachher: W('Nachher ist'),
  auch: W('also auch eins'),
  merk: W('Merk dir'),
  m1: W('Findest du'),
  m2: W('Und wenn das'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 1.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
