// Zeitplan von KO-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iko2-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['Times three only shuffles.', 1.4],
    ["This is Fermat's little theorem.", 1.4],
    ['from the lesson on groups.', 1.4],
  ],
  'KO-V2',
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
  auf: W('On the clock with seven hours there'),
  multi: W('Multiply each one'),
  aus1: W('One becomes three'),
  amende: W('In the end, the same'),
  kennst: W('You know this from'),
  mischt: W('Times three only shuffles'),
  daraus: W('Something surprising'),
  alle: W('Multiply all six cards'),
  prod: W('The product is seven'),
  gemischt: W('The shuffled cards are'),
  aber: W('But every shuffled card'),
  zusammen: W('Altogether, that makes'),
  d6m6: W('Three to the six times six is six'),
  teilen: W('In a field, you may'),
  tats: W('Indeed, three to the six'),
  klappt: W('This works with every'),
  apm1: W('A to the P minus one is one'),
  fermat: W("This is Fermat's"),
  liefert: W('It immediately gives'),
  amal: W('A times A to the P minus two'),
  inv3: W('The inverse of three is'),
  d243: W('That is two hundred'),
  wirklich: W('And indeed'),
  ablaufen: W('You can also walk'),
  mal3: W('Times three, again'),
  nach6: W('After six steps'),
  mal2: W('Times two is back'),
  mal6: W('Times six needs only'),
  laengen: W('The path lengths six'),
  test: W('Fermat also works'),
  f15: W('Is fifteen a prime'),
  uhr15: W('On the clock with fifteen'),
  keine: W('So fifteen is not'),
  computer: W('This is how computers'),
  schluss: W('Times A only shuffles the numbers'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
