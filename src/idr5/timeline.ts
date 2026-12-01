// Zeitplan von DR-V5. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/idr5-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['weit hinaus.', 1.4],
    ['also eins.', 1.4],
    ['gar nicht durch null.', 1.4],
  ],
  'DR-V5',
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
  unter: W('Unter der Lupe ist'),
  erste: W('Das erste: Näherungen'),
  wurzel: W('Wurzel aus vier'),
  tang: W('Die Tangente an'),
  geht: W('Geht man null'),
  naeh: W('Die Näherung zwei'),
  zweite: W('Das zweite: Nullstellen'),
  newton: W('Das Newton-Verfahren legt'),
  vonDort: W('Von dort die'),
  fuerX: W('Für x Quadrat'),
  heron: W('Das ist genau'),
  zahl: W('Die Zahl der'),
  vorsicht: W('Aber Vorsicht'),
  dritte: W('Das dritte: Grenzwerte'),
  zaehler: W('Zähler und Nenner'),
  lupe2: W('Unter der Lupe sind'),
  quot: W('Ihr Quotient ist'),
  regel: W('Das ist die Regel'),
  sinus: W('Sinus x durch'),
  gilt: W('Die Regel gilt'),
  beiX: W('Bei x plus'),
  trotz: W('Wer trotzdem ableitet'),
  falsch: W('Falsch, denn unter'),
  schluss: W('Näherung, Nullstelle, Grenzwert'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
