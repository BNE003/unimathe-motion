// Zeitplan von IR-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iir4-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['to the area?', 1.2],
    ['in front of the integral.', 1.3],
    ['to the old axis.', 1.4],
  ],
  'IR-V4',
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
  kette: W('The chain rule says'),
  rueck: W('Read backwards'),
  wer: W('If you spot the inner'),
  aber: W('But what happens'),
  nimm: W('Take the integral'),
  setze: W('and set u'),
  streifen: W('A strip at'),
  breite: W('Its width is'),
  du: W('d u equals two'),
  hoehe: W('Its height becomes'),
  links: W('On the left, the'),
  jeder: W('Every strip keeps'),
  das: W('the integral of E to the u'),
  keine: W('is not just'),
  fehlt: W('If the factor'),
  eallein: W('E to the x squared alone'),
  konst: W('A constant factor'),
  grenz: W('The limits move'),
  beim: W('For the integral of'),
  lauft: W('u runs from'),
  hund: W('is a hundred and fifty'),
  wer2: W('If you put the old'),
  falsch: W('Wrong, because'),
  schluss: W('Substitution is the'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
