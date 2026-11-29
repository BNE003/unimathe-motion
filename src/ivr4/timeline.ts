// Zeitplan von VR-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ivr4-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  // Nur die drei Ruhepausen aus dem Konzept: Die Stimme läuft sonst ungeschnitten durch.
  [
    ['der Dimension eins.', 1.6],
    ['Das ist die Dimensionsformel.', 1.6],
    ['Die Zerlegung ist eindeutig.', 1.6],
  ],
  'VR-V4',
);
const {W, WE} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;

export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.4,
  reveal: 3.3,
  tilt: 3.9,

  // S1
  zwei: W('Zwei Ebenen durch'),
  unsereE: W('unsere Ebene E'),
  bodenW: W('und der Boden W'),
  z0: W('also alle Vektoren'),
  // S2
  wo: W('Wo treffen sie sich'),
  aufBoden: W('Auf dem Boden ist'),
  inE: W('in E ist Z gleich'),
  beides: W('Beides zugleich'),
  gerade: W('Das ist die Gerade'),
  punkt: W('durch den Punkt eins, minus eins'),
  schnitt: W('Der Schnitt von E und W'),
  dim1: W('ein Untervektorraum der Dimension eins'),
  // S3
  erreicht: W('Erreicht man mit Vektoren'),
  nimm: W('Nimm V gleich'),
  hoehe: W('In E kommt man auf jede Höhe'),
  p145: W('zum Punkt eins, vier, fünf'),
  waag: W('Von dort fehlt nur noch'),
  w020: W('null, minus zwei, null'),
  liegenW: W('und waagerechte Vektoren liegen in W'),
  alsoV: W('Also ist V ein Vektor'),
  klappt: W('Das klappt mit jedem Punkt'),
  ganzer: W('E plus W ist der ganze Raum'),
  // S4
  eindeutig: W('Eindeutig ist diese Zerlegung aber nicht'),
  verschieben: W('Den Punkt in E kann man'),
  passt: W('und das waagerechte Stück passt'),
  parallel: W('Die Linie verläuft parallel'),
  gelben: W('zur gelben Schnittgeraden'),
  beiden: W('Was in beiden Ebenen liegt'),
  s4End: WE('hin und her schieben.'),
  // S5
  zaehlen: W('Zählen wir Richtungen'),
  eZwei: W('E bringt zwei mit'),
  wZwei: W('W ebenfalls zwei'),
  vier: W('Das wären vier'),
  nurDrei: W('aber der Raum hat nur drei'),
  doppelt: W('Die Richtung der Schnittgeraden haben wir doppelt'),
  inBeiden: W('denn sie liegt in beiden'),
  also: W('Also: zwei plus zwei'),
  minus1: W('minus eins gleich drei'),
  formel: W('Das ist die Dimensionsformel'),
  // S6
  mehr: W('Die Formel sagt noch mehr'),
  verschiedene: W('Zwei verschiedene Ebenen'),
  schnittDim: W('Dann hat ihr Schnitt'),
  dreht: W('Wie man die Ebene auch dreht'),
  trifft: W('Sie trifft den Boden immer'),
  s6End: WE('in einer Geraden.'),
  // S7
  ersetzen: W('Ersetzen wir den Boden'),
  durchstoesst: W('Sie durchstößt E'),
  nullvektor: W('der Schnitt besteht nur'),
  zerlegen: W('Wir zerlegen V noch einmal'),
  senkrecht: W('Von V gehen wir senkrecht'),
  p123: W('im Punkt eins, zwei, drei'),
  saeule: W('der Spitze der Säule'),
  rest: W('Der Rest, null, null, zwei'),
  nichts: W('Diesmal gibt es nichts zu verschieben'),
  genauEinmal: W('denn die Senkrechte trifft'),
  eindeutigJa: W('Die Zerlegung ist eindeutig'),
  direkt: W('Weil der Schnitt nur der Nullvektor'),
  r3: W('R drei ist die direkte Summe'),
  formel2: W('und die Formel liefert'),
  // S8
  s8: W('Der Schnitt entscheidet also'),
  zweierlei: W('zweierlei'),
  voiceEnd: TL.voiceEnd,
};

export const TAKE = T.s8 - 0.2;
export const OUTRO = T.voiceEnd + 3.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
