// Zeitplan von DE-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ide2-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['das Vorzeichen wechselt.', 1.4],
    ['drei mal fünf Drittel, also fünf.', 1.4],
    ['multipliziert man die Diagonale.', 1.4],
  ],
  'DE-V2',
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
  frage: W('Wie berechnet man eine Fläche'),
  regeln: W('Wir halten drei Regeln'),
  eins: W('Erstens hat das Einheitsquadrat'),
  zwei: W('Zweitens: Streckt man'),
  schieb: W('Und schiebt man eine Spalte'),
  drittens: W('Drittens: Fallen beide'),
  vertausch: W('Und vertauscht man die Spalten'),
  rechnen: W('Mit diesen Regeln rechnen wir'),
  schiebe: W('Wir schieben die zweite Spalte'),
  wird: W('Aus eins, zwei wird'),
  senkrecht: W('Jetzt steht die zweite Spalte'),
  erste: W('Wir schieben noch die erste'),
  rechteck: W('Aus dem Parallelogramm ist ein Rechteck'),
  flaeche: W('Seine Fläche ist drei mal'),
  gauss: W('Genau so arbeitet das Gauß-Verfahren'),
  genuegen: W('Drei Regeln genügen also'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
