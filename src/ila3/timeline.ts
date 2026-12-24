// Zeitplan von LA-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ila3-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['everything that disappears.', 1.4],
    ['The image is the whole plane.', 1.4],
    ['it holds for every linear map.', 1.4],
  ],
  'LA-V3',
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
  abb: W('This map sends'),
  drei: W('Three numbers go'),
  boden: W('We show the plane'),
  alle: W("Let's map all points"),
  sinkt: W('The cloud of points'),
  schrumpfen: W('And you notice something'),
  kern: W('Look at the line'),
  null: W('Every one of its points'),
  rechne: W('Check it'),
  istKern: W('This line is the kernel'),
  parallele: W('Every parallel to the kernel'),
  differenz: W('Two points have the same'),
  ankommt: W('And what arrives?'),
  bilder: W('The images of the three'),
  schon: W('The first and the last'),
  spannen: W('They span the whole'),
  ganze: W('The image is the whole'),
  zaehlen: W("Let's count directions"),
  raum: W('Space has three'),
  eine: W('One disappears in the kernel'),
  summe: W('One plus two is three'),
  satz: W('This is the rank-nullity'),
  darum: W("That's why a linear"),
  injektiv: W('A linear map is injective'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
