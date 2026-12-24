// Zeitplan von VR-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ivr4-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  // Nur die drei Ruhepausen aus dem Konzept: Die Stimme läuft sonst ungeschnitten durch.
  [
    ['of dimension one.', 1.6],
    ['This is the dimension formula.', 1.6],
    ['The decomposition is unique.', 1.6],
  ],
  'VR-V4',
);
const {W, WE} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;

export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.4,
  reveal: 3.3,
  tilt: 3.9,

  // S1
  zwei: W('Two planes through'),
  unsereE: W('our plane E'),
  bodenW: W('and the floor W'),
  z0: W('that is, all vectors'),
  // S2
  wo: W('Where do they meet'),
  aufBoden: W('On the floor, Z'),
  inE: W('and in E, Z is'),
  beides: W('Both hold at once'),
  gerade: W('That is the line'),
  punkt: W('through the point one, minus one'),
  schnitt: W('The intersection of E and W'),
  dim1: W('a subspace of dimension one'),
  // S3
  erreicht: W('Can we reach every point'),
  nimm: W('Take V equal'),
  hoehe: W('In E we can get to'),
  p145: W('to the point one, four, five'),
  waag: W('From there, only'),
  w020: W('zero, minus two, zero'),
  liegenW: W('and horizontal vectors lie in W'),
  alsoV: W('So V is a vector'),
  klappt: W('This works for every'),
  ganzer: W('E plus W is all of space'),
  // S4
  eindeutig: W('But this decomposition'),
  verschieben: W('We can slide the point'),
  passt: W('and the horizontal piece adjusts'),
  parallel: W('The line runs parallel'),
  gelben: W('to the yellow line'),
  beiden: W('Whatever lies in both'),
  s4End: WE('shifted back and forth between the two parts.'),
  // S5
  zaehlen: W("Let's count directions"),
  eZwei: W('E contributes two'),
  wZwei: W('and W also two'),
  vier: W('That would make four'),
  nurDrei: W('but space has only three'),
  doppelt: W('We counted the direction'),
  inBeiden: W('because it lies in both'),
  also: W('So: two plus two'),
  minus1: W('minus one equals three'),
  formel: W('This is the dimension formula'),
  // S6
  mehr: W('The formula tells us'),
  verschiedene: W('Two different planes'),
  schnittDim: W('Then their intersection'),
  dreht: W('However you turn'),
  trifft: W('it always meets the floor'),
  s6End: WE('in a line.'),
  // S7
  ersetzen: W("Now let's replace"),
  durchstoesst: W('It pierces E'),
  nullvektor: W('so the intersection is just'),
  zerlegen: W('We decompose V once'),
  senkrecht: W('From V we go straight'),
  p123: W('at the point one, two, three'),
  saeule: W('the tip of the column'),
  rest: W('The rest, zero, zero, two'),
  nichts: W('This time there is nothing'),
  genauEinmal: W('because the vertical'),
  eindeutigJa: W('The decomposition is unique'),
  direkt: W('Because the intersection is only'),
  r3: W('R three is the direct sum'),
  formel2: W('and the formula gives'),
  // S8
  s8: W('So the intersection decides'),
  zweierlei: W('two things'),
  voiceEnd: TL.voiceEnd,
};

export const TAKE = T.s8 - 0.2;
export const OUTRO = T.voiceEnd + 3.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
