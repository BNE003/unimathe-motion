// Zeitplan von DR-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/idr2-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ["that doesn't count.", 1.4],
    ['times inner derivative.', 1.4],
    ['not E.', 1.4],
  ],
  'DR-V2',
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
  warum: W('Why is the'),
  probe: W('A test: x times'),
  produkt: W('The product of the'),
  falsch: W('Wrong.'),
  stell: W('Picture u times'),
  wachsen: W('If both sides grow'),
  streifen: W('a strip of'),
  streifen2: W('a strip of', 1),
  ecke: W('and a tiny'),
  teilt: W('If you divide by'),
  ustrich: W('u prime times'),
  eck: W('The corner piece is'),
  genau: W('And this very'),
  ketten: W('Now compositions'),
  danach: W('After that, f stretches'),
  zwei: W('Two stretches in'),
  regel: W('This is the chain rule'),
  sinus: W('An example: sine of'),
  innere: W('The inner function'),
  abl: W('The derivative is two'),
  ehoch: W('And E to'),
  aeussere: W('The outer function'),
  beiX: W('So at x equals one'),
  schluss: W('For a product, both'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
