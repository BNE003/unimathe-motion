// Zeitplan von IR-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iir3-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['Integralrechnung.', 1.3],
    ['ist der Kosinus.', 1.3],
    ['in einer Zeile.', 1.3],
    ['nachweislich nicht.', 1.2],
  ],
  'IR-V3',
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
  schieb: W('Schieb die rechte'),
  flfn: W('Die Flächenfunktion A'),
  wie: W('Wie schnell wächst'),
  rueckt: W('Rückt die Grenze'),
  fast: W('Er ist fast'),
  zuw: W('Der Zuwachs geteilt'),
  abl: W('Die Ableitung der'),
  haupt: W('Das ist der Hauptsatz'),
  lies: W('Lies ihn am'),
  solange: W('Solange der Kosinus'),
  pihalb: W('Bei pi halbe'),
  danach: W('Danach kommen negative'),
  diese: W('Diese Flächenfunktion ist'),
  kein: W('Kein Zufall'),
  daraus: W('Daraus wird eine'),
  jede: W('Jede Funktion F'),
  zwei: W('Zwei Stammfunktionen unterscheiden'),
  diff: W('In der Differenz'),
  also: W('Also ist das'),
  fuer: W('Für x Quadrat'),
  genau: W('Genau der Wert'),
  eine: W('Eine Stammfunktion gibt'),
  hin: W('Hinschreiben kann man'),
  bei: W('Bei E hoch'),
  schluss: W('Die Fläche wächst genau'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
