// Zeitplan von IR-V7. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iir7-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['schmaler werden.', 1.2],
    ['in einer Zeile.', 1.3],
    ['Joule.', 1.3],
    ['Bevölkerungen.', 1.2],
  ],
  'IR-V7',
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
  ein: W('Ein Integral addiert'),
  muster: W('Das Muster ist'),
  zerlege: W('Zerlege in kleine'),
  naehere: W('nähere jedes durch'),
  summ: W('summiere auf'),
  lass: W('und lass die'),
  kugel: W('Eine Kugel mit'),
  schneide: W('Schneide sie in'),
  scheibe: W('Die Scheibe an'),
  vol: W('ihr Volumen ist'),
  alle: W('Alle Scheiben zusammen'),
  zwischen: W('Die Fläche zwischen'),
  jeder: W('Jeder Streifen reicht'),
  sechstel: W('Zwischen x und'),
  egal: W('egal wo die'),
  feder: W('Eine Feder'),
  stueck: W('Auf jedem kleinen'),
  zus: W('Zusammen ein halb'),
  newton: W('Bei hundert Newton'),
  stein: W('Und der Stein'),
  geschw: W('Seine Geschwindigkeit ist'),
  ort: W('Der Ort ist'),
  bestand: W('Bestand gleich Anfangsbestand'),
  alltag: W('Das ist der Hauptsatz'),
  schluss: W('Fläche, Volumen, Arbeit'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
