// Zeitplan von IR-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iir3-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['fundamental theorem of calculus.', 1.3],
    ['is the cosine.', 1.3],
    ['in one line.', 1.3],
    ['provably impossible.', 1.2],
  ],
  'IR-V3',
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
  schieb: W('Push the right'),
  flfn: W('The area function A'),
  wie: W('How fast does it'),
  rueckt: W('If the boundary moves'),
  fast: W('It is almost'),
  zuw: W('So the increase divided'),
  abl: W('The derivative of the'),
  haupt: W('This is the fundamental'),
  lies: W('Read it off'),
  solange: W('As long as the'),
  pihalb: W('At pi over two'),
  danach: W('After that, negative'),
  diese: W('This area function is'),
  kein: W('No coincidence'),
  daraus: W('This becomes a'),
  jede: W('Every function F'),
  zwei: W('Two antiderivatives differ'),
  diff: W('In the difference'),
  also: W('So the integral from'),
  fuer: W('For x squared'),
  genau: W('Exactly the value'),
  eine: W('Every continuous function has'),
  hin: W("You can't always"),
  bei: W('For E to'),
  schluss: W('The area grows exactly'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
