// Zeitplan von VR-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ivr3-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  // Nur die drei Ruhepausen aus dem Konzept: Die Stimme läuft sonst ungeschnitten durch.
  [
    ['back at the origin.', 1.6],
    ['they are linearly independent.', 1.6],
    ['zero are linearly independent.', 1.6],
  ],
  'VR-V3',
);
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;

export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.4,
  reveal: 3.3,

  // S1
  v3ist: W('V three is V one'),
  umgestellt: W('Rearranged, this says'),
  bild: W('What does an equation'),
  // S2
  lies: W('Read the left-hand'),
  geh1: W('First go along V one'),
  geh2: W('then V two,'),
  geh3: W('then V three backwards'),
  landest: W('You end up back'),
  linkomb: W('A linear combination that gives'),
  rundreise: W('is a round trip'),
  koeffs: W('The coefficients one, one'),
  // S3
  doppelt: W('It works just as well'),
  zz: W('two, two, minus two'),
  halb: W('With half steps'),
  unendlich: W('If there is one round trip'),
  // S4
  immer: W('By the way, there is always'),
  losgehen: W('not setting off'),
  alle0: W('All coefficients zero'),
  trivial: W('This trivial round trip'),
  frage: W('The question is whether'),
  // S5
  allein: W('With V one and V two alone'),
  amal: W('If you go A times V one'),
  richtung: W('only continue in the direction'),
  gestrichelt: W('so along this dashed'),
  vorbei: W('It misses the origin'),
  nurA0: W('Only for A equal'),
  b0: W('and then B must'),
  keineEchte: W('V one and V two have no'),
  heisst: W('That is exactly what'),
  unabh: W('linearly independent.'),
  // S6
  vorsicht: W('Beware of a tempting'),
  keine2: W('Among the three arrows'),
  trotzdem: W('Still, all three'),
  paarweise: W('So checking in pairs'),
  // S7
  raum: W('In space, the same'),
  b112: W('B one, B two and the vector'),
  dort: W('There we find a round trip'),
  mb1: W('minus B one, minus B two'),
  plus112: W('plus one, one, two'),
  nimm: W('Now take the vector'),
  zeigt: W('It points out of the plane'),
  zweiE: W('and ends two units'),
  jeder: W('Every step with B one'),
  nurNeu: W('Only the new vector'),
  ursprung0: W('At the origin, the distance'),
  darf: W('So the new vector'),
  bleiben: W('That leaves B one'),
  drei: W('The three vectors B one'),
  unabh3: W('zero are linearly independent'),
  // S8
  schluss: W('Finally, a consequence'),
  zurueck: W('Back to the plane'),
  w45: W('to the point W'),
  zweiWege: W('Now two paths lead'),
  weg1: W('one times V one plus'),
  weg2: W('or V two plus V three'),
  unterschied: W('The difference between'),
  echte: W('Where there is a real'),
  voiceEnd: TL.voiceEnd,
};

export const TAKE = T.voiceEnd + 0.4;
export const OUTRO = TAKE + 4.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
