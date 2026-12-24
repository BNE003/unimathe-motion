// Zeitplan von GW-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igw2-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['the lid or the floor.', 1.4],
    ["doesn't ask for more.", 1.4],
    ['in the same way.', 1.4],
  ],
  'GW-V2',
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
  folgen: W('For sequences, the opponent'),
  funk: W('For functions there'),
  spiel: W('So the game goes'),
  gegner: W('the opponent lays a horizontal'),
  du: W('You answer with'),
  gewinnst: W('You win if'),
  stelle: W('The point a itself'),
  kasten: W('Together, the strips'),
  gerade: W('First a line'),
  abst5: W('The distance to five'),
  waehlst: W('So you choose'),
  eps03: W('For epsilon equal to zero point three'),
  flach: W('A flatter line'),
  steil: W('The steeper'),
  kurve: W('Now a curve'),
  abst9: W('The distance to nine'),
  faktor: W('The second factor'),
  trick: W('The trick'),
  liegt: W('Then x lies'),
  reicht: W('So delta equal to epsilon over seven'),
  eps1: W('For epsilon equal to one'),
  wand: W('The right wall'),
  siebtel: W('One seventh is a'),
  sprung: W('And what if there'),
  betrag: W('The absolute value of x'),
  behaupt: W('If you claim'),
  egal: W('No matter how narrow'),
  links: W('to the left of zero'),
  anderes: W('For every other'),
  schluss: W('For every epsilon there'),
  erst: W('First comes'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
