// Zeitplan von RI-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iri3-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['wird nie getroffen.', 1.4],
    ['weder Einheit noch Nullteiler.', 1.4],
    ['lässt sich hier umkehren.', 1.4],
  ],
  'RI-V3',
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
  m5: W('Mal fünf spiegelt die Uhr mit'),
  ruck: W('Diese Bewegung lässt sich'),
  fxf: W('Fünf mal fünf ist'),
  m2: W('Mal zwei dagegen'),
  bei2: W('Bei der Zwei kommen'),
  wohin: W('Wohin sollte'),
  nie: W('Und die Eins wird nie'),
  einheit: W('Ein Element A, bei dem'),
  genuegt: W('Dafür genügt es'),
  istAB: W('Ist A mal B gleich eins'),
  uhr: W('Auf einer Uhr hängen'),
  sechs: W('Sechs Stunden schicken'),
  faellt: W('Fällt kein Pfeil'),
  deshalb: W('Deshalb ist auf einer Uhr'),
  gerade: W('Auf der Zahlengeraden geht'),
  m2z: W('Mal zwei lässt dort'),
  zwei: W('Die Zwei ist in den ganzen'),
  welche: W('Welche Zahlen sind auf der Uhr'),
  trifft: W('Mal A trifft genau'),
  vielf: W('Das sind die Vielfachen'),
  eins1: W('Die Eins ist nur dabei'),
  einh: W('Die Einheiten sind also'),
  was: W('Was dort die ganze Uhr'),
  inv: W('Das Inverse liegt'),
  mit7: W('Mit Schrittweite sieben'),
  sxs: W('Sieben mal sieben ist'),
  gross: W('Bei großen Uhren'),
  gruppe: W('Die Einheiten bilden eine Gruppe'),
  zwei2: W('Zwei umkehrbare Bewegungen'),
  u7: W('Auf der Uhr mit sieben Stunden ist'),
  teilen: W('Dort kann man durch alles'),
  koerper: W('So ein Ring heißt Körper'),
  schluss: W('Bei einer Einheit lässt sich'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
