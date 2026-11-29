// Zeitplan von EW-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iew3-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['kippt dagegen weg.', 1.4],
    ['ist zweidimensional.', 1.4],
    ['bleibt dagegen jede Richtung.', 1.4],
  ],
  'EW-V3',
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
  raum: W('Im Raum hat die Matrix B'),
  einfach: W('Der Eigenwert fünf ist einfach'),
  doppeltQ: W('Was bedeutet doppelt'),
  fuenf: W('Zuerst die fünf'),
  streckt: W('streckt B jeden Pfeil'),
  ausser: W('Ein Pfeil außerhalb'),
  drei: W('Jetzt die drei'),
  ebene: W('sondern eine ganze Ebene'),
  jeder: W('Jeder Pfeil in ihr'),
  egal: W('egal in welche Richtung'),
  eigenraum: W('Der Eigenraum zum Eigenwert'),
  liefert: W('Die doppelte Nullstelle liefert'),
  man: W('Man sagt'),
  gesetz: W('Aber das ist kein Gesetz'),
  scherung: W('Die Scherung mit den Zeilen'),
  nur: W('Doch nur die waagerechte'),
  jede: W('Jede andere Richtung'),
  einheit: W('Bei der Einheitsmatrix'),
  alg: W('Die algebraische Vielfachheit zählt'),
  geo: W('Die geometrische zählt'),
  klein: W('Sie kann kleiner sein'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
