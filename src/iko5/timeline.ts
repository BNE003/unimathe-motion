// Zeitplan von KO-V5. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iko5-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['Alpha squared is alpha plus one.', 1.4],
    ['the field with four elements.', 1.4],
    ['P to the N elements.', 1.4],
  ],
  'KO-V5',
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
  uhr4: W('The clock with four hours is not'),
  faltet: W('Times two folds it'),
  gibt: W('Is there nevertheless'),
  bauen: W('We build it'),
  bits: W('The starting point is'),
  gesucht: W('We need an equation'),
  poly: W('X squared plus X plus one gives'),
  alpha: W('So we invent a solution'),
  regel: W('Alpha squared is alpha plus one'),
  neue: W('The new numbers are A plus B alpha'),
  vier: W('There are exactly four'),
  addiert: W('Addition is done bit'),
  mult: W('And multiplication'),
  m1: W('Times alpha turns one'),
  m2: W('Alpha becomes alpha squared'),
  m3: W('And alpha plus one becomes'),
  drehen: W('The three elements other'),
  nichts: W('Nothing falls together'),
  koerper: W('This is the field with'),
  groesse: W('It has only its size'),
  dort: W('There, one plus one'),
  char4: W('A field cannot have'),
  wieviele: W('How many elements can'),
  seine: W('Its characteristic is a'),
  nimm: W('Take an extra element'),
  dann: W('Then the expressions'),
  koord: W('As with coordinates'),
  sechs: W('And six?'),
  muesste: W('The characteristic would'),
  bei3: W('With three, there would'),
  bei2: W('With two, there would'),
  lagrange: W('But four does not'),
  keinen: W('A field with six elements'),
  d256: W('One with two hundred'),
  schluss: W('A finite field has P to the N'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
