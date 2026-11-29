// Zeitplan von LA-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ila3-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['alles, was verschwindet.', 1.4],
    ['Das Bild ist die ganze Ebene.', 1.4],
    ['gilt für jede lineare Abbildung.', 1.4],
  ],
  'LA-V3',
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
  abb: W('Diese Abbildung schickt'),
  drei: W('Drei Zahlen gehen'),
  boden: W('Die Ebene zeigen wir'),
  alle: W('Bilden wir alle Punkte'),
  sinkt: W('Die Punktwolke sinkt'),
  schrumpfen: W('Dabei fällt etwas auf'),
  kern: W('Besonders die Gerade'),
  null: W('Jeder ihrer Punkte landet'),
  rechne: W('Rechne nach'),
  istKern: W('Diese Gerade ist der Kern'),
  parallele: W('Jede Parallele zum Kern'),
  differenz: W('Zwei Punkte haben genau'),
  ankommt: W('Und was kommt an?'),
  bilder: W('Die Bilder der drei'),
  schon: W('Schon das erste'),
  spannen: W('Sie spannen den ganzen'),
  ganze: W('Das Bild ist die ganze'),
  zaehlen: W('Zählen wir Richtungen'),
  raum: W('Der Raum hat drei'),
  eine: W('Eine verschwindet im Kern'),
  summe: W('Eins plus zwei ist drei'),
  satz: W('Das ist der Dimensionssatz'),
  darum: W('Darum kann eine lineare'),
  injektiv: W('Injektiv ist eine lineare'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
