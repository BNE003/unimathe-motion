// Zeitplan von RI-V0 (Intro). Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iri0-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['das Distributivgesetz.', 1.2]], 'RI-V0');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  zu: W('Zu den ganzen Zahlen'),
  plus: W('Plus verschiebt die'),
  mal: W('Mal streckt sie'),
  minus: W('und mal minus eins'),
  beide: W('Beide hängen über'),
  ring: W('Eine Menge mit Plus und Mal'),
  ueberall: W('Ringe gibt es überall'),
  nicht: W('Und nicht überall gelten'),
  uhr: W('Auf der Uhr mit sechs'),
  lektion: W('In dieser Lektion siehst'),
  p2: W('Warum man auf manchen'),
  p3: W('Welche Zahlen sich'),
  p4: W('Warum Polynome rechnen'),
  p5: W('Und wie man eine große'),
  an: W('Fangen wir an'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
