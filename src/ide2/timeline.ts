// Zeitplan von DE-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ide2-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['so the sign changes.', 1.4],
    ['three times five thirds, so five.', 1.4],
    ['you multiply along the diagonal.', 1.4],
  ],
  'DE-V2',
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
  frage: W('How do you calculate'),
  regeln: W('We write down three rules'),
  eins: W('First, the unit square'),
  zwei: W('Second: if you stretch'),
  schieb: W('And if you shift a column'),
  drittens: W('Third: if both'),
  vertausch: W('And if you swap the columns'),
  rechnen: W('With these rules, we calculate'),
  schiebe: W('We shift the second column'),
  wird: W('One, two becomes'),
  senkrecht: W('Now the second column'),
  erste: W('We also shift the first'),
  rechteck: W('The parallelogram has become a rectangle'),
  flaeche: W('Its area is three times'),
  gauss: W('This is exactly how Gaussian'),
  genuegen: W('So three rules are enough'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
