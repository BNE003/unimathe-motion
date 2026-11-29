// Zeitplan von MG-V5. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/img5-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['im Abstand drei.', 1.4],
    ['ergeben eine Äquivalenzrelation.', 1.6],
    ['ohne Lücke und ohne Überlappung.', 1.4],
  ],
  'MG-V5',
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
  rel: W('Eine Relation sagt'),
  punkte: W('Wie eine Abbildung lässt sie'),
  gleich: W('Die Gleichheit auf den ganzen'),
  kleiner: W('Kleiner gleich ist alles'),
  drei: W('Jetzt nehmen wir diese Relation'),
  streifen: W('Im Gitter entstehen Streifen'),
  eigen: W('Drei Eigenschaften machen'),
  reflexiv: W('Reflexiv:'),
  symm: W('Symmetrisch:'),
  nicht: W('Bei kleiner gleich ist das nicht'),
  trans: W('Transitiv:'),
  aequiv: W('Alle drei zusammen'),
  spalte: W('Lies jetzt eine Spalte ab'),
  null: W('Die Spalte über der Null'),
  dreiS: W('Die Spalte über der Drei'),
  nurdrei: W('Es gibt nur drei verschiedene'),
  klassen: W('Das sind die drei Äquivalenzklassen'),
  zerlegen: W('Sie zerlegen die ganzen Zahlen'),
  gegen: W('Wie wichtig dabei die Transitivität'),
  nachbar: W('Nennen wir zwei Zahlen benachbart'),
  nulleins: W('Die Null ist mit der Eins'),
  ueber: W('Die Gruppen überlappen sich'),
  wickeln: W('Zum Schluss wickeln wir'),
  punkt: W('Jede Klasse fällt auf'),
  objekte: W('Aus unendlich vielen Zahlen'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
