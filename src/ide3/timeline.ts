// Zeitplan von DE-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ide3-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['mit der Höhe vier Drittel.', 1.4],
    ['demselben Volumen wie vorher.', 1.4],
    ['Determinante der Matrix ist vier.', 1.4],
  ],
  'DE-V3',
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
  raum: W('Im Raum spannen drei'),
  matrix: W('Die Matrix mit den Spalten'),
  volumen: W('Wie groß ist sein Volumen'),
  regel: W('Wir benutzen dieselbe Regel'),
  geschert: W('Der Kasten wird nur geschert'),
  zuerst: W('Zuerst ziehen wir'),
  ebene: W('Beide liegen danach'),
  dann: W('Dann ziehen wir von der dritten'),
  oben: W('Jetzt zeigt sie gerade'),
  weitere: W('Mit weiteren Scherungen'),
  quader: W('Aus dem schiefen Spat'),
  vol: W('Sein Volumen ist zwei mal'),
  det: W('Die Determinante der Matrix ist vier'),
  bild: W('Das ist das Gauß-Verfahren'),
  vertausch: W('Nur Vertauschungen kippen'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
