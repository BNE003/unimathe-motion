// Zeitplan von IR-V1. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/iir1-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['gekrümmt ist?', 1.2],
    ['bei acht.', 1.3],
    ['gegen null geht.', 1.4],
  ],
  'IR-V1',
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
  auto: W('Ein Auto fährt'),
  zwei: W('Das sind zweihundert'),
  drei: W('Wächst die Geschwindigkeit'),
  krumm: W('Aber was, wenn'),
  zerlege: W('Zerlege die Zeit'),
  jedem: W('In jedem Stück'),
  probier: W('Probiere es an'),
  vier: W('Mit vier Streifen'),
  summe: W('Ihre Summe ist'),
  acht: W('Mit acht Streifen'),
  sechz: W('mit sechzehn'),
  rechts: W('Misst man am'),
  r4: W('drei Komma sieben'),
  r8: W('drei Komma eins'),
  wahr: W('Die wahre Fläche'),
  luecke: W('Wie groß ist'),
  schieb: W('Schiebt man alle'),
  saeule: W('Sie ist so'),
  halb: W('Halbiert man die'),
  klemm: W('Untersumme und Obersumme'),
  acht3: W('treffen sich bei'),
  grenz: W('Dieser Grenzwert ist'),
  zeichen: W('Das Zeichen ist'),
  dx: W('und d x'),
  schluss: W('Das Integral ist kein'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
