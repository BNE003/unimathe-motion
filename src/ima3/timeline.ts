// Zeitplan von MA-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ima3-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['through exactly this point.', 1.6],
    ['The solution is one, two, three.', 1.4],
    ['There is no solution.', 1.6],
  ],
  'MA-V3',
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
  // S1
  sys: W('A system of equations with three'),
  g1: W('X plus Y plus Z equals six'),
  g2: W('two X plus Y minus Z'),
  g3: W('and X minus Y plus two Z'),
  ebene: W('Each of these equations describes'),
  allen: W('A solution must lie on all'),
  punkt: W('Here they meet'),
  // S2
  gauss: W('Gaussian elimination replaces'),
  zuerst: W('First, we subtract'),
  was: W('What happens to'),
  dreht: W('It rotates'),
  jeder: W('Every point on this line'),
  keinX: W('The new equation no longer'),
  parallel: W("That's why its plane"),
  // S3
  dritte: W('Now the third row minus'),
  auch: W('The third plane, too'),
  nichtBewegt: W('The common point has not'),
  jedeDrehung: W('Every rotation was'),
  // S4
  zweiter: W('In the second step, we'),
  nochmal: W('The third plane rotates once more'),
  sieben: W('Its equation is now'),
  // S5
  ablesen: W('From here, we read'),
  z3: W('The horizontal plane fixes'),
  y2: W('At this height, the second'),
  x1: W('The first plane meets'),
  loesung: W('The solution is one, two, three'),
  // S6
  veraendert: W('The equations have changed'),
  gleich: W('What stayed the same'),
  rueck: W('And because every step'),
  // S7
  nichtImmer: W("Three planes don't always"),
  summe: W('If the third equation is the sum'),
  nullNull: W('Elimination turns it into the row zero'),
  wegfallen: W('This plane drops out'),
  groesser: W('But if the right-hand side'),
  prisma: W('The three planes form a prism'),
  nullEins: W('and elimination gives zero'),
  keine: W('There is no solution'),
  // S8
  regel: W('So adding a multiple'),
  vertauschen: W('Swapping rows and'),
  bleibt: W('The solution set always'),
  einfacher: W('Only its description'),
  voiceEnd: TL.voiceEnd,
};

export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
