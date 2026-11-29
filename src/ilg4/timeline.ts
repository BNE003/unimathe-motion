// Zeitplan von LG-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ilg4-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['Die Folge konvergiert gegen null.', 1.4],
    ['ein größer gleich.', 1.4],
    ['bleibt klein n ab groß N.', 1.4],
  ],
  'LG-V4',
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
  analysis: W('In der Analysis'),
  folge: W('Eine Folge konvergiert'),
  qEps: W('zu jedem Epsilon'),
  qN: W('ein groß N gibt'),
  qn: W('für alle klein n ab'),
  qBetrag: W('der Betrag von a n'),
  drei: W('Drei Quantoren'),
  spielen: W('Spielen wir das Spiel'),
  einsn: W('Die Folge ist eins durch'),
  waehlt: W('Der Gegner wählt zuerst'),
  sagen: W('Sagen wir null Komma drei'),
  jetzt: W('Jetzt wählst du ein N'),
  mitN4: W('Mit N gleich vier'),
  viertel: W('denn ein Viertel'),
  enger: W('Der Gegner macht den Schlauch'),
  elf: W('Du antwortest mit N'),
  egal: W('Egal wie eng'),
  konv: W('Die Folge konvergiert gegen null.'),
  andere: W('Jetzt eine andere Folge'),
  konvq: W('Konvergiert sie gegen null?'),
  wider: W('Um das zu widerlegen'),
  fuerjedes: W('Für jedes Epsilon wird zu'),
  esgibtN: W('Es gibt ein N wird zu'),
  fueralle: W('Für alle klein n wird zu'),
  innen: W('Und innen wird aus kleiner'),
  nicht: W('Was nicht verneint wird'),
  eps: W('Epsilon größer null bleibt'),
  nab: W('und klein n ab groß N bleibt'),
  rollen: W('Jetzt sind die Rollen getauscht'),
  wer: W('Wer widerlegen will'),
  welches: W('Welches N der andere'),
  dahinter: W('dahinter kommt eine gerade'),
  nichtkonv: W('Die Folge konvergiert nicht'),
  spiel2: W('Wer Quantoren als Spiel liest'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
