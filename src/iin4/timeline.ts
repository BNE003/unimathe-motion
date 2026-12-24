// Zeitplan von IN-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iin4-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['that is where the chain begins.', 1.4],
    ['the L-shape only seven.', 1.4],
    ['a true start.', 1.4],
  ],
  'IN-V4',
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
  bei: W('With inequalities, the step looks'),
  beh: W('Claim: two to'),
  probieren: W("Let's try it"),
  eins: W('For one it is true'),
  gleich: W('For two and for four'),
  drei: W('and for three N squared'),
  ab5: W('From five on, however'),
  sechs: W('then sixty-four'),
  gilt: W('The statement only holds'),
  wie: W('How do you show'),
  schau: W('Look at what is added'),
  links: W('On the left, the number doubles'),
  rechts: W('On the right, N squared'),
  wer: W('Whoever is ahead'),
  linksK: W('On the left, two to the N'),
  bleibt: W('It remains to show'),
  stimmt: W('That is true as soon'),
  quad: W('The square of three'),
  kette: W('As a chain:'),
  nachV: W('By the hypothesis, this is'),
  mind: W('and that is at least'),
  uebr: W('By the way, the step'),
  bern: W('Second example'),
  bild: W('In the picture, the right'),
  mult: W('In the step, we multiply'),
  erlaubt: W('This is only allowed'),
  genau: W('This is exactly where'),
  ausm: W('Multiplying out gives'),
  letzte: W('The last term'),
  ohne: W('Without the condition'),
  fuer3: W('For N equal to three'),
  ketteA: W('With inequalities, the step is a chain'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
