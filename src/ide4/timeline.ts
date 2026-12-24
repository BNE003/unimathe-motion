// Zeitplan von DE-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ide4-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['In the end, it has area six.', 1.4],
    ['one half, the reciprocal.', 1.4],
    ['four times the determinant of A.', 1.4],
  ],
  'DE-V4',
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
  zwei: W('Two maps'),
  frage: W('What happens if we first'),
  bQ: W('B turns the unit square'),
  aS: W('A stretches everything'),
  ende: W('In the end, it has area six'),
  formel: W('So the determinant of A times B is'),
  egal: W('Area factors are multiplied'),
  mehr: W('More follows from'),
  inverse: W('The inverse of A has'),
  halb: W('Its determinant is one half'),
  falle: W('And here is a trap'),
  beide: W('if you double the whole matrix'),
  vier: W('its area is four'),
  regel: W('So in the plane, the determinant'),
  gitter: W('Finally, the area factor'),
  basis: W("That's why the same map"),
  merke: W('Remember: for products'),
  summen: W('For sums, this is not true'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
