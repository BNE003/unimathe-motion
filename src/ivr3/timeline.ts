// Zeitplan von VR-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ivr3-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  // Nur die drei Ruhepausen aus dem Konzept: Die Stimme läuft sonst ungeschnitten durch.
  [
    ['wieder im Ursprung.', 1.6],
    ['linear unabhängig.', 1.6],
    ['null sind linear unabhängig.', 1.6],
  ],
  'VR-V3',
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

  // S1
  v3ist: W('V drei ist V eins'),
  umgestellt: W('Umgestellt heißt das'),
  bild: W('Was bedeutet eine solche'),
  // S2
  lies: W('Lies die linke Seite'),
  geh1: W('Erst V eins gehen'),
  geh2: W('dann V zwei,'),
  geh3: W('dann V drei rückwärts'),
  landest: W('Du landest wieder'),
  linkomb: W('Eine Linearkombination, die null'),
  rundreise: W('ist eine Rundreise'),
  koeffs: W('Die Koeffizienten eins, eins'),
  // S3
  doppelt: W('Mit doppelten Schritten'),
  zz: W('zwei, zwei, minus zwei'),
  halb: W('Mit halben auch'),
  unendlich: W('Gibt es eine Rundreise, dann'),
  // S4
  immer: W('Eine Rundreise gibt es übrigens'),
  losgehen: W('gar nicht erst losgehen'),
  alle0: W('Alle Koeffizienten null'),
  trivial: W('Diese triviale Rundreise'),
  frage: W('Die Frage ist, ob es'),
  // S5
  allein: W('Mit V eins und V zwei allein'),
  amal: W('Gehst du A mal V eins'),
  richtung: W('nur noch in Richtung V zwei'),
  gestrichelt: W('also auf dieser gestrichelten'),
  vorbei: W('Sie führt am Ursprung vorbei'),
  nurA0: W('Nur bei A gleich null'),
  b0: W('und dann muss auch B null'),
  keineEchte: W('V eins und V zwei haben keine'),
  heisst: W('Genau das heißt'),
  unabh: W('linear unabhängig.'),
  // S6
  vorsicht: W('Vorsicht bei einem'),
  keine2: W('Von den drei Pfeilen'),
  trotzdem: W('Trotzdem schließt sich'),
  paarweise: W('Paarweise zu prüfen'),
  // S7
  raum: W('Im Raum funktioniert'),
  b112: W('B eins, B zwei und der Vektor'),
  dort: W('Dort gibt es eine Rundreise'),
  mb1: W('minus B eins, minus B zwei'),
  plus112: W('plus eins, eins, zwei'),
  nimm: W('Nimm stattdessen'),
  zeigt: W('Er zeigt aus der Ebene heraus'),
  zweiE: W('und liegt zwei Einheiten unter'),
  jeder: W('Jeder Schritt mit B eins'),
  nurNeu: W('Nur der neue Vektor'),
  ursprung0: W('Im Ursprung ist der Abstand'),
  darf: W('Also darf der neue Vektor'),
  bleiben: W('Dann bleiben B eins'),
  drei: W('Die drei Vektoren B eins'),
  unabh3: W('null sind linear unabhängig'),
  // S8
  schluss: W('Zum Schluss eine Folge'),
  zurueck: W('Zurück in die Ebene'),
  w45: W('zum Punkt W gleich'),
  zweiWege: W('Dorthin führen jetzt zwei Wege'),
  weg1: W('einmal V eins plus'),
  weg2: W('oder V zwei plus V drei'),
  unterschied: W('Der Unterschied zwischen'),
  echte: W('Wo es eine echte Rundreise'),
  voiceEnd: TL.voiceEnd,
};

export const TAKE = T.voiceEnd + 0.4;
export const OUTRO = TAKE + 4.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
