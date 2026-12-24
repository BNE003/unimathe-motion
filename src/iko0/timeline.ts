// Zeitplan von Körper-Intro. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iko0-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.2,
  [
    ['take the stretching back.', 1.2],
  ],
  'Körper-Intro',
);
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  plus: W('Plus, minus and times'),
  teilen: W('Dividing is harder'),
  ganzen: W('In the integers, two'),
  brueche: W('Only the fractions'),
  ring: W('A ring in which you'),
  rat: W('The rational, the real'),
  uhr: W('But so is the clock'),
  dort: W('there, every hour'),
  lektion: W("In this lesson, you'll see"),
  p2: W('Why A to the six'),
  p3: W('Where one ends up'),
  p4: W('How to simply invent'),
  p5: W('And why there is a field'),
  an: W("Let's begin"),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
