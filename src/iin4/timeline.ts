// Zeitplan von IN-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iin4-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['beginnt dort die Kette.', 1.4],
    ['der Winkel nur sieben.', 1.4],
    ['nur ein wahrer Anfang.', 1.4],
  ],
  'IN-V4',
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
  bei: W('Bei Ungleichungen sieht'),
  beh: W('Behauptung: Zwei hoch'),
  probieren: W('Probieren wir'),
  eins: W('Bei eins stimmt'),
  gleich: W('Bei zwei und bei vier'),
  drei: W('und bei drei liegt'),
  ab5: W('Ab fünf aber'),
  sechs: W('dann vierundsechzig'),
  gilt: W('Die Aussage gilt erst'),
  wie: W('Wie zeigt man'),
  schau: W('Schau, was beim Schritt'),
  links: W('Links verdoppelt'),
  rechts: W('Rechts wird aus'),
  wer: W('Wer vorn liegt'),
  linksK: W('Links kommen zwei hoch'),
  bleibt: W('Bleibt zu zeigen'),
  stimmt: W('Das stimmt, sobald'),
  quad: W('Das Quadrat aus drei'),
  kette: W('Als Kette:'),
  nachV: W('Nach Voraussetzung ist das'),
  mind: W('und das ist mindestens'),
  uebr: W('Übrigens funktioniert'),
  bern: W('Zweites Beispiel'),
  bild: W('Im Bild ist die rechte'),
  mult: W('Im Schritt multiplizieren'),
  erlaubt: W('Das ist nur erlaubt'),
  genau: W('Genau hier wird'),
  ausm: W('Ausmultipliziert entsteht'),
  letzte: W('Der letzte Summand'),
  ohne: W('Ohne die Bedingung'),
  fuer3: W('Für N gleich drei'),
  ketteA: W('Bei Ungleichungen ist der Schritt eine Kette'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
