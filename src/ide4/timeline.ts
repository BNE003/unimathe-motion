// Zeitplan von DE-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ide4-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['Am Ende hat es die Fläche sechs.', 1.4],
    ['ein Halb, der Kehrwert.', 1.4],
    ['viermal die Determinante von A.', 1.4],
  ],
  'DE-V4',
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
  zwei: W('Zwei Abbildungen'),
  frage: W('Was passiert, wenn wir erst B'),
  bQ: W('B macht aus dem Einheitsquadrat'),
  aS: W('A streckt alles'),
  ende: W('Am Ende hat es die Fläche sechs'),
  formel: W('Die Determinante von A mal B ist also'),
  egal: W('Flächenfaktoren werden multipliziert'),
  mehr: W('Daraus folgt gleich mehr'),
  inverse: W('Die Inverse von A muss'),
  halb: W('Ihre Determinante ist ein Halb'),
  falle: W('Und eine Falle'),
  beide: W('Wer die ganze Matrix verdoppelt'),
  vier: W('seine Fläche ist vier'),
  regel: W('In der Ebene ist die Determinante'),
  gitter: W('Schließlich hängt der Flächenfaktor'),
  basis: W('Darum hat dieselbe Abbildung'),
  merke: W('Merke: Bei Produkten'),
  summen: W('Bei Summen gilt das nicht'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
