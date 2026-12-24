// Zeitplan von LG-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ilg2-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['It stays empty.', 1.4],
    ['Implication means subset.', 1.4],
    ['That is an equivalence.', 1.4],
  ],
  'LG-V2',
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
  satz: W('If a number is divisible by four'),
  wahr: W('This theorem is true'),
  pruefen: W("Let's check it"),
  vier: W('Four, eight and twelve'),
  zwei: W('Two, six and ten'),
  ungerade: W('The odd numbers'),
  zeile: W('And the row divisible by four'),
  leer: W('It stays empty'),
  einzige: W('Exactly this row'),
  verspricht: W('About numbers that are not'),
  halten: W('So six and three'),
  wuerden: W('If we called the implication'),
  darum: W("That's why A implies"),
  menge: W('In the set picture'),
  kreis: W('The circle A lies'),
  teil: W('Implication means subset'),
  ablesen: W('Now everything can be'),
  ausserhalb: W('Whatever lies outside of B'),
  nie: W('An odd number is never'),
  kontra: W('This is the contrapositive'),
  umkehr: W('The converse, however'),
  sechsW: W('and six disproves'),
  hinr: W('So being divisible by four is'),
  notw: W('Being even is necessary'),
  liegen: W('If the two circles'),
  aequi: W('That is an equivalence'),
  vern: W('And the negation'),
  bewohner: W('If you want to disprove'),
  keine: W('So the negation of an implication'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
