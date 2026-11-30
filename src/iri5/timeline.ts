// Zeitplan von RI-V5. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iri5-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['besteht die Probe.', 1.4],
    ['obwohl er falsch ist.', 1.4],
    ['Der Zahlendreher fällt durch.', 1.4],
  ],
  'RI-V5',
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
  stimmt: W('Stimmt das'),
  nach: W('Nachrechnen dauert'),
  schneller: W('Schneller geht es'),
  rest9: W('Der Rest beim Teilen durch neun'),
  so: W('So eine Abbildung zwischen'),
  r1: W('Zwölfhundertvierunddreißig lässt'),
  r8: W('fünftausendsechshundertachtundsiebzig den Rest'),
  exe: W('Eins mal acht ist acht'),
  und: W('Und das angebliche Ergebnis'),
  beide: W('Beide Wege führen'),
  aber: W('Aber wie findet man'),
  ausd: W('Aus dem letzten Video'),
  auf9: W('Auf der Uhr mit neun Stunden ist'),
  jede: W('Jede Zehnerpotenz wird'),
  derR: W('Der Rest einer Zahl ist'),
  haette: W('Hätte man sieben Millionen'),
  sieben: W('Sieben ist nicht acht'),
  diese: W('Diese Rechnung ist sicher'),
  vorsicht: W('Vorsicht in der anderen'),
  dreher: W('Der Zahlendreher besteht'),
  hier: W('Hier hilft die Uhr'),
  dort: W('Dort ist zehn dasselbe'),
  aus: W('Aus der Quersumme wird'),
  richtige: W('Die richtige Rechnung besteht'),
  faellt: W('Der Zahlendreher fällt durch'),
  daher: W('Daher kommen die Teilbarkeitsregeln'),
  eine: W('Eine Zahl ist durch neun'),
  jedeR: W('Jede dieser Regeln setzt'),
  schluss: W('Ein Ringhomomorphismus rechnet im Kleinen'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
