// Zeitplan von DR-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/idr4-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['equals the mean slope.', 1.4],
    ['one or minus one.', 1.4],
    ['of integral calculus.', 1.4],
  ],
  'DR-V4',
);
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.4,
  reveal: 3.3,
  du: W('You drive a hundred'),
  mal: W('Sometimes you drive'),
  zeigt: W('Does your speedometer'),
  zeichne: W('Draw the distance'),
  sek: W('The secant from'),
  versch: W('Shift this line'),
  dort: W('There, the tangent is'),
  satz: W('This is the mean'),
  istF: W('if f is differentiable'),
  auf: W('Average speed cameras'),
  gemessen: W('Only the times'),
  zehn: W('If a car covers'),
  also: W('So at some moment'),
  braucht: W('The theorem needs'),
  betrag: W('For the absolute value'),
  wichtig: W('The most important consequence'),
  istAbl: W('if the derivative is zero'),
  denn: W('Because between any two'),
  daraus: W('It follows that'),
  plusC: W('This is the plus'),
  schluss: W('The mean slope is taken'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
