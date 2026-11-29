// Zeitplan von MG-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/img3-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['die Eins und die Drei gar nicht.', 1.4],
    ['In jeder Spalte liegt genau ein Punkt.', 1.6],
    ['die Wurzelfunktion.', 1.4],
  ],
  'MG-V3',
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
  def: W('Eine Abbildung von A nach B'),
  pfeil: W('Im Pfeildiagramm heißt das'),
  fehlt: W('Fehlt bei einem Element'),
  zwei: W('Gehen von einem Element zwei'),
  rechts: W('Rechts dagegen ist alles'),
  getroffen: W('Die Zwei wird zweimal'),
  drehen: W('Jetzt drehen wir B nach oben'),
  gitter: W('und dazwischen entsteht'),
  punkt: W('Jeder Pfeil wird zu einem Punkt'),
  einszwei: W('Der Pfeil von eins nach zwei'),
  regel: W('Die Regel der Abbildung'),
  unendlich: W('Das funktioniert auch mit'),
  parabel: W('Die Punkte von X Quadrat'),
  hyper: W('Bei eins durch X'),
  null: W('Eine Abbildung wird daraus erst'),
  liegend: W('Und bei der liegenden Parabel'),
  obere: W('Erst die obere Hälfte'),
  bild: W('Das Gitter zeigt auch Bild'),
  spalten: W('Für das Bild wählt man'),
  urbild: W('Für das Urbild geht man'),
  vier: W('Das Urbild der Vier'),
  minus: W('Das Urbild von minus eins'),
  immer: W('Ein Urbild gibt es also immer'),
  fazit: W('Die Spalten sagen also'),
  naechst: W('Was die Zeilen verraten'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
