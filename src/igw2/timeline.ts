// Zeitplan von GW-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igw2-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['Deckel oder Boden.', 1.4],
    ['verlangt das Spiel nicht.', 1.4],
    ['genauso schief.', 1.4],
  ],
  'GW-V2',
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
  folgen: W('Bei Folgen hat'),
  funk: W('Bei Funktionen gibt'),
  spiel: W('Das Spiel geht'),
  gegner: W('Der Gegner legt'),
  du: W('Du antwortest'),
  gewinnst: W('Du gewinnst'),
  stelle: W('Die Stelle a selbst'),
  kasten: W('Zusammen bilden'),
  gerade: W('Zuerst eine Gerade'),
  abst5: W('Der Abstand zu fünf'),
  waehlst: W('Also wählst du'),
  eps03: W('Für Epsilon gleich null Komma drei'),
  flach: W('Eine flachere Gerade'),
  steil: W('Je steiler'),
  kurve: W('Jetzt eine Kurve'),
  abst9: W('Der Abstand zu neun'),
  faktor: W('Der zweite Faktor'),
  trick: W('Der Trick'),
  liegt: W('Dann liegt x'),
  reicht: W('Also reicht'),
  eps1: W('Für Epsilon gleich eins'),
  wand: W('Die rechte Wand'),
  siebtel: W('Ein Siebtel'),
  sprung: W('Und wenn es keinen'),
  betrag: W('Betrag von x durch x'),
  behaupt: W('Behauptest du'),
  egal: W('Egal wie schmal'),
  links: W('Links von null'),
  anderes: W('Für jedes andere'),
  schluss: W('Zu jedem Epsilon gibt'),
  erst: W('Erst kommt'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
