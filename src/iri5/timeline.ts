// Zeitplan von RI-V5. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iri5-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['passes the test.', 1.4],
    ['although the result is wrong.', 1.4],
    ['The swapped digits fail it.', 1.4],
  ],
  'RI-V5',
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
  stimmt: W('Is this right'),
  nach: W('Recalculating takes'),
  schneller: W('It is faster to'),
  rest9: W('The remainder on division by nine'),
  so: W('Such a map between'),
  r1: W('One thousand two hundred and thirty-four leaves'),
  r8: W('five thousand six hundred and seventy-eight the remainder'),
  exe: W('One times eight is eight'),
  und: W('And the alleged result'),
  beide: W('Both ways lead'),
  aber: W('But how do you find'),
  ausd: W('From the last video'),
  auf9: W('On the clock with nine hours, ten'),
  jede: W('Every power of ten'),
  derR: W('The remainder of a number is'),
  haette: W('If we had got'),
  sieben: W('Seven is not eight'),
  diese: W('This calculation is definitely'),
  vorsicht: W('Be careful in the other'),
  dreher: W('The swapped digits pass'),
  hier: W('Here the clock'),
  dort: W('There, ten is the same'),
  aus: W('The digit sum becomes'),
  richtige: W('The correct calculation passes'),
  faellt: W('The swapped digits fail'),
  daher: W('This is where the divisibility'),
  eine: W('A number is divisible by nine'),
  jedeR: W('Each of these rules'),
  schluss: W('A ring homomorphism calculates along'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
