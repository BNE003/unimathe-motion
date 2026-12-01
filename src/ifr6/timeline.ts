// Zeitplan von FR-V6. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ifr6-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['das Leibnizkriterium.', 1.4],
    ['Hier nicht.', 1.4],
    ['Umordnungssatz von Riemann.', 1.4],
  ],
  'FR-V6',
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
  eins: W('Eins minus ein halb plus'),
  ohne: W('Ohne die Minuszeichen'),
  mit: W('Mit wechselnden Vorzeichen springen'),
  jeder: W('Jeder Sprung ist kürzer'),
  so: W('So entstehen Intervalle'),
  die: W('Die Reihe konvergiert, gegen'),
  leib: W('Das ist das Leibnizkriterium'),
  jetzt: W('Jetzt dieselben Summanden'),
  einsP: W('Eins plus ein Drittel minus ein halb'),
  fehlt: W('Es fehlt kein Summand'),
  trotz: W('Trotzdem streben die Partialsummen'),
  endl: W('Bei endlichen Summen ist'),
  hier: W('Hier nicht'),
  noch: W('Es kommt noch erstaunlicher'),
  pos: W('Die positiven Summanden allein ergeben'),
  neg: W('Die negativen allein auch'),
  waehle: W('Wähle irgendein Ziel'),
  nimm: W('Nimm positive Summanden'),
  acht: W('Das sind acht Stück'),
  dann: W('Dann negative, bis'),
  weil: W('Weil die Summanden gegen null'),
  genauso: W('Genauso erreichst du'),
  riem: W('Das ist der Umordnungssatz'),
  bei: W('Bei eins minus ein Viertel'),
  posE: W('Die positiven Summanden allein haben'),
  inWel: W('In welcher Reihenfolge'),
  abs: W('So eine Reihe heißt absolut'),
  nur: W('Nur dann darf man umordnen'),
  schluss: W('Bei absolut konvergenten Reihen ist'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
