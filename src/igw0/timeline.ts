// Zeitplan des Intros „Grenzwerte“. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igw0-take1-clean.wav';
const TL = makeVoiceTimeline(AL as Alignment, 4.2, [['null durch null.', 1.2]], 'GW-Intro');
const {W} = TL;
export const VOICE_READY = TL.ready;
export const CLIPS = TL.clips;
export const T = {
  kick: 0.4,
  title: 0.7,
  lead: 1.5,
  mark: 2.3,
  reveal: 3.1,
  stein: W('Ein Stein fällt'),
  nach: W('Nach t Sekunden'),
  wie: W('Wie schnell'),
  geschw: W('Geschwindigkeit ist'),
  sek: W('In der Sekunde danach'),
  zehntel: W('Im nächsten Zehntel'),
  hundert: W('Im nächsten Hundertstel'),
  aber: W('Aber genau in'),
  nn: W('null durch null.'),
  trotz: W('Trotzdem steuern'),
  zahl: W('Diese Zahl'),
  du: W('Du siehst'),
  p2: W('wie man nah'),
  p3: W('Was links'),
  p4: W('Wie man null'),
  p5: W('Warum der Sinus'),
  p6: W('Und warum eine stetige'),
  an: W('Fangen wir an'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 0.8;
export const TOTAL = Math.round((OUTRO + 3.0) * 10) / 10;
