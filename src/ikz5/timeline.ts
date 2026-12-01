// Zeitplan von KZ-V5. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ikz5-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['die Formel von de Moivre.', 1.4],
    ['eines gleichseitigen Dreiecks.', 1.4],
    ['also acht I.', 1.4],
  ],
  'KZ-V5',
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
  multi: W('Multiplizieren heißt drehen'),
  was: W('Was passiert, wenn'),
  nimm: W('Nimm eins plus I'),
  jede: W('Jede Multiplikation dreht'),
  spirale: W('Der Punkt läuft auf einer Spirale'),
  k2: W('zwei I, minus zwei'),
  k3: W('minus zwei plus zwei I'),
  k4: W('minus vier, und so weiter'),
  weiter: W('und so weiter'),
  acht: W('Nach acht Schritten'),
  hoch8: W('Eins plus I hoch acht'),
  ohne: W('Ohne Polarform'),
  allg: W('Allgemein wird beim Potenzieren'),
  moivre: W('Das ist die Formel von de Moivre'),
  rueck: W('Jetzt rückwärts'),
  welche: W('Welche Zahlen ergeben'),
  laenge: W('Die Länge muss eins sein'),
  dreimal: W('Und dreimal der Winkel'),
  null: W('Null Grad geht'),
  h120: W('Aber auch hundertzwanzig'),
  h240: W('Und zweihundertvierzig Grad'),
  drei: W('Drei Lösungen, die Ecken'),
  soGeht: W('So geht es für jedes N'),
  heissen: W('Die Lösungen von Z hoch N'),
  genauN: W('Es sind genau N Stück'),
  vier: W('Für N gleich vier'),
  auch: W('Auch jede andere Zahl'),
  z38: W('Z hoch drei gleich acht I'),
  laenge2: W('Die Länge muss zwei sein'),
  winkel: W('Der Winkel von acht I'),
  schritte: W('Von dort geht es'),
  eine: W('Eine der drei Lösungen'),
  tats: W('Tatsächlich ist'),
  damit: W('Damit lässt sich Bombellis'),
  kubik: W('Die Zahl zwei plus elf I hat'),
  ebenso: W('Ebenso ihr Spiegelbild'),
  addiert: W('Addiert man jede Wurzel'),
  heraus: W('Heraus kommen vier'),
  genau: W('Das sind genau die drei'),
  schluss: W('Potenzieren heißt den Winkel'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
