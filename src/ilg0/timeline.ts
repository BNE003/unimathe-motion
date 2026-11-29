// Zeitplan von LG-V0 (Intro). Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ilg0-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['für die sie stimmt.', 1.2]], 'LG-V0');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  satz: W('Jeder Satz der Mathematik'),
  dritt: W('Ein Drittes gibt es nicht'),
  stolpert: W('Und doch stolpert'),
  folgt: W('Was folgt woraus'),
  vern: W('Wie verneint man'),
  bewiesen: W('Und wann ist etwas'),
  werkzeug: W('Die Logik hat dafür'),
  jede: W('Jede Aussage über Zahlen'),
  lektion: W('In dieser Lektion siehst'),
  p2: W('Wer ein Versprechen'),
  p3: W('Wie Spalten und Zeilen'),
  p4: W('Wie man einen Grenzwert'),
  p5: W('Und warum vierzig'),
  an: W('Fangen wir an'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
