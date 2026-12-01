// Zeitplan von DR-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/idr4-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['der mittleren Steigung ist.', 1.4],
    ['eins oder minus eins.', 1.4],
    ['der Integralrechnung.', 1.4],
  ],
  'DR-V4',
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
  du: W('Du fährst hundertzwanzig'),
  mal: W('Mal fährst du'),
  zeigt: W('Zeigt dein Tacho'),
  zeichne: W('Zeichne die gefahrene'),
  sek: W('Die Sekante vom'),
  versch: W('Verschiebe diese Gerade'),
  dort: W('Dort ist die'),
  satz: W('Das ist der'),
  istF: W('Ist f auf'),
  auf: W('Auf ihm beruht'),
  gemessen: W('Gemessen werden nur'),
  zehn: W('Wer zehn Kilometer'),
  also: W('Also war er'),
  braucht: W('Der Satz braucht'),
  betrag: W('Beim Betrag von'),
  wichtig: W('Die wichtigste Folgerung'),
  istAbl: W('Ist die Ableitung'),
  denn: W('Denn zwischen zwei'),
  daraus: W('Daraus folgt'),
  plusC: W('Das ist das'),
  schluss: W('Die mittlere Steigung'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
