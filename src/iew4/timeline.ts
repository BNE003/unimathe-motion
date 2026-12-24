// Zeitplan von EW-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';
import {prog} from '../ds/motion';

export const VOICE = 'voice/iew4-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['the first column of A.', 1.4],
    ['the largest eigenvalue wins out.', 1.4],
    ['times P to the minus one.', 1.4],
  ],
  'EW-V4',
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
  frage: W('What is A to the ten'),
  zehnmal: W("We don't have to multiply"),
  eigen: W('The eigenvectors do'),
  uebers: W('First, we translate'),
  zerlegen: W('We split the arrow'),
  halb1: W('one half times one, one'),
  halb2: W('and minus one half'),
  wirkt: W('Now A acts'),
  dreifach: W('The part along one, one is'),
  zusammen: W('Put together, this gives'),
  spalte: W('exactly the first column'),
  noch: W('And once more'),
  jedes: W('The first part is tripled'),
  nach3: W('After three steps'),
  dreht: W('The arrow keeps turning'),
  groesst: W('because the largest eigenvalue'),
  matrizen: W('Written with matrices'),
  pinv: W('P to the minus one translates'),
  dstreckt: W('D stretches'),
  pzur: W('P translates back'),
  formel: W('So A to the K is'),
  k10: W('For K equal to ten'),
  ohne: W('Without a single'),
  diag: W('So diagonalising means'),
  dort: W('There, every power'),
  voiceEnd: TL.voiceEnd,
};
// Exponent s: wie oft A schon gewirkt hat (stetig, für die Animation)
export const sAt = (t: number) =>
  prog(t, T.dreifach + 0.3, 2.0) + prog(t, T.noch + 0.2, 1.3) + prog(t, T.noch + 1.7, 1.3) + 7 * prog(t, T.k10 + 0.4, 3.0);
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
