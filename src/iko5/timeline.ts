// Zeitplan von KO-V5. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iko5-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['Alpha Quadrat ist Alpha plus eins.', 1.4],
    ['der Körper mit vier Elementen.', 1.4],
    ['P hoch N Elemente.', 1.4],
  ],
  'KO-V5',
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
  uhr4: W('Die Uhr mit vier Stunden ist kein'),
  faltet: W('Mal zwei faltet sie'),
  gibt: W('Gibt es trotzdem'),
  bauen: W('Wir bauen ihn'),
  bits: W('Ausgangspunkt ist der kleinste'),
  gesucht: W('Gesucht ist eine Gleichung'),
  poly: W('X Quadrat plus X plus eins ergibt'),
  alpha: W('Also erfinden wir eine Lösung'),
  regel: W('Alpha Quadrat ist Alpha plus eins'),
  neue: W('Die neuen Zahlen sind A plus B Alpha'),
  vier: W('Das sind genau vier'),
  addiert: W('Addiert wird bitweise'),
  mult: W('Und das Multiplizieren'),
  m1: W('Mal Alpha macht aus der Eins'),
  m2: W('Aus Alpha wird Alpha Quadrat'),
  m3: W('Und aus Alpha plus eins wird'),
  drehen: W('Die drei Elemente außer null drehen'),
  nichts: W('Nichts fällt aufeinander'),
  koerper: W('Das ist der Körper mit vier'),
  groesse: W('Mit der Uhr mit vier Stunden hat er'),
  dort: W('Dort ist eins plus eins gleich zwei'),
  char4: W('Eine Charakteristik vier'),
  wieviele: W('Wie viele Elemente kann'),
  seine: W('Seine Charakteristik ist eine'),
  nimm: W('Nimm ein Element Alpha dazu'),
  dann: W('Dann sind die Ausdrücke'),
  koord: W('Wie bei Koordinaten'),
  sechs: W('Und sechs?'),
  muesste: W('Die Charakteristik müsste'),
  bei3: W('Bei drei gäbe es'),
  bei2: W('Bei zwei gäbe es'),
  lagrange: W('Vier teilt aber nicht'),
  keinen: W('Einen Körper mit sechs Elementen gibt es nicht'),
  d256: W('Mit zweihundertsechsundfünfzig'),
  schluss: W('Ein endlicher Körper hat P hoch N'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
