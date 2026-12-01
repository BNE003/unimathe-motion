// Zeitplan des Intros „Differentialrechnung“. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/idr0-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['diesem einen Bild.', 1.2]], 'DR-Intro');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  zoom: W('Zoom in eine'),
  parabel: W('Die Parabel x'),
  zehn: W('Bei zehnfacher'),
  gerade: W('Diese Gerade hat'),
  sagt: W('Sie sagt, wie'),
  ist: W('Das ist die'),
  nicht: W('Nicht jede Kurve'),
  betrag: W('Der Betrag behält'),
  fast: W('Fast alles in'),
  du: W('Du siehst, was'),
  p2: W('Warum Produkte und'),
  p3: W('Wie man den'),
  p4: W('Warum ein Tacho'),
  p5: W('Wie man mit'),
  p6: W('Und was man'),
  an: W('Fangen wir an'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
