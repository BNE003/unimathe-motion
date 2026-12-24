// Zeitplan von LG-V0 (Intro). Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ilg0-en-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['for which it is true.', 1.2]], 'LG-V0');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  satz: W('Every statement in mathematics'),
  dritt: W('There is no third option'),
  stolpert: W('And yet almost everyone'),
  folgt: W('what follows from what'),
  vern: W('How do you negate'),
  bewiesen: W('And when is something'),
  werkzeug: W('Logic has a simple'),
  jede: W('Every statement about numbers'),
  lektion: W("In this lesson, you'll see"),
  p2: W('Who can really break'),
  p3: W('How columns and rows'),
  p4: W('How to win a limit'),
  p5: W('And why forty'),
  an: W("Let's begin"),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
