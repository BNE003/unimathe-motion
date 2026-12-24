// Zeitplan von IN-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iin2-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['in one small word.', 1.4],
    ['the if of the promise.', 1.4],
    ['That is the goal.', 1.4],
  ],
  'IN-V2',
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
  annahme: W('In the induction step, we'),
  verdacht: W('Many people find that'),
  setzen: W("Aren't we assuming"),
  nein: W('No, and the difference'),
  gauss: W("Let's take Gauss's sum"),
  behauptet: W('The step claims'),
  drei: W("Let's plug in three"),
  wenn3: W('If one plus two plus three'),
  vier: W('If we plug in four'),
  platzh: W('A proof in which N'),
  fuerein: W('So the hypothesis holds'),
  nichtalle: W('Not for all of them'),
  wenn: W('It is the if'),
  ziel: W('Before you calculate'),
  ersetzt: W('To do that, you replace'),
  aus: W('N times N plus one, over two, becomes'),
  ohne: W('Without brackets'),
  quadrat: W('N squared becomes'),
  jetzt: W('Now the step'),
  steckt: W('The old staircase contains'),
  ausS: W('The sum becomes'),
  dazu: W('Then N plus one is added'),
  klammert: W('If you factor out N plus one'),
  istziel: W('That is the goal'),
  wort: W('So every word has its place'),
  ia: W('The base case is'),
  iv: W('The hypothesis is the foot'),
  ib: W('the claim is its tip'),
  is: W('and the induction step proves'),
  bewiesen: W('What is proved is the arrow'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
