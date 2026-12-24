// Zeitplan von LA-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ila2-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['which is four, two.', 1.4],
    ['determine the entire map.', 1.4],
    ['building plan from the basis.', 1.4],
  ],
  'LA-V2',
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
  gegeben: W('Suppose we know only'),
  b1: W('The arrow B one'),
  b2: W('And the arrow B two'),
  frage: W('Where does any other'),
  v: W("Let's take V equal"),
  bauen: W('We can build it from'),
  schraeg: W('In the slanted grid'),
  linear: W('Because the map is linear'),
  zweimal: W('Two times B one becomes'),
  landet: W('So V lands at'),
  jeder: W('And this works for every'),
  wandert: W('The whole slanted grid moves'),
  zwei: W('Two arrows determine'),
  matrix: W('This also gives us'),
  e1: W('E one is one half'),
  e2: W('E two is one half'),
  spalten: W('These are the columns'),
  frei: W('By the way, you may'),
  genau: W('For every choice there is'),
  merkt: W('So a linear map only'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
