// Zeitplan von FR-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ifr4-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['kommt zwei heraus.', 1.4],
    ['Schreibweise für die Eins.', 1.4],
    ['kommst du beliebig weit.', 1.4],
  ],
  'FR-V4',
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
  was: W('Was soll es heißen'),
  man: W('Man addiert sie nacheinander'),
  halbV: W('Ein halb, plus ein Viertel'),
  diese: W('Diese Zwischenergebnisse heißen'),
  abst: W('Der Abstand zu eins halbiert'),
  part: W('Die Partialsummen konvergieren gegen eins'),
  geo: W('Für die geometrische Reihe gibt'),
  nenne: W('Nenne ihre Summe S'),
  sIst: W('S ist eins plus Q'),
  nimmE: W('Nimm die Eins weg'),
  rest: W('Der Rest ist Q mal'),
  aus: W('Aus S gleich eins plus'),
  fuerQ: W('Für Q gleich ein halb'),
  mach: W('Mach dasselbe mit Q gleich zwei'),
  unsinn: W('Das ist Unsinn'),
  kurz: W('Der kurze Weg setzt voraus'),
  fehler: W('Das ist derselbe Fehler'),
  zwischen: W('Für Q zwischen minus eins'),
  auch: W('Auch null Komma neun Periode ist'),
  nachN: W('Nach n Neunen fehlt'),
  dieser: W('Dieser Abstand wird kleiner'),
  also: W('Also ist der Grenzwert eins'),
  reicht: W('Reicht es also'),
  stapel: W('Stapel Bauklötze'),
  oberste: W('Der oberste darf'),
  viertel: W('der darunter um ein Viertel'),
  sechstel: W('der dritte um ein Sechstel'),
  ganze: W('Der ganze Überhang'),
  schon: W('Schon bei vier Klötzen'),
  mit31: W('Mit einunddreißig Klötzen'),
  mit227: W('mit zweihundertsiebenundzwanzig'),
  genug: W('Mit genug Klötzen'),
  warum: W('Warum? Fasse'),
  drittel: W('Ein Drittel plus ein Viertel ist mehr'),
  fuenftel: W('ein Fünftel bis ein Achtel'),
  unendl: W('Unendlich viele Gruppen'),
  harm: W('Die harmonische Reihe divergiert'),
  schluss: W('Eine unendliche Summe ist der Grenzwert'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
