// Zeitplan von MA-V0 (Intro). Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ima0-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.2,
  [
    ['They move the whole plane.', 1.2],
    ['onto a line.', 1.0],
  ],
  'MA-V0',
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
  // S1
  tab: W('A matrix looks like'),
  zahlen: W('four numbers'),
  aber: W('But these numbers'),
  bewegen: W('They move the whole plane'),
  // S2
  sp1: W('The first column tells'),
  sp2: W('The second column tells'),
  gitter: W('And the whole grid follows'),
  allem: W('with everything that lies'),
  // S3
  andere: W('Other numbers, another'),
  dreht: W('this matrix rotates'),
  spiegelt: W('this one reflects'),
  drueckt: W('and this one presses'),
  // S4
  lektion: W("In this lesson, you'll"),
  zwei: W('Why a system of equations'),
  produkt: W('Why the product of two'),
  gauss: W('What Gaussian elimination'),
  rueck: W('And when a movement'),
  // S5
  fangen: W("Let's start with the table"),
  voiceEnd: TL.voiceEnd,
};

export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
