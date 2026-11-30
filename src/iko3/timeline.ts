// Zeitplan von KO-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iko3-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['die Ordnung der Eins.', 1.4],
    ['null oder eine Primzahl.', 1.4],
    ['ein Ringhomomorphismus.', 1.4],
  ],
  'KO-V3',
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
  jeder: W('Jeder Körper enthält'),
  beginne: W('Beginne bei null'),
  rat: W('In den rationalen Zahlen geht'),
  weil: W('Weil man in einem Körper teilen'),
  kopie: W('Jeder solche Körper enthält'),
  fuenf: W('Auf der Uhr mit fünf Stunden ist der Weg'),
  nach5: W('Nach fünf Schritten steht'),
  heisst: W('Die Zahl dieser Schritte'),
  nie: W('Kommt man nie zurück'),
  gruppen: W('In der Sprache der Lektion Gruppen'),
  sechs: W('Kann die Charakteristik sechs'),
  ergaeben: W('Dann ergäben sechs Einsen'),
  lege: W('Lege die sechs Einsen'),
  dasist: W('Das ist eins plus eins'),
  keiner: W('Keiner der beiden Faktoren'),
  produkt: W('Ihr Produkt aber ist null'),
  waeren: W('Das wären Nullteiler'),
  deshalb: W('Die Charakteristik ist deshalb'),
  seltsam: W('In Charakteristik P geschieht'),
  pascal: W('Schau auf das Pascalsche'),
  zeile: W('Die Zeile, die mit eins'),
  innen: W('Jede Zahl im Inneren'),
  char5: W('In Charakteristik fünf sind'),
  rechnet: W('Rechnet man A plus B hoch fünf'),
  schueler: W('Der beliebte Schülerfehler'),
  nurprim: W('Das klappt nur bei Primzahlen'),
  vier: W('In der Zeile mit der Vier'),
  hochp: W('Hoch P nimmt also'),
  homo: W('Mit dem Wort aus der Lektion Ringe'),
  summe: W('Auf der Uhr mit P Stunden ist jede'),
  jedeEins: W('Hoch P lässt jede Eins'),
  eigene: W('Jede Zahl ist dort ihre eigene'),
  zweih5: W('Zwei hoch fünf ist'),
  teilt: W('Teilt man durch A'),
  schluss: W('Die Charakteristik zählt'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
