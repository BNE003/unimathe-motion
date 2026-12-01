// Zeitplan von DR-V6. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/idr6-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['kaum zu unterscheiden sind.', 1.4],
    ['rechnen Taschenrechner.', 1.4],
    ['die Funktion selbst.', 1.4],
  ],
  'DR-V6',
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
  tang: W('Die Tangente stimmt'),
  was: W('Was, wenn man'),
  poly: W('Ein Polynom zweiten'),
  taylor: W('Das sind Taylor-Polynome'),
  sinus: W('Für den Sinus bei'),
  daraus: W('Daraus wird'),
  schau: W('Schau auf die'),
  gerade: W('Die Gerade folgt'),
  dritt: W('Das Polynom dritten'),
  jeder: W('Jeder neue Summand'),
  wie: W('Wie gut ist'),
  beiX: W('Bei x gleich'),
  liefert: W('Die Gerade liefert'),
  stufe: W('Jede Stufe macht'),
  ehoch: W('Bei E hoch'),
  tpoly: W('Das Taylor-Polynom ist'),
  unendl: W('Mit unendlich vielen'),
  schluss: W('Die Tangente kopiert'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
