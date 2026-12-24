// Zeitplan von VR-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from './voiceTimeline';

export const VOICE = 'voice/ivr2-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  // Nur die drei Ruhepausen aus dem Konzept: Die Stimme läuft sonst ungeschnitten durch.
  [
    ['the height is zero.', 1.6],
    ['made of columns.', 1.6],
    ['the equation demands.', 1.6],
  ],
  'VR-V2',
);
const {W, WE} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;

export const T = {
  // S0 Titel
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.4,
  reveal: 3.3, // Bühne wächst aus dem Ursprung
  tilt: 3.9, // Kamera kippt aus der Draufsicht

  // S1 Raum
  gleichung: W('as an equation'),
  zxy: W('Z equals X plus Y'),
  boden: W('The floor is'),
  zAxis: W('and the Z-axis'),

  // S2 Säulen
  regel: W('The equation is a rule'),
  jedem: W('Above every point'),
  c12: W('So above one, two'),
  c12h: W('at height three'),
  c1m: W('Above one, minus one'),
  c1mh: W('at height zero'),
  beruehrt: W('there the plane touches'),
  neg: W('And where X plus Y is negative'),
  negEnd: WE('below the floor.'),
  spitzen: W('The tips of all'),
  ursprung: W('It passes through the origin'),
  null0: W('because above zero, zero'),
  orbit: WE('the height is zero.') + 0.1,

  // S3 Weben
  zweite: W('Now the second description'),
  pfeile: W('We take just two'),
  b1: W('B one with the'),
  b1e: W('one, zero, one'),
  b2: W('and B two with'),
  b2e: W('zero, one, one'),
  bauen: W('And we build with them'),
  skal: W('scaling and adding'),
  gitter: W('With integer'),
  knoten: W('grid of nodes'),
  reell: W('If we allow all real'),
  flaeche: W('into a surface'),
  spann: W('That is the span'),
  deckung: W('And this surface lies'),
  deckungJetzt: W('exactly on the plane'),

  // S4 Schatten
  warum: W('Why does it fit'),
  schatten: W('Look at the shadow'),
  step1: W('One step with B one'),
  step1x: W('in the X-direction'),
  step1z: W('and lifts the point'),
  step2: W('One step with B two'),
  step2y: W('in the Y-direction'),
  step2z: W('and lifts it by one'),
  fuer: W('For one times B one'),
  zweimal: W('two times B two'),
  bei12: W('the shadow is at one, two'),
  hoehe3: W('and the height is one plus two'),
  also3: W('so three'),
  koeff: W('The coefficients are exactly'),
  bodenk: W('the floor coordinates'),
  summe: W('and the height is automatically'),
  verlangt: W('That is just what'),

  // S5 Nicht erreichbar
  p111: W('The point one, one, one, however'),
  nicht: W('cannot be reached'),
  sch11: W('Its shadow is at one, one'),
  beide1: W('so both coefficients'),
  hoehe2: W('But they give height'),
  einheit: W('The point lies one unit'),
  anderes: W('and there is no other pair'),

  // S6 Verschobene Ebene
  senken: W('If we lower the whole'),
  gEntsteht: W('we get G'),
  liegt: W('The point one, one, one now'),
  ursprungNicht: W('but the origin no longer'),
  weben: W('And G cannot'),
  nullMal: W('zero times every arrow'),
  jederSpann: W('so every span'),
  s6End: WE('every span contains the origin.'),

  // S7 Zwei Beschreibungen
  s7: W('One plane, two descriptions'),
  prueft: W('The equation checks'),
  baut: W('The span tells'),
  dieselbe: W('That both really'),
  beweis: W('as a proof'),
  voiceEnd: TL.voiceEnd,
};

export const TAKE = T.voiceEnd + 0.4; // Merksatz
export const OUTRO = TAKE + 4.6; // Markenfläche „Weiter: der Beweis“
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
