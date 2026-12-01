// Zeitplan von IR-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iir2-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['über den Betrag.', 1.3],
    ['in der Differentialrechnung.', 1.3],
    ['sieben vier sieben.', 1.4],
  ],
  'IR-V2',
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
  auf: W('Ein Aufzug fährt'),
  sinus: W('Seine Geschwindigkeit ist'),
  unter: W('Die Streifen unter'),
  von: W('Von null bis pi'),
  vonpi: W('von pi bis'),
  ganze: W('Über die ganze'),
  keine: W('Das ist keine'),
  gefahren: W('Gefahren ist er'),
  wer: W('Wer eine Fläche'),
  selbst: W('Das Integral selbst'),
  mittel: W('Jetzt eine andere'),
  stell: W('Stell dir die'),
  setz: W('Lass es sich'),
  berg: W('Der Berg in'),
  hoehe: W('Seine Höhe ist'),
  stetig: W('Weil der Sinus'),
  dass: W('Dasselbe Bild liefert'),
  liegt: W('E hoch minus x'),
  also: W('Also liegt das'),
  ausr: W('Ausrechnen kann man'),
  schluss: W('Das Integral zählt jeden'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
