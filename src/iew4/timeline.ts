// Zeitplan von EW-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';
import {prog} from '../ds/motion';

export const VOICE = 'voice/iew4-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['die erste Spalte von A.', 1.4],
    ['setzt sich durch.', 1.4],
    ['mal P hoch minus eins.', 1.4],
  ],
  'EW-V4',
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
  frage: W('Was ist A hoch zehn'),
  zehnmal: W('Zehnmal multiplizieren'),
  eigen: W('Die Eigenvektoren nehmen'),
  uebers: W('Zuerst übersetzen wir'),
  zerlegen: W('Wir zerlegen den Pfeil'),
  halb1: W('ein halb mal eins, eins'),
  halb2: W('und minus ein halb'),
  wirkt: W('Jetzt wirkt A'),
  dreifach: W('Der Anteil auf eins, eins wird'),
  zusammen: W('Zusammengesetzt ergibt'),
  spalte: W('genau die erste Spalte'),
  noch: W('Und noch einmal'),
  jedes: W('Der erste Anteil wird jedes'),
  nach3: W('Nach drei Schritten'),
  dreht: W('Der Pfeil dreht sich'),
  groesst: W('denn der größte Eigenwert'),
  matrizen: W('In Matrizen geschrieben'),
  pinv: W('P hoch minus eins übersetzt'),
  dstreckt: W('D streckt'),
  pzur: W('P übersetzt zurück'),
  formel: W('A hoch k ist also'),
  k10: W('Für k gleich zehn'),
  ohne: W('Ohne eine einzige'),
  diag: W('Diagonalisieren heißt also'),
  dort: W('Dort wird jede Potenz'),
  voiceEnd: TL.voiceEnd,
};
// Exponent s: wie oft A schon gewirkt hat (stetig, für die Animation)
export const sAt = (t: number) =>
  prog(t, T.dreifach + 0.3, 2.0) + prog(t, T.noch + 0.2, 1.3) + prog(t, T.noch + 1.7, 1.3) + 7 * prog(t, T.k10 + 0.4, 3.0);
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
