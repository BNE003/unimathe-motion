// Zeitplan von RI-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iri4-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['in das man zehn eingesetzt hat.', 1.4],
    ['nur ohne Übertrag.', 0.8],
    ['Der Rest ist der Wert.', 1.4],
  ],
  'RI-V4',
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
  elf: W('Elf hoch drei ist'),
  schreib: W('Schreib die Stellenwerte'),
  ersetze: W('Jetzt ersetze die Zehn'),
  heraus: W('Heraus kommt X hoch drei'),
  genau: W('und das ist genau X plus eins'),
  eine: W('Eine Zahl im Zehnersystem'),
  mult: W('Auch das Multiplizieren'),
  zwoelf: W('Zwölf mal dreizehn im Rechteck'),
  zus: W('zusammen hundertsechsundfünfzig'),
  mitX: W('Mit X statt zehn'),
  gleich: W('Dieselben Ziffern'),
  sieb: W('Bei siebzehn mal achtzehn'),
  erst: W('Erst beim Einsetzen der Zehn'),
  ohne: W('Polynome rechnen wie Zahlen, nur'),
  grad: W('Statt der Stellenzahl'),
  div: W('Es gibt auch eine Division'),
  e1331: W('Eintausenddreihunderteinunddreißig durch elf'),
  pdiv: W('Die Polynomdivision durch'),
  rest: W('Bei Zahlen ist der Rest'),
  teilt: W('Teilt man durch X minus A'),
  bekannt: W('Und zwar eine bekannte'),
  dieses: W('Dieses Polynom geteilt'),
  setzt: W('Setzt man vier ein'),
  beim: W('Beim Einsetzen von vier'),
  wert: W('Der Rest ist der Wert'),
  null: W('An einer Nullstelle ist'),
  unser: W('Unser Polynom hat'),
  jede: W('Jede spaltet einen Faktor'),
  deshalb: W('Deshalb hat ein Polynom'),
  nur: W('Das gilt allerdings nur'),
  uhr: W('Auf der Uhr mit sechs Stunden hat'),
  dort: W('Dort kann ein Produkt'),
  schluss: W('Polynome rechnen wie Zahlen ohne'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
