// Zeitplan von KZ-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ikz3-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['Bei drei plus vier I ist er fünf.', 1.4],
    ['bilden einen Kreis.', 1.4],
    ['mit der wir angefangen haben.', 1.4],
  ],
  'KZ-V3',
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
  spiegle: W('Spiegle die Zahl'),
  entsteht: W('Es entsteht eins minus zwei I'),
  real: W('Der Realteil bleibt'),
  ergaenzen: W('Zahl und Spiegelbild ergänzen'),
  summe: W('Ihre Summe ist zwei'),
  produkt: W('Und ihr Produkt?'),
  fuenf: W('also fünf'),
  auch: W('Auch das Produkt ist reell'),
  allg: W('Allgemein ergibt A plus B I'),
  pyth: W('Das ist Pythagoras'),
  betrag: W('Dieser Abstand heißt Betrag'),
  bei34: W('Bei drei plus vier I'),
  fehler: W('Ein häufiger Fehler'),
  zq: W('Z Quadrat ist hier'),
  laenge: W('Es hat ebenfalls die Länge'),
  zzq: W('Z mal Z quer landet'),
  mitB: W('Mit dem Betrag misst man'),
  zw: W('Der Betrag von Z minus W'),
  kreis: W('Alle Punkte mit dem Abstand'),
  teilen: W('Jetzt das Teilen'),
  letzten: W('Im letzten Video war'),
  was: W('Was ist also fünf plus I'),
  rezept: W('Das Rezept kennst du'),
  unten: W('Unten steht dann'),
  oben: W('Oben steht fünf plus I'),
  geteilt: W('Geteilt durch zwei ergibt'),
  genau: W('Genau die Zahl, mit der'),
  geom: W('Geometrisch nimmt der Bruch'),
  malMinus: W('Mal eins minus I hatte'),
  malPlus: W('Mal eins plus I dreht'),
  durch2: W('Das Teilen durch zwei'),
  allg2: W('Allgemein ist eins durch Z'),
  jedes: W('Das gibt es für jedes Z'),
  schluss: W('Mit dem Spiegelbild wird jede'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
