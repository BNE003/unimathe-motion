// Zeitplan von IR-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iir2-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['of the absolute value.', 1.3],
    ['in differential calculus.', 1.3],
    ['seven four seven.', 1.4],
  ],
  'IR-V2',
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
  auf: W('A lift goes up'),
  sinus: W('Its velocity is'),
  unter: W('The strips below'),
  von: W('From zero to pi'),
  vonpi: W('from pi to'),
  ganze: W('Over the whole'),
  keine: W('That is not a'),
  gefahren: W('It has travelled'),
  wer: W('If you are looking'),
  selbst: W('The integral itself'),
  mittel: W('Now a different'),
  stell: W('Imagine the area'),
  setz: W('Let it settle'),
  berg: W('The hill in'),
  hoehe: W('Its height is'),
  stetig: W('Because the sine'),
  dass: W('The same picture gives'),
  liegt: W('E to the minus x'),
  also: W('So the integral'),
  ausr: W("You can't calculate"),
  schluss: W('The integral counts every'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
