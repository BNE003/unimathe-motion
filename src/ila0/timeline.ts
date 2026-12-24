// Zeitplan von LA-V0 (Intro). Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ila0-en-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['The rest follows by itself.', 1.2]], 'LA-V0');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  schickt: W('A map sends every'),
  meisten: W('Most maps bend'),
  linear: W('Linear maps are different'),
  gitter: W('Grid lines stay straight'),
  zwei: W("That's why it is enough"),
  rest: W('The rest follows'),
  lektion: W("In this lesson, you'll see"),
  p1: W('how to recognise'),
  p2: W('Why two arrows'),
  p3: W('What disappears under'),
  p4: W('And why the same'),
  fangen: W("Let's start with the definition"),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
