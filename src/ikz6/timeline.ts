// Zeitplan von KZ-V6. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ikz6-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['dann auch Z quer.', 1.4],
    ['hier bei Z gleich eins.', 1.4],
    ['der Fundamentalsatz der Algebra.', 1.4],
  ],
  'KZ-V6',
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
  parabel: W('Die Parabel X Quadrat'),
  keine: W('Sie hat keine reelle'),
  formel: W('Die Lösungsformel liefert'),
  komplex: W('In den komplexen Zahlen ist das'),
  null: W('Die Nullstellen sind'),
  beiden: W('Die beiden liegen spiegelbildlich'),
  zufall: W('Das ist kein Zufall'),
  hat: W('Hat ein Polynom reelle'),
  ist: W('Ist Z eine Nullstelle'),
  frage: W('Jetzt die große Frage'),
  gauss: W('Carl Friedrich Gauß'),
  nimm: W('Nimm das Polynom'),
  lass: W('Lass Z auf einem Kreis'),
  winzig: W('Bei einem winzigen Kreis'),
  umrundet: W('Es umrundet die Null nicht'),
  gross: W('Bei einem großen Kreis'),
  dreimal: W('Das Bild läuft dreimal'),
  laesst: W('Lässt man den Kreis'),
  keiner: W('Aus keiner Umrundung'),
  dazw: W('Dazwischen muss die Kurve'),
  moment: W('In diesem Moment'),
  dort: W('Dort liegt eine Nullstelle'),
  abspalt: W('Ist eine Nullstelle gefunden'),
  uebrig: W('Übrig bleibt'),
  zerfaellt: W('So zerfällt jedes Polynom'),
  fund: W('Das ist der Fundamentalsatz'),
  erinnerst: W('Erinnerst du dich'),
  hatte: W('Sie hatte keinen reellen'),
  inC: W('In den komplexen Zahlen hat sie'),
  eigen: W('Der Eigenwert I ist'),
  schluss: W('In den komplexen Zahlen hat jedes'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
