// Zeitplan des Intros „Folgen und Reihen“. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ifr0-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['und er hört nie auf.', 1.2]], 'FR-Intro');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  zwei: W('Zwei Läufer'),
  erste: W('Der erste läuft'),
  macht: W('Er macht unendlich'),
  zweite: W('Der zweite läuft'),
  auch: W('Auch seine Schritte'),
  trotz: W('Trotzdem ist er nach drei'),
  nach82: W('nach zweiundachtzig'),
  beide: W('Beide Schrittfolgen'),
  warum: W('Warum kommt nur'),
  klaert: W('Das klärt ein genauer'),
  du: W('Du siehst, was Konvergenz'),
  p2: W('Wer gewinnt, wenn'),
  p3: W('Warum eine Folge ankommen'),
  p4: W('Wie man unendlich viele Zahlen'),
  p5: W('wie man Reihen vergleicht'),
  p6: W('und warum man sie nicht'),
  an: W('Fangen wir an'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
