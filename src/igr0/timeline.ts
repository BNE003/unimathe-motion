// Zeitplan von GR-V0 (Intro). Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igr0-en-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['everything can be undone.', 1.2]], 'GR-V0');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  dreieck: W('A triangle rotates'),
  uhr: W('The hand of a clock'),
  zahl: W('Three is added'),
  drei: W('Three completely different'),
  man: W('You can carry them'),
  nichts: W('there is a way of doing nothing'),
  rueck: W('and everything can'),
  gruppe: W('This common structure'),
  was: W('What you prove once'),
  lektion: W("In this lesson, you'll see"),
  p2: W('Why the order matters'),
  p3: W('How far you get'),
  p4: W('Why the size'),
  p5: W('And which maps'),
  an: W("Let's begin"),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
