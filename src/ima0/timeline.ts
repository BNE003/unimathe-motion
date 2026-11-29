// Zeitplan von MA-V0 (Intro). Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ima0-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.2,
  [
    ['Sie bewegen die ganze Ebene.', 1.2],
    ['auf eine Gerade.', 1.0],
  ],
  'MA-V0',
);
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;

export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  // S1
  tab: W('Eine Matrix sieht aus'),
  zahlen: W('vier Zahlen'),
  aber: W('Aber diese Zahlen'),
  bewegen: W('Sie bewegen die ganze Ebene'),
  // S2
  sp1: W('Die erste Spalte sagt'),
  sp2: W('Die zweite Spalte sagt'),
  gitter: W('Und das ganze Gitter folgt'),
  allem: W('mit allem, was darauf liegt'),
  // S3
  andere: W('Andere Zahlen, andere Bewegung'),
  dreht: W('Diese Matrix dreht'),
  spiegelt: W('diese spiegelt'),
  drueckt: W('und diese drückt alles'),
  // S4
  lektion: W('In dieser Lektion siehst du'),
  zwei: W('Warum ein Gleichungssystem zwei Bilder'),
  produkt: W('Warum das Produkt zweier'),
  gauss: W('Was das Gauß-Verfahren'),
  rueck: W('Und wann man eine Bewegung'),
  // S5
  fangen: W('Fangen wir mit der Tabelle an'),
  voiceEnd: TL.voiceEnd,
};

export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
