// Zeitplan des Intros „Integralrechnung“. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iir0-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['diesem einen Bild.', 1.2]], 'IR-Intro');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  tacho: W('Ein Tacho zeigt'),
  wie: W('Wie weit bist'),
  zerlege: W('Zerlege die Fahrt'),
  jedem: W('In jedem ist'),
  vier: W('Vier Streifen'),
  n8: W('acht, sechzehn'),
  n16: W('sechzehn, vierund'),
  n64: W('vierundsechzig'),
  summe: W('Die Summe kommt'),
  diese: W('Diese Zahl ist'),
  fast: W('Fast alles in'),
  du: W('Du siehst, wie'),
  p2: W('Warum Flächen unter'),
  p3: W('Warum Integrieren das'),
  p4: W('Wie man die Streifen'),
  p5: W('und zerlegt'),
  p6: W('Wie eine unendlich'),
  p7: W('Und wie aus'),
  an: W('Fangen wir an'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
