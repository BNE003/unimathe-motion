// Zeitplan von KO-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iko3-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['the order of one.', 1.4],
    ['zero or a prime number.', 1.4],
    ['a ring homomorphism.', 1.4],
  ],
  'KO-V3',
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
  jeder: W('Every field contains'),
  beginne: W('Start at zero'),
  rat: W('In the rational numbers, this'),
  weil: W('Because you can divide'),
  kopie: W('Every such field contains'),
  fuenf: W('On the clock with five hours, the path'),
  nach5: W('After five steps'),
  heisst: W('The number of these'),
  nie: W('If you never come back'),
  gruppen: W('In the language of the lesson on groups'),
  sechs: W('Can the characteristic'),
  ergaeben: W('Then six ones'),
  lege: W('Lay out the six'),
  dasist: W('That is one plus one'),
  keiner: W('Neither of the two'),
  produkt: W('But their product is'),
  waeren: W('They would be zero'),
  deshalb: W("That's why the characteristic"),
  seltsam: W('In characteristic P'),
  pascal: W("Look at Pascal's"),
  zeile: W('The row that begins'),
  innen: W('Every number in the interior'),
  char5: W('In characteristic five'),
  rechnet: W('If you expand'),
  schueler: W('A popular student'),
  nurprim: W('This only works for'),
  vier: W('In the row with the four'),
  hochp: W('So to the P takes'),
  homo: W('In the words of the lesson on rings'),
  summe: W('On the clock with P hours'),
  jedeEins: W('To the P lets every one'),
  eigene: W('There, every number is'),
  zweih5: W('Two to the five is'),
  teilt: W('If you divide by A'),
  schluss: W('The characteristic counts'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
