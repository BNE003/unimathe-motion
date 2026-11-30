// Zeitplan von IN-V5. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iin5-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['alle fünf dieselbe Farbe.', 1.4],
    ['hinter der ersten Karte.', 1.4],
    ['gar keine Hilfe.', 1.4],
  ],
  'IN-V5',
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
  beruehmt: W('Ein berühmter Beweis'),
  genauer: W('Genauer: In jeder'),
  anfang: W('Der Anfang: Ein einzelnes'),
  schritt: W('Der Schritt: Nimm'),
  ohneL: W('Ohne das letzte bleiben'),
  ohneE: W('Ohne das erste bleiben'),
  mitte: W('Die Pferde in der Mitte'),
  stimmt: W('Anfang und Schritt, also'),
  natuerlich: W('Natürlich nicht'),
  pruefen: W('Prüfen wir den Schritt'),
  ohneZ: W('Ohne das zweite bleibt'),
  leer: W('aber ihre Schnittmenge'),
  keinP: W('Es gibt kein Pferd'),
  pfeil: W('Der Pfeil von eins zu zwei'),
  reisst: W('Die Kette reißt direkt'),
  manchmal: W('Manchmal hilft'),
  prod: W('Jede Zahl ab zwei'),
  zwoelf: W('Zwölf ist drei mal vier'),
  elf: W('Dass elf ein Produkt'),
  aber: W('Aber die Drei und die Vier'),
  zerlegt: W('Drei ist prim'),
  also: W('Also ist zwölf gleich'),
  stark: W('Bei der starken Induktion'),
  prim: W('Eine Primzahl braucht'),
  fragen: W('Drei Fragen an jeden'),
  q1: W('Stimmt der Anfang?'),
  q2: W('Gilt der Schritt für jedes'),
  q3: W('Und wird die Voraussetzung'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
