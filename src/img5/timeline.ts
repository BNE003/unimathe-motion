// Zeitplan von MG-V5. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/img5-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['spaced three apart.', 1.4],
    ['give an equivalence relation.', 1.6],
    ['without gaps and without overlaps.', 1.4],
  ],
  'MG-V5',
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
  rel: W('A relation says'),
  punkte: W('Like a mapping, it can'),
  gleich: W('Equality on the integers'),
  kleiner: W('Less than or equal is everything'),
  drei: W('Now we take this relation'),
  streifen: W('In the grid, stripes'),
  eigen: W('Three properties make'),
  reflexiv: W('Reflexive:'),
  symm: W('Symmetric:'),
  nicht: W('For less than or equal, this is not'),
  trans: W('Transitive:'),
  aequiv: W('All three together'),
  spalte: W('Now read off a column'),
  null: W('The column above zero'),
  dreiS: W('The column above three'),
  nurdrei: W('There are only three different'),
  klassen: W('These are the three equivalence'),
  zerlegen: W('They partition the integers'),
  gegen: W('How important transitivity'),
  nachbar: W("Let's call two numbers neighbours"),
  nulleins: W('Zero is a neighbour'),
  ueber: W('The groups overlap'),
  wickeln: W('Finally, we wind'),
  punkt: W('Every class falls onto'),
  objekte: W('Infinitely many numbers'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
