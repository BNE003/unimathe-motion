// Zeitplan von GR-V2. Cues hängen an Wörtern der Aufnahme (alignment.json aus tools/eleven.mjs).
import AL from './alignment.json';
import {Alignment, makeVoiceTimeline} from '../ivr2/voiceTimeline';

export const VOICE = 'voice/igr2-en-take1-clean.wav';
const TL = makeVoiceTimeline(
  AL as Alignment,
  4.6,
  [
    ['exactly into its outline again.', 1.4],
    ['the order does matter.', 1.4],
    ["alone don't form a group.", 1.4],
  ],
  'GR-V2',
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
  hier: W('Here is the triangle'),
  vorne: W('The front is'),
  ecken: W('at the corners'),
  sym: W('A symmetry moves'),
  dreh: W('The rotation R turns'),
  ecke: W('The top corner moves'),
  nach3: W('After three rotations'),
  spieg: W('And the reflection S'),
  ebene: W('In the plane, it swaps'),
  raum: W('In space, it is'),
  wend: W('you flip the plate'),
  obere: W('The top corner stays'),
  rueck: W('now the back is facing'),
  damit: W('With this, we can'),
  ecke1: W('Corner one has'),
  dreimal: W('Three times two'),
  reihen: W('Now the order'),
  snr: W('S after R means'),
  gel: W('It is read from right'),
  oben3: W('Afterwards, three is'),
  erstw: W('First flip, then rotate puts'),
  zwei: W('Two different positions'),
  inDieser: W('In this group'),
  warum: W('Why? After flipping'),
  hinten: W('And from behind, every'),
  deshalb: W("That's why first flipping"),
  seiten: W('For the sides, there'),
  zweiD: W('Two rotations leave'),
  zweimalW: W('So does flipping twice'),
  nur: W('Only a single flip'),
  desh2: W("That's why the flips"),
  wie: W('How do you undo R after S'),
  morgens: W('In the morning, you'),
  abends: W('In the evening, you'),
  hier2: W('It is the same here'),
  zuerst: W('First the rotation is'),
  wer: W('If you flip back first'),
  inv: W('The inverse of A after B'),
  schluss: W('With movements, the order'),
  voiceEnd: TL.voiceEnd,
};
export const OUTRO = T.voiceEnd + 2.6;
export const TOTAL = Math.round((OUTRO + 3.2) * 10) / 10;
