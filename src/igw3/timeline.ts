// Zeitplan von GW-V3. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igw3-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['und gleich sind.', 1.4],
    ['neben der Stelle.', 1.4],
    ['kein Verbot.', 1.4],
  ],
  'GW-V3',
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
  betrag: W('Betrag von x durch x'),
  trotz: W('Trotzdem kann'),
  rechts: W('Von rechts sind'),
  zwei: W('Das sind zwei'),
  gew: W('Der gewöhnliche'),
  eins: W('Bei eins durch x ist'),
  kommt: W('Kommt x von rechts'),
  zehn: W('zehn bei'),
  schreibt: W('Man schreibt'),
  keine: W('Das ist keine Zahl'),
  hoehe: W('Zu jeder Höhe'),
  links: W('Von links fallen'),
  quadrat: W('Bei eins durch x Quadrat'),
  vorz: W('Welches Vorzeichen'),
  jetzt: W('Jetzt läuft x'),
  nimm: W('Nimm x Quadrat'),
  teilt: W('Teilt man'),
  naehert: W('Der Graph nähert'),
  schlauch: W('Das ist das Schlauchspiel'),
  jedem: W('Zu jedem Epsilon'),
  oft: W('Oft hört man'),
  rechne: W('Rechne nach'),
  schneidet: W('Der Graph schneidet'),
  sinus: W('Sinus x durch x'),
  asym: W('Eine Asymptote beschreibt'),
  schluss: W('Von links und von rechts'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
