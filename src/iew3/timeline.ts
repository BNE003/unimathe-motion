// Zeitplan von EW-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iew3-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['tilts away instead.', 1.4],
    ['is two-dimensional.', 1.4],
    ['every direction stays.', 1.4],
  ],
  'EW-V3',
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
  raum: W('In space, the matrix B'),
  einfach: W('The eigenvalue five is simple'),
  doppeltQ: W('What does twice mean'),
  fuenf: W('First, the five'),
  streckt: W('B stretches every arrow'),
  ausser: W('An arrow outside'),
  drei: W('Now the three'),
  ebene: W('but a whole plane'),
  jeder: W('Every arrow in it'),
  egal: W('no matter which direction'),
  eigenraum: W('The eigenspace for the'),
  liefert: W('So here the double zero'),
  man: W('We say'),
  gesetz: W('But this is not a law'),
  scherung: W('The shear with the rows'),
  nur: W('Yet only the horizontal'),
  jede: W('Every other direction'),
  einheit: W('For the identity matrix'),
  alg: W('So the algebraic multiplicity counts'),
  geo: W('The geometric one counts'),
  klein: W('It can be smaller'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
