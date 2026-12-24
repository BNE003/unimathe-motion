// Zeitplan des Intros „Folgen und Reihen“. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ifr0-en-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['and he never stops.', 1.2]], 'FR-Intro');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  zwei: W('Two runners'),
  erste: W('The first always'),
  macht: W('He takes infinitely'),
  zweite: W('The second runs'),
  auch: W('His steps get'),
  trotz: W('Still, after three'),
  nach82: W('after eighty-two'),
  beide: W('Both sequences of steps'),
  warum: W('Why does only one'),
  klaert: W('A precise concept'),
  du: W("You'll see what"),
  p2: W('Who wins when'),
  p3: W('Why a sequence has'),
  p4: W('How to add infinitely'),
  p5: W('how to compare series'),
  p6: W("and why you can't"),
  an: W("Let's begin"),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
