// Zeitplan von GR-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igr1-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['wieder eine ganze Zahl.', 1.4],
    ['Jedes hat sein eigenes.', 1.4],
    ['keine ganze Zahl.', 1.4],
  ],
  'GR-V1',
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
  drei: W('Drei Welten'),
  dreieck: W('Ein Dreieck, das'),
  uhr: W('Eine Uhr mit'),
  zahlen: W('Und die ganzen Zahlen'),
  ueberall: W('Überall kann man'),
  zweimal: W('Zweimal um'),
  neun: W('Neun Uhr und'),
  wieder: W('wieder eine Drehung'),
  dreiplus: W('Drei plus vier'),
  bleibt: W('Und das Ergebnis bleibt'),
  nichts: W('Überall gibt es auch'),
  wichtig: W('Wichtig ist, dass'),
  quant: W('Wie im Quantorenspiel'),
  erst: W('Erst wird das neutrale'),
  rueck: W('Und alles lässt sich'),
  hundert: W('Hundertzwanzig Grad nimmt'),
  fuenfS: W('fünf Stunden mit'),
  plusD: W('plus drei mit'),
  umgek: W('Hier ist die Reihenfolge'),
  erstk: W('Erst kommt das Element'),
  jedes: W('Jedes hat sein eigenes'),
  vierte: W('Die vierte Regel'),
  drei3: W('Bei drei Schritten'),
  nf: W('Neun plus fünf, dann'),
  fs: W('Fünf plus sieben zuerst'),
  klam: W('Klammern sind egal'),
  bew: W('Bei Bewegungen gilt'),
  selbst: W('Selbstverständlich ist sie'),
  minus2: W('Drei minus eins zuerst'),
  mult: W('Und bei der Multiplikation'),
  halb: W('denn ein halb'),
  def: W('Damit haben wir die Definition'),
  gruppe: W('Eine Gruppe ist eine Menge'),
  komm: W('Dass A verknüpft mit B'),
  sobald: W('Sobald man das Dreieck'),
  schluss: W('Verknüpfen, nichts tun'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
