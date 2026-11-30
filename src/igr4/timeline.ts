// Zeitplan von GR-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igr4-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['das Bild dahinter ist einfach.', 1.4],
    ['Zwölf ist vier mal drei.', 1.4],
    ['heißen Nebenklassen.', 1.4],
  ],
  'GR-V4',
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
  kann: W('Kann diese Uhr'),
  dreieck: W('Kann das Dreieck'),
  antwort: W('Die Antwort ist'),
  nimm: W('Nimm die Untergruppe'),
  versch: W('Verschiebe es um eins'),
  daraus: W('Daraus wird eins'),
  um2: W('Um zwei verschoben'),
  um3: W('um drei ergibt'),
  vier: W('Vier Kopien'),
  zusammen: W('und zusammen ist'),
  zwoelf: W('Zwölf ist vier'),
  kein: W('Das ist kein Glück'),
  erstens: W('Erstens hat jede'),
  denn: W('denn Verschieben lässt'),
  zweitens: W('Zweitens sind zwei'),
  um5: W('Verschiebt man um fünf'),
  teilen: W('Teilen sich zwei Kopien'),
  also: W('Also zerlegen die'),
  groesse: W('Die Größe der Gruppe ist'),
  deshalb: W('Deshalb teilt die Größe'),
  lagr: W('Das ist der Satz'),
  neben: W('Die verschobenen Kopien'),
  beim: W('Beim Dreieck geht'),
  dreh: W('Die Drehungen bilden'),
  einzige: W('Ihre einzige weitere'),
  sechs23: W('Sechs ist zwei mal drei'),
  nicht: W('Die Untergruppe aus dem Nichtstun'),
  sechs32: W('Sechs ist drei mal zwei'),
  vierE: W('Eine Untergruppe mit vier'),
  folgt: W('Daraus folgt auch'),
  weg: W('denn sein Weg'),
  prim: W('Und ist die Größe einer Gruppe'),
  zykl: W('Sie ist zyklisch'),
  schluss: W('Untergruppen zerlegen die Gruppe in'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
