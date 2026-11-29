// Zeitplan von LG-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ilg3-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['jede Spalte hat einen Punkt.', 1.4],
    ['ein anderer Satz.', 1.4],
    ['größer als alle X.', 1.4],
  ],
  'LG-V3',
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
  quant: W('Mit Quantoren spricht'),
  spiel: W('Lies sie als Spiel'),
  gegner: W('Bei für alle wählt'),
  reihen: W('Gewählt wird in der Reihenfolge'),
  hier: W('Hier sind vier Schlösser'),
  punkt: W('Ein Punkt im Gitter heißt'),
  zujedem: W('Zu jedem Schloss gibt es'),
  zeigt: W('Der Gegner zeigt'),
  gelingt: W('Das gelingt immer'),
  tausch: W('Jetzt tauschen wir'),
  esgibt: W('Es gibt einen Schlüssel, der'),
  zuerst: W('Jetzt musst du zuerst'),
  sucht: W('Danach sucht der Gegner'),
  keine: W('Hier ist keine Zeile voll'),
  dieselben: W('Dieselben Zeichen'),
  general: W('Erst ein Generalschlüssel'),
  mitihr: W('Mit ihr hat automatisch'),
  aus: W('Aus es gibt, für alle'),
  umgekehrt: W('Umgekehrt nicht'),
  reell: W('Dasselbe über den reellen'),
  ygx: W('Y größer X ist'),
  senk: W('Jede senkrechte Linie'),
  waag: W('Aber keine waagerechte'),
  vern: W('Und die Verneinung?'),
  tauscht: W('Sie tauscht die Rollen'),
  nichtjede: W('Nicht jede Spalte hat'),
  ausfa: W('Aus für alle wird'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
