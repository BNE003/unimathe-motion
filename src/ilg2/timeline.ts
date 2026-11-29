// Zeitplan von LG-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ilg2-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['Sie bleibt leer.', 1.4],
    ['Implikation heißt Teilmenge.', 1.4],
    ['Das ist eine Äquivalenz.', 1.4],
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
  satz: W('Wenn eine Zahl durch vier'),
  wahr: W('Dieser Satz ist wahr'),
  pruefen: W('Prüfen wir ihn'),
  vier: W('Vier, acht und zwölf'),
  zwei: W('Zwei, sechs und zehn'),
  ungerade: W('Die ungeraden Zahlen'),
  zeile: W('Und die Zeile durch vier'),
  leer: W('Sie bleibt leer'),
  einzige: W('Genau diese Zeile'),
  verspricht: W('Über Zahlen, die nicht'),
  halten: W('Die Sechs und die Drei'),
  wuerden: W('Würden wir die Implikation'),
  darum: W('Darum ist A impliziert'),
  menge: W('Im Mengenbild'),
  kreis: W('Der Kreis A liegt'),
  teil: W('Implikation heißt Teilmenge'),
  ablesen: W('Jetzt lässt sich alles'),
  ausserhalb: W('Was außerhalb von B'),
  nie: W('Eine ungerade Zahl ist nie'),
  kontra: W('Das ist die Kontraposition'),
  umkehr: W('Die Umkehrung dagegen'),
  sechsW: W('und die Sechs widerlegt'),
  hinr: W('Durch vier teilbar ist also'),
  notw: W('Gerade zu sein ist notwendig'),
  liegen: W('Liegen beide Kreise'),
  aequi: W('Das ist eine Äquivalenz'),
  vern: W('Und die Verneinung'),
  bewohner: W('Wer eine Implikation widerlegen'),
  keine: W('Die Verneinung einer Implikation ist'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
