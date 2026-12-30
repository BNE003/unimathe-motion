// Zeitplan von VA-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iva1-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.4,
  // Nur die drei Pausen aus dem Konzept, die Stimme läuft sonst ungeschnitten durch.
  [
    ['auf demselben Punkt.', 1.2],
    ['wie sie war?', 3.0],
    ['genau an seinem Platz.', 1.4],
  ],
  'VA-V1',
);
const {W, WE} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;

export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.2,
  drei: W('besteht aus drei Zahlen'),
  rot: W('Rot, Grün'),
  gruen: W('Grün und'),
  blau: W('Blau. Drei'),
  punkt: W('Drei Zahlen sind ein Punkt'),
  foto: W('Ein ganzes Foto'),
  wuerfel: W('Würfel, dessen'),
  kanten: W('Kanten von null'),
  filter: W('Ein Filter'),
  vektor: W('denselben Vektor. Die'),
  schiebt: W('Die ganze Wolke verschiebt'),
  platz: W('Himmel und Mauer'),
  stoesst: W('Die Blume stößt'),
  kante: W('Kante des Würfels'),
  strichDa: WE('Strich zusammengedrückt'),
  schau: W('Schau dir diese'),
  eben: W('Eben waren sie'),
  jetztLiegen: W('jetzt liegen sie'),
  nun: W('Nun schieben'),
  frage: W('Wird die Blume wieder'),
  frageEnd: WE('wie sie war'),
  nein: W('Nein.'),
  wandert: W('Sie wandert zurück'),
  bleibt: W('aber sie bleibt ein Strich'),
  zwei: W('Zwei Farben, die'),
  plus: W('Plus vierzig'),
  weil: W('weil zwischendurch'),
  assoz: W('Die Assoziativität'),
  weg: W('Jetzt nehmen wir'),
  waende: W('Wände weg'),
  hinaus: W('Die Wolke darf'),
  rot280: W('bis zu Rot'),
  solche: W('Solche Farben'),
  zurueck: W('Und wenn wir zurückschieben'),
  sitzt: W('sitzt jeder Punkt'),
  sitztEnd: WE('an seinem Platz.'),
  klein: W('Der Würfel ist zu klein'),
  raum: W('Der ganze Raum ist'),
  rechne: W('Rechne dort'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 1.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
