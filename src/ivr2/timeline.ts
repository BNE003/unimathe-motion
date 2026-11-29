// Zeitplan von VR-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from './voiceTimeline';

export const VOICE = 'voice/ivr2-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  // Nur die drei Ruhepausen aus dem Konzept: Die Stimme läuft sonst ungeschnitten durch.
  [
    ['ist die Höhe null.', 1.6],
    ['aus den Säulen.', 1.6],
    ['verlangt die Gleichung.', 1.6],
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
  gleichung: W('als Gleichung'),
  zxy: W('Z gleich X plus Y'),
  boden: W('Der Boden ist'),
  zAxis: W('die Z-Achse'),

  // S2 Säulen
  regel: W('Die Gleichung ist eine Regel'),
  jedem: W('Über jedem Punkt'),
  c12: W('Über eins, zwei'),
  c12h: W('in Höhe drei'),
  c1m: W('Über eins, minus eins'),
  c1mh: W('in Höhe null'),
  beruehrt: W('Dort berührt'),
  neg: W('Und wo X plus Y negativ'),
  negEnd: WE('unter dem Boden.'),
  spitzen: W('Die Spitzen aller Säulen'),
  ursprung: W('Sie geht durch den Ursprung'),
  null0: W('denn über null, null'),
  orbit: WE('ist die Höhe null.') + 0.1,

  // S3 Weben
  zweite: W('Jetzt die zweite Beschreibung'),
  pfeile: W('Wir nehmen nur zwei Pfeile'),
  b1: W('B eins mit den'),
  b1e: W('eins, null, eins'),
  b2: W('und B zwei mit'),
  b2e: W('null, eins, eins'),
  bauen: W('Und wir bauen damit'),
  skal: W('skalieren und addieren'),
  gitter: W('Mit ganzzahligen'),
  knoten: W('Gitter aus Knoten'),
  reell: W('Lassen wir alle reellen'),
  flaeche: W('zu einer Fläche'),
  spann: W('Das ist der Spann'),
  deckung: W('Und diese Fläche liegt genau'),
  deckungJetzt: W('genau auf der Ebene'),

  // S4 Schatten
  warum: W('Warum passt das'),
  schatten: W('Schau auf den Schatten'),
  step1: W('Ein Schritt mit B eins'),
  step1x: W('in X-Richtung'),
  step1z: W('und hebt den Punkt'),
  step2: W('Ein Schritt mit B zwei'),
  step2y: W('in Y-Richtung'),
  step2z: W('und hebt ihn ebenfalls'),
  fuer: W('Für einmal B eins'),
  zweimal: W('zweimal B zwei'),
  bei12: W('liegt der Schatten bei eins, zwei'),
  hoehe3: W('und die Höhe ist eins plus zwei'),
  also3: W('also drei'),
  koeff: W('Die Koeffizienten sind genau'),
  bodenk: W('die Bodenkoordinaten'),
  summe: W('und die Höhe ist automatisch'),
  verlangt: W('Genau das verlangt'),

  // S5 Nicht erreichbar
  p111: W('Den Punkt eins, eins, eins'),
  nicht: W('dagegen nicht'),
  sch11: W('Sein Schatten liegt bei eins, eins'),
  beide1: W('also müssten beide'),
  hoehe2: W('Die liefern aber'),
  einheit: W('Der Punkt liegt eine Einheit'),
  anderes: W('und ein anderes Koeffizientenpaar'),

  // S6 Verschobene Ebene
  senken: W('Senken wir die ganze Ebene'),
  gEntsteht: W('entsteht G'),
  liegt: W('Der Punkt eins, eins, eins liegt jetzt'),
  ursprungNicht: W('aber der Ursprung nicht mehr'),
  weben: W('Und G lässt sich'),
  nullMal: W('Null mal jeder Pfeil'),
  jederSpann: W('also enthält jeder Spann'),
  s6End: WE('jeder Spann den Ursprung.'),

  // S7 Zwei Beschreibungen
  s7: W('Eine Ebene, zwei Beschreibungen'),
  prueft: W('Die Gleichung prüft'),
  baut: W('Der Spann sagt'),
  dieselbe: W('Dass beide wirklich dieselbe'),
  beweis: W('als Beweis'),
  voiceEnd: TL.voiceEnd,
};

export const TAKE = T.voiceEnd + 0.4; // Merksatz
export const OUTRO = TAKE + 4.6; // Markenfläche „Weiter: der Beweis“
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
