// Zeitplan des Intros „Grenzwerte“. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igw0-en-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['zero over zero.', 1.2]], 'GW-Intro');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  stein: W('A stone is falling'),
  nach: W('After t seconds'),
  wie: W('How fast'),
  geschw: W('Speed is'),
  sek: W('In the second after'),
  zehntel: W('In the next tenth'),
  hundert: W('In the next hundredth'),
  aber: W('But exactly at'),
  nn: W('zero over zero.'),
  trotz: W('Still, the values'),
  zahl: W('This number'),
  du: W("You'll see why"),
  p2: W('how to make near'),
  p3: W('What happens on'),
  p4: W('How to resolve'),
  p5: W('Why the sine'),
  p6: W('And why a continuous'),
  an: W("Let's begin"),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
