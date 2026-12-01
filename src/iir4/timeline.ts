// Zeitplan von IR-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iir4-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['mit der Fläche?', 1.2],
    ['vor das Integral.', 1.3],
    ['zur alten Achse.', 1.4],
  ],
  'IR-V4',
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
  kette: W('Die Kettenregel sagt'),
  rueck: W('Rückwärts gelesen'),
  wer: W('Wer die innere'),
  aber: W('Aber was passiert'),
  nimm: W('Nimm das Integral'),
  setze: W('und setze u'),
  streifen: W('Ein Streifen bei'),
  breite: W('Seine Breite wird'),
  du: W('d u gleich zwei'),
  hoehe: W('Seine Höhe wird'),
  links: W('Links steckt der'),
  jeder: W('Jeder Streifen behält'),
  das: W('das Integral von E hoch u'),
  keine: W('ist also keine'),
  fehlt: W('Fehlt der Faktor'),
  eallein: W('E hoch x Quadrat allein'),
  konst: W('Ein konstanter Faktor'),
  grenz: W('Die Grenzen wandern'),
  beim: W('Beim Integral von'),
  lauft: W('läuft u von'),
  hund: W('ist hundertsechsundfünfzig'),
  wer2: W('Wer die alten'),
  falsch: W('Falsch, denn'),
  schluss: W('Substitution ist die'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
