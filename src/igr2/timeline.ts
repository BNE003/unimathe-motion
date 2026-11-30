// Zeitplan von GR-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igr2-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['wieder genau in ihren Umriss passt.', 1.4],
    ['Reihenfolge nicht egal.', 1.4],
    ['allein keine Gruppe.', 1.4],
  ],
  'GR-V2',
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
  hier: W('Hier ist das Dreieck'),
  vorne: W('Vorne ist sie'),
  ecken: W('an den Ecken'),
  sym: W('Eine Symmetrie bewegt'),
  dreh: W('Die Drehung R dreht'),
  ecke: W('Die Ecke oben wandert'),
  nach3: W('Nach drei Drehungen'),
  spieg: W('Und die Spiegelung S'),
  ebene: W('In der Ebene tauscht'),
  raum: W('Im Raum ist sie'),
  wend: W('Man wendet die Platte'),
  obere: W('Die obere Ecke bleibt'),
  rueck: W('jetzt liegt die Rückseite'),
  damit: W('Damit können wir'),
  ecke1: W('Die Ecke eins hat'),
  dreimal: W('Drei mal zwei'),
  reihen: W('Jetzt die Reihenfolge'),
  snr: W('S nach R heißt'),
  gel: W('Gelesen wird von rechts'),
  oben3: W('Oben steht danach'),
  erstw: W('Erst wenden, dann drehen ergibt'),
  zwei: W('Zwei verschiedene Lagen'),
  inDieser: W('In dieser Gruppe'),
  warum: W('Warum? Nach dem Wenden'),
  hinten: W('Und von hinten läuft'),
  deshalb: W('Deshalb ist erst wenden'),
  seiten: W('Für die Seiten gilt'),
  zweiD: W('Zwei Drehungen lassen'),
  zweimalW: W('Zweimal wenden auch'),
  nur: W('Nur ein einzelnes Wenden'),
  desh2: W('Deshalb bilden die Wendungen'),
  wie: W('Wie macht man R nach S'),
  morgens: W('Morgens zieht man'),
  abends: W('Abends zieht man'),
  hier2: W('Hier genauso'),
  zuerst: W('Zuerst wird die Drehung'),
  wer: W('Wer zuerst zurückwendet'),
  inv: W('Das Inverse von A nach B'),
  schluss: W('Bei Bewegungen zählt'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
