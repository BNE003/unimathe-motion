// Zeitplan von FR-V6. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ifr6-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['This is the Leibniz test.', 1.4],
    ['Here it does.', 1.4],
    ["Riemann's rearrangement theorem.", 1.4],
  ],
  'FR-V6',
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
  eins: W('One minus one half plus'),
  ohne: W('Without the minus signs'),
  mit: W('With alternating signs'),
  jeder: W('Every jump is shorter'),
  so: W('This gives intervals'),
  die: W('The series converges, to'),
  leib: W('This is the Leibniz test'),
  jetzt: W('Now the same summands'),
  einsP: W('One plus one third minus one half'),
  fehlt: W('No summand is missing'),
  trotz: W('Still, the partial sums'),
  endl: W('For finite sums'),
  hier: W('Here it does'),
  noch: W('It gets even more'),
  pos: W('The positive summands alone give'),
  neg: W('So do the negative ones alone'),
  waehle: W('Choose any target'),
  nimm: W('Take positive summands'),
  acht: W('That is eight of them'),
  dann: W('Then negative ones'),
  weil: W('Because the summands go'),
  genauso: W('In the same way, you'),
  riem: W("This is Riemann's"),
  bei: W('For one minus one quarter'),
  posE: W('The positive summands alone have'),
  inWel: W('In whatever order'),
  abs: W('Such a series is called'),
  nur: W('Only then may you'),
  schluss: W('For absolutely convergent series, the'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
