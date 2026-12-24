// Zeitplan des Intros „Integralrechnung“. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iir0-en-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['from this one picture.', 1.2]], 'IR-Intro');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  tacho: W('A speedometer only'),
  wie: W('How far have'),
  zerlege: W('Split the journey'),
  jedem: W('In each one'),
  vier: W('Four strips'),
  n8: W('eight, sixteen'),
  n16: W('sixteen, sixty'),
  n64: W('sixty-four'),
  summe: W('The sum gets'),
  diese: W('This number is'),
  fast: W('Almost everything in'),
  du: W("You'll see how"),
  p2: W('Why areas below'),
  p3: W('Why integrating reverses'),
  p4: W('How to rebuild'),
  p5: W('and split them'),
  p6: W('How an infinitely'),
  p7: W('And how strips'),
  an: W("Let's begin"),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
