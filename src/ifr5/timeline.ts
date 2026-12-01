// Zeitplan von FR-V5. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ifr5-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['Man vergleicht.', 1.4],
    ['also divergiert auch diese Reihe.', 1.4],
    ['ist das Kriterium blind.', 1.4],
  ],
  'FR-V5',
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
  eins: W('Eins durch k Quadrat und eins durch k'),
  harmD: W('Die harmonische Reihe divergiert'),
  warum: W('Warum sollte die Reihe'),
  ihren: W('Ihren Wert hat Euler'),
  zumGl: W('Zum Glück muss man'),
  abK: W('Ab k gleich zwei'),
  zerfaellt: W('Und dieser Bruch zerfällt'),
  addiert: W('Addiert man diese größeren'),
  uebrig: W('Übrig bleibt weniger als eins'),
  unter: W('Die Partialsummen von eins durch k Quadrat liegen'),
  wachsen: W('Sie wachsen und stoßen'),
  euler: W('Euler hat gezeigt'),
  major: W('Das ist das Majorantenkriterium'),
  umgek: W('Umgekehrt: Liegt sie über'),
  wurzel: W('Eins durch Wurzel k ist größer'),
  beste: W('Die beste Vergleichsreihe'),
  nimm: W('Nimm k durch zwei hoch k'),
  wieStark: W('Wie stark schrumpft'),
  quot: W('Der Quotient ist k plus eins'),
  abDritten: W('Ab dem dritten Summanden'),
  liegt: W('Die Reihe liegt also unter'),
  dasIstQ: W('Das ist das Quotientenkriterium'),
  beiK: W('Bei eins durch k und eins durch k Quadrat strebt'),
  eineD: W('Die eine Reihe divergiert'),
  blind: W('Bei Quotient eins ist das Kriterium blind'),
  ganz: W('Ganz anders bei zwei hoch k'),
  quot2: W('Der Quotient ist zwei durch k plus eins'),
  parts: W('Die Partialsummen sind eins, drei'),
  eQ: W('Das ist E Quadrat'),
  zwei: W('Zwei völlig verschiedene Wege'),
  warumE: W('Warum, zeigt das Ende'),
  schluss: W('Wer den Wert einer Reihe nicht kennt, vergleicht'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
