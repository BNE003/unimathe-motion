// Zeitplan von EW-V0 (Intro). Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iew0-en-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['understand the whole matrix.', 1.2]], 'EW-V0');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  schickt: W('A matrix sends'),
  kippen: W('Almost all of them'),
  nicht: W('Almost all, but not all'),
  pfeile: W('Arrows on two special'),
  laenger: W('They only become longer'),
  heissen: W('These directions are called'),
  kennt: W('If you know them'),
  lektion: W("In this lesson, you'll search"),
  p1: W('first by eye'),
  p2: W('then with a calculation'),
  p3: W("You'll see why"),
  p4: W('And how to use this'),
  gehen: W("Let's start the search"),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
