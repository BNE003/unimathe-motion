// Zeitplan von GW-V5. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igw5-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['works in radians.', 1.4],
    ['tends to one half.', 1.4],
    ['Only the end counts.', 1.4],
  ],
  'GW-V5',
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
  rechner: W('A calculator'),
  null01: W('For zero point zero one'),
  sieht: W('It looks like'),
  kreis: W('On the unit circle'),
  drei: W('Three areas'),
  dreieck: W('the triangle under'),
  sektor: W('the circular sector'),
  gross: W('and the large triangle'),
  teilt: W('If you divide by'),
  wenn: W('When x goes to zero'),
  klemmt: W('Sine x over x is squeezed'),
  gilt: W('This only holds'),
  grad: W('If you measure'),
  deshalb: W("That's why analysis"),
  bedeutet: W('What does the result'),
  vergr: W('Magnify'),
  weiter: W('The further'),
  klein: W('For small x'),
  kos: W('Under the magnifying'),
  schmiegt: W('More precisely'),
  daraus: W('It follows that'),
  weit: W('And very far'),
  zehn: W('At x equals ten'),
  ueberholt: W('Still, E to the x'),
  quot: W('x to the ten over'),
  log: W('In the same way'),
  frueh: W('An early lead'),
  schluss: W('Near zero you compare'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
