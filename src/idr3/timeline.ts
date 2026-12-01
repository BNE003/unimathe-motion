// Zeitplan von DR-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/idr3-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['kein Extremum.', 1.4],
    ['ein Wendepunkt.', 1.4],
    ['ohne Wendepunkt.', 1.4],
  ],
  'DR-V3',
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
  fahr: W('Fahr mit einem'),
  links: W('Links ist sie'),
  traegt: W('Trägt man diese'),
  wo: W('Wo die Ableitung positiv'),
  nullst: W('An den Nullstellen'),
  mEins: W('Bei minus eins wechselt'),
  tief: W('ein Tiefpunkt'),
  aber: W('Aber eine waagerechte'),
  x3: W('x hoch drei hat'),
  abl3: W('Die Ableitung drei'),
  ohne: W('Ohne Vorzeichenwechsel'),
  zweite: W('Die zweite Ableitung misst'),
  fahrrad: W('Stell dir vor'),
  neg: W('Wo die zweite Ableitung negativ'),
  pos: W('Wo sie positiv'),
  sechs: W('Bei x hoch drei minus drei x ist'),
  linksVon: W('Links von null'),
  urspr: W('Im Ursprung'),
  x4: W('x hoch vier'),
  schluss: W('Die erste Ableitung'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
