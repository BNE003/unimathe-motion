// Zeitplan von GW-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igw4-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['sondern ein Auftrag.', 1.4],
    ['einfach eins.', 1.4],
    ['halb so schnell wie x.', 1.4],
  ],
  'GW-V4',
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
  setzt: W('Setzt man in'),
  viele: W('Viele schließen'),
  falsch: W('Beides ist falsch'),
  schau: W('Schau dir drei'),
  alle: W('Alle drei sind'),
  erste: W('Der erste strebt'),
  kommt: W('Es kommt darauf'),
  auftrag: W('Null durch null ist kein'),
  w1: W('Erstes Werkzeug'),
  beide: W('Zähler und Nenner werden'),
  ringe: W('Aus der Lektion Ringe'),
  faktor: W('x Quadrat minus vier ist'),
  nach: W('Nach dem Kürzen'),
  erlaubt: W('Kürzen ist erlaubt'),
  sonst: W('Überall sonst'),
  w2: W('Zweites Werkzeug'),
  nichts: W('Hier lässt sich'),
  erw: W('Erweitere mit'),
  binom: W('Nach der dritten'),
  bleibt: W('Übrig bleibt'),
  halb: W('Der Zähler verschwindet'),
  w3: W('Drittes Werkzeug'),
  sinus: W('Sinus von eins durch x hat'),
  aber: W('Aber er bleibt'),
  malx: W('Mal x liegt'),
  trichter: W('Dieser Trichter'),
  null: W('Der Grenzwert ist null'),
  produkt: W('Den Produktsatz'),
  schluss: W('Null durch null heißt'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
