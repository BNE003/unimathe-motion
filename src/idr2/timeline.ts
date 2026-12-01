// Zeitplan von DR-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/idr2-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['der nicht zählt.', 1.4],
    ['mal innere Ableitung.', 1.4],
    ['nicht E.', 1.4],
  ],
  'DR-V2',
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
  warum: W('Warum ist die'),
  probe: W('Probe: x mal'),
  produkt: W('Das Produkt der'),
  falsch: W('Falsch.'),
  stell: W('Stell dir u'),
  wachsen: W('Wachsen beide Seiten'),
  streifen: W('ein Streifen der'),
  streifen2: W('ein Streifen der', 1),
  ecke: W('ein winziges'),
  teilt: W('Teilt man durch'),
  ustrich: W('u Strich mal'),
  eck: W('Das Eckstück ist'),
  genau: W('Und genau dieses'),
  ketten: W('Jetzt Verkettungen'),
  danach: W('Danach streckt f'),
  zwei: W('Zwei Streckungen hintereinander'),
  regel: W('Das ist die Kettenregel'),
  sinus: W('Beispiel: Sinus von'),
  innere: W('Die innere Funktion'),
  abl: W('Die Ableitung ist'),
  ehoch: W('Und E hoch'),
  aeussere: W('Die äußere Funktion'),
  beiX: W('Bei x gleich eins'),
  schluss: W('Beim Produkt zählen'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
