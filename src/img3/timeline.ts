// Zeitplan von MG-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/img3-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['one and three not at all.', 1.4],
    ['in every column there is exactly one point.', 1.6],
    ['the square root function.', 1.4],
  ],
  'MG-V3',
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
  def: W('A mapping from A to B'),
  pfeil: W('In the arrow diagram'),
  fehlt: W('If an element has no arrow'),
  zwei: W('If two arrows start'),
  rechts: W('On the right, however'),
  getroffen: W('Two is hit twice'),
  drehen: W('Now we turn B upwards'),
  gitter: W('and between them'),
  punkt: W('Every arrow becomes a point'),
  einszwei: W('The arrow from one to two'),
  regel: W('The rule for a mapping'),
  unendlich: W('This also works with'),
  parabel: W('The points of X squared'),
  hyper: W('For one over X'),
  null: W('It only becomes a mapping'),
  liegend: W('And for the parabola lying'),
  obere: W('Only the upper half'),
  bild: W('The grid also shows image'),
  spalten: W('For the image, you choose'),
  urbild: W('For the preimage, you go'),
  vier: W('The preimage of four'),
  minus: W('The preimage of minus one'),
  immer: W('So a preimage always'),
  fazit: W('So the columns tell'),
  naechst: W('What the rows reveal'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
