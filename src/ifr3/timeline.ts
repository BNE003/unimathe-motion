// Zeitplan von FR-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ifr3-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['zwei, fünf, elf.', 1.4],
    ['ohne den Grenzwert zu kennen.', 1.4],
    ['ergibt konvergent.', 1.4],
  ],
  'FR-V3',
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
  gesucht: W('Gesucht ist eine Zahl'),
  heron: W('Heron von Alexandria'),
  quadratM: W('Ein Quadrat mit dieser Fläche'),
  beginne: W('Beginne mit einem Rechteck'),
  zuLang: W('Es ist zu lang und zu schmal'),
  nimm: W('Nimm als neue Länge'),
  damit: W('Damit die Fläche zwei bleibt'),
  wieder: W('Wiederhole das'),
  fuenfh: W('dann fünfhundertsiebenundsiebzig'),
  werden: W('Die Rechtecke werden zu Quadraten'),
  stellen: W('und die Zahl der richtigen'),
  konv: W('Konvergiert diese Folge?'),
  neue: W('Die neue Länge ist der Mittelwert'),
  bleibt: W('Und sie bleibt immer über'),
  breite: W('Die Breite wächst von eins an'),
  faellt: W('Die Folge fällt und ist'),
  eine: W('Eine Folge, die immer nur fällt'),
  sieK: W('Sie konvergiert, und das wissen'),
  vorsicht: W('Aber Vorsicht'),
  schacht: W('Auf der Zahlengeraden schachteln'),
  amEnde: W('Am Ende bleibt genau ein Punkt'),
  wer: W('Wer nur die Brüche kennt'),
  will: W('Die Folge will dorthin'),
  reell: W('Die reellen Zahlen haben keine Löcher'),
  voll: W('Das heißt Vollständigkeit'),
  jetzt: W('Jetzt liefert die Vorschrift'),
  wenn: W('Wenn die Folge gegen A strebt'),
  mittel: W('A ist also der Mittelwert'),
  daraus: W('Daraus folgt A Quadrat'),
  imBild: W('Im Bild ist das der Punkt'),
  reihen: W('Die Reihenfolge ist wichtig'),
  nimmV: W('Nimm die Vorschrift'),
  dieselbe: W('Dieselbe Rechnung gibt'),
  aberF: W('Aber die Folge läuft'),
  gar: W('Sie konvergiert gar nicht'),
  fix: W('Die Fixpunktgleichung sagt nur'),
  schluss: W('Erst Konvergenz zeigen, dann'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
