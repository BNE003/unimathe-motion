// Zeitplan von IN-V0 (Intro). Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iin0-en-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['every case with the next one.', 1.2]], 'IN-V0');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  eins: W('One is one'),
  s2: W('One plus three is'),
  s3: W('One plus three plus five'),
  immer: W('The result is always'),
  aber: W('But is that true'),
  unendlich: W('Nobody can check'),
  ind: W('Mathematical induction proves'),
  anfang: W('a start,'),
  schritt: W('and a step'),
  lektion: W("In this lesson, you'll see"),
  p2: W('Why the hypothesis'),
  p3: W('How to find the old'),
  p4: W('How to estimate inequalities'),
  p5: W('And where the chain'),
  an: W("Let's begin"),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
