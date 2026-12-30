// Zeitplan von UR-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iur1-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.4,
  // Nur die drei Pausen aus dem Konzept, die Stimme läuft sonst ungeschnitten durch.
  [
    ['zehn hinaus.', 1.4],
    ['jetzt ihre Summe?', 3.0],
    ['rührt sich nicht.', 1.2],
  ],
  'UR-V1',
);
const {W, WE} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;

export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.2,
  rohre: W('Zwei Rohre'),
  drittes: W('ein drittes'),
  zweiL: W('Zwei Liter'),
  dreiL: W('drei Liter'),
  fuenf: W('fünf fließen'),
  pfeil: W('Dieser Zustand'),
  vier: W('Vier und eins'),
  zweiter: W('das ist ein zweiter'),
  alle: W('Alle möglichen'),
  ebene: W('bilden eine Ebene'),
  ursprung: W('sie geht durch'),
  addieren: W('Addieren wir'),
  landen: W('landen wir'),
  zehn: W('Zehn hinein'),
  zehnEnd: WE('zehn hinaus.'),
  leck: W('Jetzt bekommt'),
  langsam: W('Langsam geht'),
  sinkt: W('also sinkt'),
  sinktEnd: WE('die ganze Ebene.'),
  beide: W('Beide Zustände'),
  frage: W('Und wo liegt'),
  frageEnd: WE('jetzt ihre Summe'),
  unter: W('Unter der Ebene'),
  jeder: W('Jeder der beiden'),
  fehlen: W('der Summe fehlen'),
  nurEins: W('Die Ebene ist aber'),
  egal: W('Egal wie klein'),
  doppelt: W('Die Summe sinkt immer'),
  nurWenn: W('Nur wenn gar'),
  passt: W('passt beides'),
  istDamit: W('Ist damit'),
  schau: W('Schau auf den Weg'),
  zumZweiten: W('zum zweiten. Beiden'),
  beiden: W('Beiden fehlt'),
  abziehen: W('also fällt es'),
  hebt: W('Die Ebene hebt'),
  unterschied: W('aber der Unterschied'),
  ruhtEnd: WE('rührt sich nicht.'),
  dicht: W('Er liegt immer'),
  dichtEnd: WE('alten, dichten Ebene.'),
  darum: W('Darum genügt'),
  messung: W('einzige Messung'),
  andere: W('Alle anderen'),
  dazu: W('indem du einen'),
  soEine: W('So eine verschobene'),
  affin: W('heißt affiner'),
  kein: W('Sie ist kein'),
  gepaeck: W('aber sie hat einen'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 1.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
