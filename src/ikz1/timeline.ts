// Zeitplan von KZ-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ikz1-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['versagt die Formel.', 1.4],
    ['Es passt.', 1.2],
    ['bei einer ganz gewöhnlichen Zahl an.', 1.4],
  ],
  'KZ-V1',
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
  kurve: W('Die Kurve X hoch drei'),
  eine: W('Eine Lösung der Gleichung'),
  vier: W('Vier hoch drei ist'),
  formel: W('Im sechzehnten Jahrhundert'),
  bei6: W('Bei X hoch drei gleich sechs'),
  unsere: W('Bei unserer Gleichung'),
  keine: W('Eine reelle Zahl, deren Quadrat'),
  ausger: W('Ausgerechnet bei einer Gleichung'),
  bomb: W('Rafael Bombelli'),
  elf: W('Er schrieb die Wurzel'),
  heute: W('Diese Wurzel nennen wir heute'),
  sonst: W('Sonst rechnet man wie gewohnt'),
  verlangt: W('Die Formel verlangt'),
  probiert: W('Bombelli probierte'),
  quadrat: W('Zum Quadrat ergibt das'),
  also34: W('also drei plus vier I'),
  nochmal: W('Noch einmal mal zwei plus I'),
  also211: W('also zwei plus elf I'),
  passt: W('Es passt.'),
  genauso: W('Genauso ist zwei minus I'),
  addiert: W('Die Formel addiert'),
  heben: W('Die I heben sich auf'),
  genau: W('Genau die Lösung'),
  weg: W('Der Weg führte durch'),
  soEnt: W('So entstehen die komplexen Zahlen'),
  aHeisst: W('A heißt Realteil'),
  vorsicht: W('Vorsicht: Der Imaginärteil'),
  teil: W('Addiert wird Teil für Teil'),
  multi: W('Multipliziert wird durch'),
  undDie: W('Und die beiden anderen Schnittpunkte'),
  fuenft: W('Wie, siehst du im fünften'),
  schluss: W('Mit I rechnet man wie gewohnt'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
