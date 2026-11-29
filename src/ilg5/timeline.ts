// Zeitplan von LG-V5. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ilg5-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['nicht nur für dieses Bild.', 1.4],
    ['N Quadrat ist ungerade.', 1.4],
    ['Also war die Annahme falsch.', 1.4],
  ],
  'LG-V5',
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
  def: W('Ein Beweis beginnt'),
  gerade: W('Gerade heißt'),
  punkte: W('Als Punkte gelegt'),
  ungerade: W('Bei einer ungeraden bleibt'),
  satz: W('Satz: Ist N gerade'),
  direkt: W('Ein direkter Beweis'),
  zweik: W('N ist zwei K.'),
  quadrat: W('Dann ist N Quadrat ein Quadrat'),
  zerfaellt: W('und es zerfällt'),
  also: W('Also ist N Quadrat gerade'),
  jedes: W('und zwar für jedes K'),
  umkehr: W('Die Umkehrung, ist N'),
  kontra: W('Wir zeigen stattdessen'),
  zweikp: W('Ein ungerades N ist'),
  besteht: W('Sein Quadrat besteht'),
  paart: W('Paart man alles'),
  nqu: W('N Quadrat ist ungerade'),
  damit: W('Damit beweisen wir'),
  angen: W('Angenommen, Wurzel'),
  pq: W('Dann ist P Quadrat'),
  pger: W('und nach unserem Satz'),
  setzt: W('Setzt man das ein'),
  bruch: W('Ein gekürzter Bruch, bei dem'),
  annahme: W('Also war die Annahme'),
  warum: W('Warum der ganze Aufwand'),
  ausdruck: W('Der Ausdruck N Quadrat'),
  vierzig: W('Vierzig Treffer'),
  doch: W('Doch bei N gleich vierzig'),
  istq: W('und das ist einundvierzig mal'),
  keineP: W('Ein Quadrat, keine Primzahl'),
  finden: W('Beispiele helfen beim Finden'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
