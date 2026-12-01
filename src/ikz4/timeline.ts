// Zeitplan von KZ-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ikz4-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['zweihundertfünfundzwanzig Grad.', 1.4],
    ['streckt sie um den Betrag von Z.', 1.4],
    ['ausmultiplizieren und vergleichen.', 1.4],
  ],
  'KZ-V4',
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
  einen: W('Einen Punkt der Ebene'),
  koord: W('Durch seine Koordinaten'),
  oder: W('Oder durch Länge und Winkel'),
  eins: W('Eins plus I hat die Länge'),
  polar: W('Das ist die Polarform'),
  falle: W('Beim Winkel lauert'),
  minus: W('Minus eins minus I hat'),
  arcus: W('Der Arkustangens liefert'),
  skizze: W('Eine Skizze zeigt'),
  malZ: W('Was macht mal Z mit'),
  zweite: W('Im zweiten Video war'),
  schickt: W('Mal Z schickt die Eins'),
  quadrat: W('Das Einheitsquadrat wird'),
  weil: W('Weil man ausmultiplizieren darf'),
  dreht: W('Mal Z dreht die ganze Ebene'),
  regel: W('Daraus folgt die wichtigste'),
  beim: W('Beim Multiplizieren werden'),
  z1: W('Eins plus I hat die Länge', 1),
  w1: W('Eins plus Wurzel drei I'),
  prod: W('Das Produkt hat die Länge'),
  ausm: W('Ausmultipliziert landet'),
  nebenbei: W('Nebenbei fallen'),
  zwei: W('Multipliziere zwei Pfeile'),
  real: W('Der Realteil des Produkts'),
  winkelAdd: W('Winkel addieren sich beim'),
  darum: W('Darum schreibt man den Pfeil'),
  woher: W('Woher das E kommt'),
  grenz: W('Die Zahl E hoch X ist'),
  setze: W('Setze für X die Zahl'),
  jeder: W('Jeder Faktor ist dann'),
  er: W('Er dreht ein wenig'),
  nSolche: W('N solche Schritte'),
  endet: W('Der Weg endet bei'),
  eiPi: W('E hoch I Pi ist minus eins'),
  schluss: W('Multiplizieren heißt drehen und strecken. Die'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
