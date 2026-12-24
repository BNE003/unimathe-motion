// Zeitplan von IR-V5. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iir5-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['the rectangle.', 1.2],
    ['minus x plus C.', 1.3],
    ['you can integrate.', 1.3],
  ],
  'IR-V5',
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
  prod: W('For products, there'),
  xx: W('The integral of x times x'),
  viertel: W('But the product of the'),
  wie: W('As with differentiating'),
  zeichne: W('Draw the curve'),
  rechteck: W('The rectangle up'),
  teilt: W('The curve divides'),
  links: W('The left one is'),
  yachse: W('Seen from the y axis'),
  bleibt: W('For the area we'),
  das: W('This is integration'),
  rminus: W('Rectangle minus the other'),
  mitu: W('With u equal'),
  kunst: W('The art lies'),
  beim: W('For the integral of x times E'),
  eins: W('It becomes one'),
  anders: W('The other way round'),
  regel: W('The rule: u'),
  manch: W('Sometimes the original'),
  kreis: W('That is not a circle'),
  schluss: W('Integration by parts is the'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
