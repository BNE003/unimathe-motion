// Zeitplan von RI-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iri4-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['ten has been substituted.', 1.4],
    ['only without carries.', 0.8],
    ['The remainder is the value.', 1.4],
  ],
  'RI-V4',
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
  elf: W('Eleven to the three is'),
  schreib: W('Write the place values'),
  ersetze: W('Now replace ten'),
  heraus: W('The result is X to'),
  genau: W('and that is exactly X plus one'),
  eine: W('A number in the decimal'),
  mult: W('Multiplying works'),
  zwoelf: W('Twelve times thirteen in a rectangle'),
  zus: W('altogether one hundred'),
  mitX: W('With X instead of ten'),
  gleich: W('The same digits'),
  sieb: W('For seventeen times'),
  erst: W('Only when ten is substituted'),
  ohne: W('Polynomials calculate like numbers, only'),
  grad: W('Instead of the number'),
  div: W('There is also division'),
  e1331: W('One thousand three hundred and thirty-one divided'),
  pdiv: W('Polynomial division by'),
  rest: W('For numbers, the remainder'),
  teilt: W('If you divide by X minus A'),
  bekannt: W('And it is a familiar'),
  dieses: W('This polynomial divided'),
  setzt: W('If you substitute four'),
  beim: W('When four is substituted'),
  wert: W('The remainder is the value'),
  null: W('So at a root'),
  unser: W('Our polynomial has'),
  jede: W('Each one splits off'),
  deshalb: W("That's why a non-zero"),
  nur: W('But this only holds'),
  uhr: W('On the clock with six hours'),
  dort: W('There, a product'),
  schluss: W('Polynomials calculate like numbers without'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
