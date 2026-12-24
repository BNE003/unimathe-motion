// Zeitplan von GR-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igr1-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['again an integer.', 1.4],
    ['Each one has its own.', 1.4],
    ['is not an integer.', 1.4],
  ],
  'GR-V1',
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
  drei: W('Three worlds'),
  dreieck: W('A triangle that'),
  uhr: W('A clock with'),
  zahlen: W('And the integers on'),
  ueberall: W('In each of them, you can'),
  zweimal: W('Rotating by one'),
  neun: W("Nine o'clock and"),
  wieder: W('again a rotation'),
  dreiplus: W('Three plus four'),
  bleibt: W('And the result stays'),
  nichts: W('In each of them, there is also'),
  wichtig: W('What matters is'),
  quant: W('As in the quantifier game'),
  erst: W('first the neutral element'),
  rueck: W('And everything can'),
  hundert: W('You take back one'),
  fuenfS: W('five hours with'),
  plusD: W('plus three with'),
  umgek: W('Here, the order'),
  erstk: W('First comes the element'),
  jedes: W('Each one has its own'),
  vierte: W('You hardly notice the fourth'),
  drei3: W('With three steps'),
  nf: W('Nine plus five, then'),
  fs: W('Five plus seven first'),
  klam: W("Brackets don't matter"),
  bew: W('For movements it always'),
  selbst: W('Still, it is not'),
  minus2: W('Three minus one first'),
  mult: W('And for the multiplication'),
  halb: W('because one half'),
  def: W('Now we have the definition'),
  gruppe: W('A group is a set'),
  komm: W('That A combined with B'),
  sobald: W('As soon as you are'),
  schluss: W('Combine, do nothing'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
