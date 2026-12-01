// Zeitplan von FR-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ifr1-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['wie beliebig nah.', 1.4],
    ['noch die Null meidet.', 1.4],
    ['immer eine größte.', 1.4],
  ],
  'FR-V1',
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
  aus: W('Aus der Lektion Logik'),
  gewinnst: W('Gewinnst du gegen jedes'),
  aberWas: W('Aber was bedeutet das'),
  erste: W('Die erste:'),
  einsN: W('Eins durch n kommt der Null'),
  aberAuch: W('aber auch der minus eins'),
  abstand: W('Der Abstand zu minus eins'),
  schrumpft: W('Er schrumpft mit jedem'),
  inEinen: W('In einen Schlauch der Breite'),
  immerN: W('Immer näher ist nicht'),
  zweite: W('Die zweite:'),
  schau: W('Schau dir diese Folge an'),
  springt: W('Sie springt immer wieder'),
  trotz: W('Trotzdem liegt sie'),
  konv: W('Sie konvergiert, obwohl'),
  ende: W('Was zählt, ist nur das Ende'),
  ersetze: W('Ersetze die ersten tausend'),
  amGw: W('Am Grenzwert ändert das'),
  eig: W('Konvergenz ist eine Eigenschaft'),
  daraus: W('Daraus folgt auch'),
  abEinem: W('Ab einem N liegt alles'),
  wie: W('Wie findet man N?'),
  nimm: W('Nimm die Folge'),
  ihr: W('Ihr Abstand zu zwei'),
  dasIst: W('Das ist wieder eine Folge'),
  statt: W('Statt diese Ungleichung'),
  fuenf: W('Fünf durch n plus drei ist kleiner'),
  fuerEps: W('Für Epsilon gleich null Komma eins'),
  kleinste: W('Das kleinste mögliche N'),
  aber: W('Aber im Spiel musst'),
  schluss: W('Eine Folge konvergiert, wenn sie'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
