// Zeitplan von LA-V4. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/ila4-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['genau, wie sie sind.', 1.4],
    ['drei, null, null, eins.', 1.4],
    ['in einer eigenen Lektion.', 1.4],
  ],
  'LA-V4',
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
  hier: W('Hier ist die Abbildung'),
  gewohnt: W('Im gewohnten Gitter'),
  kippen: W('Das Quadrat wird schief'),
  brille: W('Schauen wir durch eine andere'),
  erstaunlich: W('Jetzt passiert etwas'),
  lb1: W('Linien in Richtung B eins'),
  lb2: W('Linien in Richtung B zwei'),
  koord: W('In diesen Koordinaten ist'),
  diag: W('Ihre Matrix ist drei'),
  umrechnen: W('Wie rechnet man zwischen'),
  tm: W('Die Matrix T mit'),
  wirkt: W('Dann wirkt A'),
  zurueck: W('Danach übersetzt T'),
  zusammen: W('Zusammen ist das'),
  bsp: W('Ein Beispiel'),
  liegt: W('liegt bei drei, eins'),
  schickt: W('A schickt ihn'),
  inB: W('In B-Koordinaten ist das sechs'),
  nicht: W('Die Abbildung hat sich nicht'),
  aehnlich: W('Matrizen, die so zusammenhängen'),
  eigen: W('Und Richtungen, die nur gestreckt'),
  gut: W('Eine gut gewählte Basis'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
