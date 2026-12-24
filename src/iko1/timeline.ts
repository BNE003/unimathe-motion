// Zeitplan von KO-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iko1-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['the error is noticed.', 1.4],
    ['a zero divisor there.', 1.4],
    ['no other one fits.', 1.4],
  ],
  'KO-V1',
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
  auf: W('On the back of many'),
  merk: W('The X at the end'),
  pruef: W('It is a check digit'),
  wie: W('How it does so'),
  man: W('You multiply the first'),
  summe: W('Here, the sum is'),
  landet: W('it lands on ten'),
  ist: W('The check digit is exactly'),
  tipp: W('Now a typing error'),
  statt: W('Instead of the eight'),
  kleiner: W('The digit is smaller'),
  jetzt: W('it now lands on zero'),
  passt: W("The check digit doesn't"),
  zehn: W('On a clock with ten hours'),
  dort: W('Ten is the same'),
  grund: W('The reason is an old'),
  faltet: W('Times two folds the clock'),
  nullt: W('Two is a zero divisor'),
  elf: W('On the clock with eleven hours, nothing'),
  prim: W('Eleven is a prime'),
  koerper: W('Such a ring is'),
  produkt: W('In a field, a product'),
  gewicht: W('So weight times error'),
  umgekehrt: W('The same property also'),
  fleck: W('Suppose the fourth'),
  uebrig: W('The remaining digits'),
  also4: W('So four times X'),
  zurueck: W('Times four can be'),
  x: W('So X equals three times six'),
  war: W('The smudged digit was'),
  zwei: W('These are two sides'),
  nichts: W('Times A lets nothing'),
  trifft: W('And times A hits'),
  preis: W('The X shows what'),
  reste: W('The clock with eleven hours has'),
  rest10: W('The remainder ten is'),
  schluss: W('In a field, every multiplication'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
