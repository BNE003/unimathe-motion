// Zeitplan von KO-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iko4-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['root two becomes two.', 1.4],
    ['form a field.', 1.4],
    ['This is not a field.', 1.4],
  ],
  'KO-V4',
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
  gl: W('The equation X squared equals two'),
  logik: W('You proved this in'),
  tun: W('What can you do'),
  erfindet: W('You invent a solution'),
  nenne: W('Call it root two'),
  mit: W('With the new number'),
  ebene: W('You can draw them'),
  addiert: W('Addition is done'),
  beim: W('When multiplying, you'),
  quadrat: W('The square of one plus'),
  bewegung: W('Times root two is a movement'),
  teilen: W('Dividing is where'),
  was: W('What is one divided'),
  mult: W('Multiply by one minus'),
  ergibt: W('That gives one minus two'),
  versch: W('The root has disappeared'),
  also: W('So one divided by'),
  probe: W('As a check'),
  allg: W('In general, A plus B'),
  koennte: W('Could it be zero'),
  nur: W('Only if A over B'),
  genau: W('But that is exactly'),
  weil: W('Because the equation had'),
  bilden: W('The new numbers form'),
  rezept: W('The same recipe turns'),
  erfindetI: W('so you invent I'),
  naechste: W('That is the topic'),
  vorsicht: W('But be careful'),
  f5: W('On the clock with five hours, two times'),
  schon: W('already has a solution'),
  trotzdem: W('If you invent an I'),
  zwei: W('Two non-zero factors'),
  kein: W('This is not a field'),
  drei: W('On the clock with three'),
  schluss: W('If an equation has no solution'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
