// Zeitplan von IR-V5. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iir5-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['dem Rechteck.', 1.2],
    ['minus x plus C.', 1.3],
    ['integrieren lassen.', 1.3],
  ],
  'IR-V5',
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
  prod: W('Für Produkte gibt'),
  xx: W('Das Integral von x mal x'),
  viertel: W('Das Produkt der'),
  wie: W('Wie beim Ableiten'),
  zeichne: W('Zeichne die Kurve'),
  rechteck: W('Das Rechteck bis'),
  teilt: W('Die Kurve teilt'),
  links: W('Die linke ist'),
  yachse: W('Von der y-Achse'),
  bleibt: W('Für die gesuchte'),
  das: W('Das ist partielle'),
  rminus: W('Rechteck minus die andere'),
  mitu: W('Mit u gleich'),
  kunst: W('Die Kunst ist'),
  beim: W('Beim Integral von x mal E'),
  eins: W('Es wird zu'),
  anders: W('Andersherum entsteht'),
  regel: W('Die Regel: u'),
  manch: W('Manchmal kommt das'),
  kreis: W('Das ist kein Kreis'),
  schluss: W('Partielle Integration ist die'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
