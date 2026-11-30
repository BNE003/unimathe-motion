// Zeitplan von Körper-Intro. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iko0-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.2,
  [
    ['das Strecken zurück.', 1.2],
  ],
  'Körper-Intro',
);
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  plus: W('Plus, minus und mal'),
  teilen: W('Mit dem Teilen ist es'),
  ganzen: W('In den ganzen Zahlen hat'),
  brueche: W('Erst die Brüche nehmen'),
  ring: W('Ein Ring, in dem man'),
  rat: W('Die rationalen, die reellen'),
  uhr: W('Aber auch die Uhr mit sieben'),
  dort: W('Dort findet jede Stunde'),
  lektion: W('In dieser Lektion siehst'),
  p2: W('Warum A hoch sechs'),
  p3: W('Wohin die Eins läuft'),
  p4: W('Wie man eine fehlende'),
  p5: W('Und warum es einen Körper'),
  an: W('Fangen wir an'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
