// Zeitplan von GW-V6. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igw6-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['nicht am ganzen Bild.', 1.4],
    ['der beiden Kurven.', 1.4],
    ['schließt sie.', 1.4],
  ],
  'GW-V6',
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
  eine: W('Eine Funktion heißt'),
  drei: W('Darin stecken'),
  fw: W('Gibt es den Funktionswert'),
  loch: W('Beim Loch'),
  gw: W('Gibt es den Grenzwert'),
  sprung: W('Beim Sprung'),
  gleich: W('Stimmen beide'),
  versetzt: W('Beim versetzten'),
  alle: W('Nur wenn alle'),
  oft: W('Oft hört man'),
  einsx: W('Eins durch x kann'),
  jeder: W('An jeder Stelle'),
  nullG: W('Die Null gehört'),
  stelle: W('Stetigkeit prüft'),
  warum: W('Warum ist Stetigkeit'),
  wand: W('Ein Wanderer steigt'),
  dienstag: W('Am Dienstag'),
  ort: W('Gibt es einen Ort'),
  zeichne: W('Zeichne beide'),
  montag: W('Die Montagskurve'),
  zwei: W('Zwei Kurven ohne'),
  satz: W('Genau das sagt'),
  hier: W('Hier ist die Funktion'),
  beide: W('Beide Voraussetzungen'),
  mitSprung: W('Mit einem Sprung'),
  rat: W('Und auf den rationalen'),
  faellt: W('Die Kurve fällt'),
  voll: W('Erst die Vollständigkeit'),
  nur: W('Der Satz sagt nur'),
  wo: W('Wo, findet'),
  poly: W('x hoch drei plus'),
  mitte: W('In der Mitte'),
  b075: W('Bei null Komma sieben'),
  jedS: W('Jeder Schritt'),
  zehn: W('Nach zehn Schritten'),
  schluss: W('Eine stetige Funktion auf'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
