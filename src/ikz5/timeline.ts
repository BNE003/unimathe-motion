// Zeitplan von KZ-V5. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ikz5-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ["This is de Moivre's formula.", 1.4],
    ['of an equilateral triangle.', 1.4],
    ['so eight I.', 1.4],
  ],
  'KZ-V5',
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
  multi: W('Multiplying means rotating'),
  was: W('What happens if'),
  nimm: W('Take one plus I'),
  jede: W('Every multiplication rotates'),
  spirale: W('The point runs outwards'),
  k2: W('two I, minus two'),
  k3: W('minus two plus two I'),
  k4: W('minus four, and so on'),
  weiter: W('and so on'),
  acht: W('After eight steps'),
  hoch8: W('One plus I to the eight'),
  ohne: W('Without the polar'),
  allg: W('In general, taking'),
  moivre: W("This is de Moivre's"),
  rueck: W('Now backwards'),
  welche: W('Which numbers give'),
  laenge: W('The length has to be one'),
  dreimal: W('And three times the angle'),
  null: W('Zero degrees works'),
  h120: W('But so do one'),
  h240: W('And two hundred and forty'),
  drei: W('Three solutions, the corners'),
  soGeht: W('It works like this'),
  heissen: W('The solutions of Z to the N'),
  genauN: W('There are exactly N'),
  vier: W('For N equal to four'),
  auch: W('Every other number'),
  z38: W('Z cubed equals eight I'),
  laenge2: W('the length has to be two'),
  winkel: W('The angle of eight I'),
  schritte: W('From there, it continues'),
  eine: W('One of the three'),
  tats: W('Indeed, minus two I'),
  damit: W("With this, Bombelli's"),
  kubik: W('The number two plus eleven I has'),
  ebenso: W('The same goes for'),
  addiert: W('If you add each'),
  heraus: W('The results are four'),
  genau: W('These are exactly the three'),
  schluss: W('Taking powers means'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
