// Zeitplan von MG-V0 (Intro). Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/img0-en-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['everything is built from this.', 1.2]], 'MG-V0');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  satz: W('Almost every theorem'),
  sammeln: W('The first is collecting'),
  zuordnen: W('The second is assigning'),
  mehr: W('That is all it takes'),
  vektor: W('Vector spaces, functions'),
  lektion: W("In this lesson, you'll see"),
  p2: W('Why the subsets'),
  p3: W('How arrows become points'),
  p5: W('And how stripes'),
  an: W("Let's begin"),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
