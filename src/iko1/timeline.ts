// Zeitplan von KO-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iko1-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['der Fehler fällt auf.', 1.4],
    ['dort ein Nullteiler.', 1.4],
    ['keine andere passt.', 1.4],
  ],
  'KO-V1',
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
  auf: W('Auf der Rückseite vieler'),
  merk: W('Merkwürdig ist das X'),
  pruef: W('Es ist eine Prüfziffer'),
  wie: W('Wie, zeigt ein Blick'),
  man: W('Man multipliziert die erste'),
  summe: W('Die Summe ist hier'),
  landet: W('landet sie auf der Zehn'),
  ist: W('Die Prüfziffer ist genau'),
  tipp: W('Jetzt ein Tippfehler'),
  statt: W('Statt der Acht'),
  kleiner: W('Die Ziffer ist um fünf'),
  jetzt: W('landet sie jetzt auf der Null'),
  passt: W('Die Prüfziffer passt nicht'),
  zehn: W('Auf einer Uhr mit zehn Stunden'),
  dort: W('Zehn ist dort dasselbe'),
  grund: W('Der Grund ist ein alter'),
  faltet: W('Mal zwei faltet die Uhr'),
  nullt: W('Zwei ist dort ein Nullteiler'),
  elf: W('Auf der Uhr mit elf Stunden faltet nichts'),
  prim: W('Elf ist eine Primzahl'),
  koerper: W('So ein Ring heißt Körper'),
  produkt: W('In einem Körper ist ein Produkt'),
  gewicht: W('Gewicht mal Fehler ist also'),
  umgekehrt: W('Dieselbe Eigenschaft hilft'),
  fleck: W('Angenommen, die vierte Ziffer'),
  uebrig: W('Die übrigen Ziffern ergeben'),
  also4: W('Also muss vier mal X'),
  zurueck: W('Mal vier lässt sich zurücknehmen'),
  x: W('Also ist X gleich drei mal sechs'),
  war: W('Die verschmierte Ziffer war'),
  zwei: W('Das sind zwei Seiten'),
  nichts: W('Mal A lässt nichts'),
  trifft: W('Und mal A trifft jedes'),
  preis: W('Den Preis sieht man am X'),
  reste: W('Die Uhr mit elf Stunden hat elf Reste'),
  rest10: W('Der Rest zehn wird als X'),
  schluss: W('In einem Körper lässt sich jede Multiplikation'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
