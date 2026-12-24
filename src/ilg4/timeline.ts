// Zeitplan von LG-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ilg4-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['The sequence converges to zero.', 1.4],
    ['greater than or equal to.', 1.4],
    ['stays small n from capital N on.', 1.4],
  ],
  'LG-V4',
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
  analysis: W('In analysis'),
  folge: W('A sequence converges'),
  qEps: W('for every epsilon'),
  qN: W('there is a capital N'),
  qn: W('for all small n from'),
  qBetrag: W('the absolute value of a n'),
  drei: W('Three quantifiers'),
  spielen: W("Let's play the game"),
  einsn: W('The sequence is one over'),
  waehlt: W('The opponent chooses first'),
  sagen: W("Let's say zero point three"),
  jetzt: W('Now you choose an N'),
  mitN4: W('With N equal to four'),
  viertel: W('because one quarter'),
  enger: W('The opponent makes the tube'),
  elf: W('You answer with N'),
  egal: W('No matter how narrow'),
  konv: W('The sequence converges to zero.'),
  andere: W('Now another sequence'),
  konvq: W('Does it converge to zero?'),
  wider: W('To disprove this'),
  fuerjedes: W('For every epsilon becomes'),
  esgibtN: W('There is an N becomes'),
  fueralle: W('For all small n becomes'),
  innen: W('And inside, less than'),
  nicht: W('What is not negated'),
  eps: W('Epsilon greater than zero stays'),
  nab: W('and small n from capital N on stays'),
  rollen: W('Now the roles are swapped'),
  wer: W('Whoever wants to disprove'),
  welches: W('Whichever N the other'),
  dahinter: W('after it there comes an even'),
  nichtkonv: W('The sequence does not converge'),
  spiel2: W('If you read quantifiers as a game'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
