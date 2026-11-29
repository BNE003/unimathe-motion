// Zeitplan von LA-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ila1-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['im selben Punkt, vier, zwei.', 1.4],
    ['also ist die Verschiebung nicht linear.', 1.4],
    ['gleich null reicht also nicht.', 1.4],
  ],
  'LA-V1',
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
  def: W('Eine Abbildung heißt linear'),
  add: W('Erst addieren und dann'),
  strecken: W('Und Strecken darf man'),
  frage: W('Wie sieht man einer'),
  f: W('Nehmen wir die Abbildung Eff'),
  uv: W('Dazu zwei Pfeile'),
  para: W('Sie spannen ein Parallelogramm'),
  nach: W('Nach der Abbildung spannen'),
  diag: W('Seine Diagonale ist genau'),
  beide: W('Beide Wege enden'),
  gitter: W('Dasselbe passiert im ganzen'),
  summe: W('Jeder Gitterpunkt ist'),
  linien: W('Darum landen die Gitterlinien'),
  ursprung: W('Und der Ursprung bleibt'),
  shift: W('Jetzt eine Verschiebung'),
  wandert: W('Die Linien bleiben gerade'),
  nichtLin: W('Eff von null ist nicht null'),
  biege: W('Und diese Abbildung?'),
  spalte: W('Sie lässt jeden Punkt'),
  krumm: W('Der Ursprung bleibt fest'),
  vorher: W('Strecken wir U vorher'),
  danach: W('Strecken wir erst danach'),
  reicht: W('Eff von null gleich null reicht'),
  bild: W('Linear heißt im Bild'),
  wer: W('Wer weiß, wohin E eins'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
