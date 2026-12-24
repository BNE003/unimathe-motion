// Zeitplan von EW-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';
import {prog} from '../ds/motion';

export const VOICE = 'voice/iew2-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['Its determinant must be zero.', 1.4],
    ['for the eigenvalue one.', 1.4],
    ['the direction one, one disappears.', 1.4],
  ],
  'EW-V2',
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
  auge: W('You can rarely find'),
  bringt: W('If we bring everything'),
  steht: W('we get'),
  muss: W('So the matrix A minus lambda I must'),
  quetscht: W('It can only do that'),
  detNull: W('Its determinant must'),
  schauen: W("Let's watch"),
  links: W('On the left you see'),
  rechts: W('on the right its determinant'),
  null: W('For lambda equal to zero'),
  wachsen: W('Now we let lambda'),
  flacher: W('The parallelogram gets'),
  eins: W('At lambda equal to one'),
  richtung: W('And the direction minus'),
  genau: W('This is exactly our'),
  danach: W('After that, the determinant'),
  zwei: W('At lambda equal to two'),
  drei: W('At lambda equal to three'),
  diesmal: W('and this time the direction'),
  parabel: W('On the right, a parabola'),
  polynom: W('the characteristic polynomial'),
  nullst: W('Its zeros'),
  kern: W('And what A minus lambda I sends'),
  voiceEnd: TL.voiceEnd,
};
// λ im Lauf des Videos
export const lamAt = (t: number) => {
  const pre = prog(t, T.quetscht + 0.2, 1.4) - prog(t, T.detNull + 0.9, 1.2); // kurze Vorschau: einmal zusammenklappen
  if (t < T.schauen) return pre;
  return (
    prog(t, T.wachsen + 0.3, T.eins + 0.4 - (T.wachsen + 0.3)) +
    prog(t, T.danach, T.zwei + 0.4 - T.danach) +
    prog(t, T.drei - 1.0, 1.6) +
    prog(t, T.parabel + 0.3, 1.6)
  );
};
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
