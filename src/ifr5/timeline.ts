// Zeitplan von FR-V5. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ifr5-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['You compare.', 1.4],
    ['this series diverges, too.', 1.4],
    ['the test is blind.', 1.4],
  ],
  'FR-V5',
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
  eins: W('One over k squared and one over k'),
  harmD: W('The harmonic series diverges'),
  warum: W('Why should the series'),
  ihren: W('Euler found its value'),
  zumGl: W("Luckily, you don't"),
  abK: W('From k equal to two'),
  zerfaellt: W('And this fraction splits'),
  addiert: W('If you add up these'),
  uebrig: W('What is left is less'),
  unter: W('So the partial sums of'),
  wachsen: W('They grow and run'),
  euler: W('Euler showed that'),
  major: W('This is the comparison test'),
  umgek: W('Conversely, if it lies'),
  wurzel: W('One over root k is greater'),
  beste: W('The best series to'),
  nimm: W('Take k over two to the k'),
  wieStark: W('How much does each'),
  quot: W('The quotient is k plus one'),
  abDritten: W('From the third summand'),
  liegt: W('So the series lies below'),
  dasIstQ: W('This is the ratio test'),
  beiK: W('For one over k and one over k squared, however'),
  eineD: W('One series diverges'),
  blind: W('If the quotient is one, the test'),
  ganz: W('It is quite different'),
  quot2: W('The quotient is two over k plus one'),
  parts: W('The partial sums are one, three'),
  eQ: W('This is E squared'),
  zwei: W('Two completely different'),
  warumE: W('Why, the end of'),
  schluss: W("If you don't know the value of"),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
