// Zeitplan von DE-V0 (Intro). Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ide0-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['es gibt keine Umkehrung.', 1.2]], 'DE-V0');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  zahl: W('Jede quadratische Matrix'),
  faktor: W('Sie sagt, um welchen Faktor'),
  vorz: W('Ihr Vorzeichen sagt'),
  null: W('Und ist sie null'),
  lektion: W('In dieser Lektion siehst du'),
  p1: W('warum die Determinante ein Flächenfaktor'),
  p2: W('Welche drei Regeln'),
  p3: W('Wie man sie mit Scherungen'),
  p4: W('Und warum sich Flächenfaktoren'),
  fangen: W('Fangen wir mit zwei Spalten'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
