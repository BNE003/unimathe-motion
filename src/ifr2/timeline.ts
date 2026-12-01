// Zeitplan von FR-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ifr2-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['genauer ansehen.', 1.4],
    ['Der Bruch strebt gegen drei.', 1.4],
    ['plus Wurzel aus n.', 1.4],
  ],
  'FR-V2',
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
  drei: W('Drei Brüche'),
  unendl: W('Unendlich durch unendlich, könnte'),
  erster: W('Doch der erste strebt'),
  zweiter: W('der zweite gegen null'),
  dritter: W('und der dritte wächst'),
  keine: W('Unendlich durch unendlich ist keine Zahl'),
  imErsten: W('Im ersten Bruch steht'),
  zehn: W('Für n gleich zehn'),
  stoeren: W('Die Zwanzig und die Fünf'),
  tausend: W('Für n gleich tausend'),
  staerkste: W('Der stärkste Term gewinnt'),
  darum: W('Darum teilt man'),
  oben: W('Oben bleibt drei'),
  bruch: W('Der Bruch strebt gegen drei'),
  minus: W('Unendlich minus unendlich ist'),
  wurzel: W('Wurzel aus n plus eins minus'),
  quadrat: W('Ein Quadrat mit Fläche hundert'),
  soll: W('Soll die Fläche um eins'),
  laenge: W('Er ist ungefähr zwanzig lang'),
  genau: W('Genau diese Breite'),
  zehnT: W('Bei Fläche zehntausend'),
  diff: W('Die Differenz geht gegen null'),
  rech: W('Rechnerisch erweitert man'),
  dritte3: W('Der dritte Wettkampf'),
  basis: W('Die Basis geht gegen eins'),
  expo: W('Der Exponent geht gegen unendlich'),
  wer: W('Wer gewinnt?'),
  euro: W('Denk an einen Euro'),
  einmal: W('Einmal verzinst'),
  halb: W('Halbjährlich'),
  monat: W('Monatlich'),
  taeglich: W('täglich zwei Euro'),
  mehr: W('Mehr wird es nie'),
  euler: W('Die Folge strebt gegen die Eulersche'),
  keineS: W('Keine der beiden Seiten'),
  schluss: W('Unendlich durch unendlich, unendlich minus'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
