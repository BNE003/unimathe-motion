// Zeitplan von IR-V6. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iir6-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['without bound.', 1.2],
    ['not at all.', 1.3],
    ['the integral diverges.', 1.4],
  ],
  'IR-V6',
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
  flaeche: W('The area under one'),
  kann: W('Can it still'),
  integ: W('Integrate up to'),
  zehn: W('At b equal to ten'),
  hundert: W('at a hundred, zero'),
  grenz: W('The limit is'),
  unend: W('Infinitely long, but'),
  einsx: W('One over x looks'),
  log: W('But the area up to b'),
  h2: W('at a hundred approximately'),
  mio: W('at a million'),
  klein: W('A small difference'),
  reihen: W('The series from'),
  rechteck: W('Rectangles with'),
  treppe2: W('The staircase one'),
  gemein: W('Integral and series'),
  null: W('At zero, the rule'),
  wurzel: W('One over root'),
  trotz: W('the area between zero and one is still'),
  bei2: W('For one over x squared, it'),
  falle: W('And a trap'),
  neg: W('A negative area'),
  pol: W('There is a pole'),
  beide: W('Both halves are'),
  schluss: W('An improper integral'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
