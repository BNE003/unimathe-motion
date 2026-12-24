// Zeitplan des Intros „Differentialrechnung“. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/idr0-en-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['from this one picture.', 1.2]], 'DR-Intro');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  zoom: W('Zoom into a'),
  parabel: W('The parabola x'),
  zehn: W('At ten times'),
  gerade: W('This line has'),
  sagt: W('It says how'),
  ist: W('This is the'),
  nicht: W('Not every curve'),
  betrag: W('the absolute value keeps'),
  fast: W('Almost everything in'),
  du: W("You'll see what"),
  p2: W('Why products and'),
  p3: W('How to read'),
  p4: W('Why a speedometer'),
  p5: W('How to calculate'),
  p6: W('And what you'),
  an: W("Let's begin"),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
