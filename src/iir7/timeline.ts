// Zeitplan von IR-V7. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iir7-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['become narrower.', 1.2],
    ['in one line.', 1.3],
    ['joules.', 1.3],
    ['populations.', 1.2],
  ],
  'IR-V7',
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
  ein: W('An integral adds'),
  muster: W('The pattern is'),
  zerlege: W('split into small'),
  naehere: W('approximate each'),
  summ: W('add up, and'),
  lass: W('and let the'),
  kugel: W('A ball with'),
  schneide: W('cut it into'),
  scheibe: W('The disc at'),
  vol: W('its volume is'),
  alle: W('All the discs together'),
  zwischen: W('The area between'),
  jeder: W('every strip reaches'),
  sechstel: W('Between x and'),
  egal: W('no matter where the'),
  feder: W('A spring'),
  stueck: W('On every small'),
  zus: W('Altogether one half'),
  newton: W('For a hundred newtons'),
  stein: W('And the stone'),
  geschw: W('Its velocity is'),
  ort: W('The position is'),
  bestand: W('Amount equals initial amount'),
  alltag: W('This is the fundamental'),
  schluss: W('Area, volume, work'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
