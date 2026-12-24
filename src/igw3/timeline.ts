// Zeitplan von GW-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igw3-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['exist and are equal.', 1.4],
    ['right next to the point.', 1.4],
    ['it is not a ban.', 1.4],
  ],
  'GW-V3',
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
  betrag: W('The absolute value of x over x'),
  trotz: W('Still, you can'),
  rechts: W('From the right, all'),
  zwei: W('These are two'),
  gew: W('The ordinary'),
  eins: W('For one over x, it'),
  kommt: W('If x comes from'),
  zehn: W('ten at'),
  schreibt: W('You write'),
  keine: W('That is not a number'),
  hoehe: W('For every height'),
  links: W('From the left, the values'),
  quadrat: W('For one over x squared'),
  vorz: W('Which sign'),
  jetzt: W('Now x runs'),
  nimm: W('Take x squared'),
  teilt: W('If you divide'),
  naehert: W('The graph approaches'),
  schlauch: W('This is the tube game'),
  jedem: W('for every epsilon'),
  oft: W('You often hear'),
  rechne: W('Check it'),
  schneidet: W('The graph crosses'),
  sinus: W('Sine x over x'),
  asym: W('An asymptote describes'),
  schluss: W('Different things can'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
