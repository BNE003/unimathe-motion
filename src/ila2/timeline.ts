// Zeitplan von LA-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ila2-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['das ist vier, zwei.', 1.4],
    ['legen die ganze Abbildung fest.', 1.4],
    ['Bauanleitung aus der Basis.', 1.4],
  ],
  'LA-V2',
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
  gegeben: W('Angenommen, wir wissen'),
  b1: W('Der Pfeil B eins'),
  b2: W('Und der Pfeil B zwei'),
  frage: W('Wohin geht dann'),
  v: W('Nehmen wir V gleich'),
  bauen: W('Aus B eins und B zwei'),
  schraeg: W('Im schrägen Gitter'),
  linear: W('Weil die Abbildung linear'),
  zweimal: W('Aus zweimal B eins wird'),
  landet: W('V landet also'),
  jeder: W('Und so geht es mit jedem'),
  wandert: W('Das ganze schräge Gitter wandert'),
  zwei: W('Zwei Pfeile legen'),
  matrix: W('Daraus bekommen wir'),
  e1: W('E eins ist ein halbes'),
  e2: W('E zwei ist ein halbes'),
  spalten: W('Das sind die Spalten'),
  frei: W('Die Bilder einer Basis darf'),
  genau: W('Zu jeder Wahl gibt es'),
  merkt: W('Eine lineare Abbildung merkt'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
