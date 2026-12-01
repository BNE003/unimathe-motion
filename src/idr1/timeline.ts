// Zeitplan von DR-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/idr1-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['keine Tangente.', 1.4],
    ['zu einer Geraden.', 1.4],
    ['nicht springen.', 1.4],
  ],
  'DR-V1',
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
  schule: W('In der Schule'),
  weder: W('Das ist weder'),
  tan3: W('Die Tangente an'),
  senk: W('Und die senkrechte'),
  was: W('Was ist eine'),
  nimm: W('Nimm x Quadrat'),
  sek: W('Eine Sekante durch'),
  fuerH: W('Für h gleich'),
  laesst: W('Lässt man h'),
  grenz: W('Diese Grenzlage ist'),
  zweites: W('Es gibt ein'),
  vergr: W('Vergrößere den Graphen'),
  zehn: W('Bei zehnfacher'),
  diffb: W('Differenzierbar heißt'),
  betrag: W('Beim Betrag von'),
  egal: W('Egal wie weit'),
  rechts: W('Von rechts ist'),
  stetig: W('Der Betrag ist'),
  umg: W('Umgekehrt ist jede'),
  schluss: W('Eine Tangente ist'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
