// Zeitplan von LG-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ilg1-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['the truth set.', 1.4],
    ['false false.', 1.4],
    ['includes the case both.', 1.4],
  ],
  'LG-V1',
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
  aussage: W('A statement is either true'),
  satz: W('A sentence like'),
  form: W('That is a predicate'),
  setzen: W('If we plug in the numbers'),
  sechs: W('For six numbers'),
  erste: W('The first group'),
  zweite: W("Let's add a second"),
  vier: W('Now there are four regions'),
  beide: W('Six and twelve'),
  nurA: W('Two, four, eight'),
  nurB: W('three and nine'),
  keine: W('and one, five'),
  zeilen: W('These four regions are'),
  ww: W('true true'),
  wf: W('true false,'),
  fw: W('false true'),
  ff: W('false false'),
  faerben: W('Now logic becomes'),
  nicht: W('Not A colours'),
  und: W('A and B colours'),
  oder: W('A or B colours'),
  mitte: W('The middle belongs'),
  sechsB: W('Six is divisible by'),
  schliesst: W('The mathematical or'),
  morgan: W('This picture also'),
  nichtund: W('Not, A and B'),
  nichtoder: W('Not A or not B'),
  gleich: W('Same picture'),
  drei: W('With three predicates'),
  ecke: W('Every row is a corner'),
  wfw: W('True, false, true'),
  formel: W('A formula simply colours'),
  hochn: W('With N statements'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
