// Zeitplan von EW-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';
import {prog} from '../ds/motion';

export const VOICE = 'voice/iew2-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['Ihre Determinante muss null sein.', 1.4],
    ['zum Eigenwert eins.', 1.4],
    ['verschwindet die Richtung eins, eins.', 1.4],
  ],
  'EW-V2',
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
  auge: W('Mit dem Auge findet'),
  bringt: W('Bringt man in A V'),
  steht: W('steht da'),
  muss: W('Die Matrix A minus Lambda I muss'),
  quetscht: W('Das kann sie nur'),
  detNull: W('Ihre Determinante muss'),
  schauen: W('Schauen wir zu'),
  links: W('Links siehst du'),
  rechts: W('rechts ihre Determinante'),
  null: W('Bei Lambda gleich null'),
  wachsen: W('Jetzt lassen wir Lambda'),
  flacher: W('Das Parallelogramm wird'),
  eins: W('Bei Lambda gleich eins'),
  richtung: W('Und die Richtung minus'),
  genau: W('Das ist genau unsere'),
  danach: W('Danach wird die Determinante'),
  zwei: W('Bei Lambda gleich zwei'),
  drei: W('Bei Lambda gleich drei'),
  diesmal: W('und diesmal verschwindet'),
  parabel: W('Rechts ist eine Parabel'),
  polynom: W('das charakteristische Polynom'),
  nullst: W('Seine Nullstellen'),
  kern: W('Und was A minus Lambda I dort'),
  voiceEnd: TL.voiceEnd,
};
// λ im Lauf des Videos
export const lamAt = (t: number) => {
  const pre = prog(t, T.quetscht + 0.2, 1.4) - prog(t, T.detNull + 0.9, 1.2); // kurze Vorschau: einmal zusammenklappen
  if (t < T.schauen) return pre;
  return (
    prog(t, T.wachsen + 0.3, T.eins + 0.4 - (T.wachsen + 0.3)) +
    prog(t, T.danach, T.zwei + 0.4 - T.danach) +
    prog(t, T.drei - 1.0, 1.6) +
    prog(t, T.parabel + 0.3, 1.6)
  );
};
export const OUTRO = T.voiceEnd + 2.8;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
