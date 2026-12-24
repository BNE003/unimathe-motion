// Zeitplan von MG-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/img1-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['Five does not belong to it.', 1.4],
    ['not five.', 1.4],
    ['without any elements.', 1.4],
  ],
  'MG-V1',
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
  menge: W('A set is a collection'),
  hier: W('Here is the set A'),
  frage: W('About a set, we care'),
  gehoert: W('does a thing belong'),
  zwei: W('Two belongs to it'),
  schreibt: W('We write'),
  fuenf: W('Five does not belong'),
  folgt: W('A lot already follows'),
  reihe: W('The order in which'),
  doppelt: W('And writing a number down twice'),
  eins: W('One belongs to the set'),
  drei: W('So this set has three'),
  eigenschaft: W('Often a set is described'),
  sieb: W('Imagine a sieve'),
  laufen: W('The natural numbers run'),
  bleiben: W('and only the even numbers'),
  entstehen: W('You can also say'),
  quadrat: W('every natural number'),
  nichts: W('And what if nothing'),
  keine: W('No real number'),
  leer: W('What is left is the empty'),
  vorsicht: W('Be careful with this set'),
  enthaelt: W('It contains the empty set'),
  etwas: W('Does anything belong'),
  genau: W('Yes, exactly one thing'),
  hat: W('So it has one element'),
  gleich: W('Two sets are equal'),
  mehr: W('There is nothing more behind it'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
