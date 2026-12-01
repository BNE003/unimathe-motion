// Zeitplan von IR-V6. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iir6-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['ohne Grenze.', 1.2],
    ['gar nicht.', 1.3],
    ['das Integral divergiert.', 1.4],
  ],
  'IR-V6',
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
  flaeche: W('Die Fläche unter eins'),
  kann: W('Kann sie trotzdem'),
  integ: W('Integriere bis zu'),
  zehn: W('Bei b gleich zehn'),
  hundert: W('bei hundert null'),
  grenz: W('Der Grenzwert ist'),
  unend: W('Unendlich lang, aber'),
  einsx: W('Eins durch x sieht'),
  log: W('Die Fläche bis b ist aber'),
  h2: W('bei hundert ungefähr'),
  mio: W('bei einer Million'),
  klein: W('Ein kleiner Unterschied'),
  reihen: W('Die Reihen aus'),
  rechteck: W('Rechtecke mit der'),
  treppe2: W('Die Treppe eins'),
  gemein: W('Integral und Reihe'),
  null: W('An der Null'),
  wurzel: W('Eins durch Wurzel'),
  trotz: W('die Fläche zwischen null und eins ist trotzdem'),
  bei2: W('Bei eins durch x Quadrat ist'),
  falle: W('Und eine Falle'),
  neg: W('Eine negative Fläche'),
  pol: W('Bei null liegt'),
  beide: W('Beide Hälften sind'),
  schluss: W('Ein uneigentliches Integral'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
