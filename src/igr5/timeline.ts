// Zeitplan von GR-V5. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igr5-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['is called a homomorphism.', 1.4],
    ['are back again.', 1.4],
    ['the three rotations.', 1.4],
  ],
  'GR-V5',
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
  wick: W("Let's wind"),
  jede: W('Every turn has'),
  vonoben: W('Seen from above'),
  vierzehn: W('Fourteen and twenty-six'),
  minus3: W('minus three falls'),
  diese: W('This map calculates'),
  neun: W('Nine plus five is fourteen'),
  bildet: W('If you map first'),
  auf: W('and on the clock'),
  erst: W('Calculating first and then'),
  so: W('Such a map is called'),
  was: W('What gets lost along'),
  schauen: W("Let's see what"),
  saeule: W('This column is the kernel'),
  saeule2: W('The column above two'),
  neben: W('The cosets from the'),
  zweiZ: W('Two numbers fall'),
  diff: W('Fourteen minus two'),
  darum: W("That's why a homomorphism"),
  man: W('You only have to check'),
  zweitB: W('A second example'),
  jedeS: W('Every symmetry gets'),
  plus: W('plus one if'),
  minus: W('minus one if'),
  regel: W('The side rule is then'),
  mm: W('Minus times minus'),
  kern2: W('The kernel is the three'),
  ist: W('If a homomorphism is even'),
  dann: W('Then the two groups'),
  tafel: W('The table of the clock'),
  schluss: W('A homomorphism takes'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
