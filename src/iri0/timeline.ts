// Zeitplan von RI-V0 (Intro). Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iri0-en-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['the distributive law.', 1.2]], 'RI-V0');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  zu: W('Two operations belong'),
  plus: W('Plus shifts the'),
  mal: W('Times stretches it'),
  minus: W('and times minus one'),
  beide: W('Both are connected'),
  ring: W('A set with plus and times'),
  ueberall: W('Rings are everywhere'),
  nicht: W('And the usual rules'),
  uhr: W('On the clock with six'),
  lektion: W("In this lesson, you'll see"),
  p2: W('Why you may not'),
  p3: W('Which numbers can'),
  p4: W('Why polynomials calculate'),
  p5: W('And how to check a large'),
  an: W("Let's begin"),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
