// Zeitplan von IN-V5. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iin5-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['all five have the same colour.', 1.4],
    ['right after the first card.', 1.4],
    ['no help at all.', 1.4],
  ],
  'IN-V5',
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
  beruehmt: W('A famous proof'),
  genauer: W('More precisely: in every'),
  anfang: W('The start: a single'),
  schritt: W('The step: take'),
  ohneL: W('Without the last one, four'),
  ohneE: W('Without the first one, four'),
  mitte: W('The horses in the middle'),
  stimmt: W('A start and a step, so'),
  natuerlich: W('Of course not'),
  pruefen: W("Let's check the step"),
  ohneZ: W('Without the second, only'),
  leer: W('but their intersection'),
  keinP: W('There is no horse'),
  pfeil: W('The arrow from one to two'),
  reisst: W('The chain breaks right'),
  manchmal: W('Sometimes the direct'),
  prod: W('Every number from two'),
  zwoelf: W('Twelve is three times four'),
  elf: W('That eleven is a product'),
  aber: W('But three and four are'),
  zerlegt: W('three is prime'),
  also: W('So twelve equals'),
  stark: W('With strong induction'),
  prim: W('A prime number needs'),
  fragen: W('Three questions for every'),
  q1: W('Is the start true?'),
  q2: W('Does the step hold for every'),
  q3: W('And is the hypothesis'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
