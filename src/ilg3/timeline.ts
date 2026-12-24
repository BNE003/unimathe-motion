// Zeitplan von LG-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ilg3-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['every column has a point.', 1.4],
    ['a different statement.', 1.4],
    ['greater than every X.', 1.4],
  ],
  'LG-V3',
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
  quant: W('With quantifiers, we'),
  spiel: W('Read them as a game'),
  gegner: W('For for all, your'),
  reihen: W('The choices are made in the order'),
  hier: W('Here are four locks'),
  punkt: W('A point in the grid means'),
  zujedem: W('For every lock there is'),
  zeigt: W('The opponent points'),
  gelingt: W('This always works'),
  tausch: W('Now we swap'),
  esgibt: W('There is a key that fits'),
  zuerst: W('Now you have to choose'),
  sucht: W('Then the opponent looks'),
  keine: W('Here, no row is full'),
  dieselben: W('The same symbols'),
  general: W('Only a master key'),
  mitihr: W('With it, every column'),
  aus: W('So from there exists, for all'),
  umgekehrt: W('But not the other way'),
  reell: W('The same over the real'),
  ygx: W('Y greater than X is'),
  senk: W('Every vertical line'),
  waag: W('But no horizontal'),
  vern: W('And the negation?'),
  tauscht: W('It swaps the roles'),
  nichtjede: W('Not every column has'),
  ausfa: W('For all becomes'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
