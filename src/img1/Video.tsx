// MG-V1 „Eine einzige Frage“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {useCanvasFonts} from '../img/useCanvasFonts';
import './math';
import {C1, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIMG1: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.menge, T.folgt, 0.6, 0.5);
  const s2 = life(t, T.folgt, T.eigenschaft, 0.6, 0.5);
  const s3 = life(t, T.eigenschaft, T.nichts, 0.6, 0.5);
  const s4 = life(t, T.nichts, T.vorsicht, 0.6, 0.5);
  const s5 = life(t, T.vorsicht, T.gleich, 0.6, 0.5);
  const s6 = life(t, T.gleich, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 560]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Eine Menge</Kicker>
      <Kicker x={X} y={110} p={s2}>Reihenfolge und Wiederholung</Kicker>
      <Kicker x={X} y={110} p={s3}>Durch eine Eigenschaft</Kicker>
      <Kicker x={X} y={110} p={s4}>Die leere Menge</Kicker>
      <Kicker x={X} y={110} p={s5}>Vorsicht</Kicker>
      <Kicker x={X} y={110} p={s6}>Gleichheit</Kicker>

      <Lead x={X} y={210} size={40} width={740} p={s1 * prog(t, T.menge, 0.6)}>
        Eine Sammlung von Dingen, den <Marker p={prog(t, T.menge + 1.6, 0.6)}>Elementen.</Marker>
      </Lead>
      <Tex tex={String.raw`\cS{A} = \{1,\ 2,\ 3\}`} x={X} y={360} size={60} opacity={s1 * prog(t, T.hier, 0.6)} />
      <Lead x={X} y={450} size={42} width={740} p={s1 * prog(t, T.frage, 0.6)}>
        Die einzige Frage: <Marker p={prog(t, T.gehoert, 0.7)}>Gehört x dazu?</Marker>
      </Lead>
      <Tex tex={String.raw`\cM{2 \in A}`} x={X} y={620} size={60} opacity={s1 * prog(t, T.schreibt, 0.6)} />
      <Lead x={X + 240} y={600} size={34} width={480} p={s1 * prog(t, T.schreibt + 0.6, 0.6)} color={TEXT.secondary}>
        „2 ist Element von A“
      </Lead>
      <Tex tex={String.raw`\cK{5 \notin A}`} x={X} y={730} size={60} opacity={s1 * prog(t, T.fuenf, 0.6)} />

      <Tex tex={String.raw`\{1,\ 2,\ 3\} = \{3,\ 1,\ 2\}`} x={X} y={250} size={56} opacity={s2 * prog(t, T.reihe + 0.6, 0.6)} />
      <Tex tex={String.raw`\phantom{\{1,\ 2,\ 3\}} = \{1,\ 1,\ 2,\ 3,\ 3\}`} x={X} y={350} size={56} opacity={s2 * prog(t, T.doppelt + 0.4, 0.6)} />
      <Lead x={X} y={440} size={38} width={740} p={s2 * prog(t, T.eins, 0.6)} color={TEXT.secondary}>
        Die Antwort auf die Frage ändert sich nicht, also ist es dieselbe Menge.
      </Lead>
      <Tex tex={String.raw`|A| = \cY{3}`} x={X} y={630} size={64} opacity={s2 * prog(t, T.drei, 0.6)} />
      <Lead x={X + 260} y={612} size={34} width={460} p={s2 * prog(t, T.drei + 0.8, 0.6)} color={TEXT.secondary}>
        Mächtigkeit: Anzahl der Elemente
      </Lead>

      <Tex tex={String.raw`\{\, x \in \mathbb{N} \mid x \text{ gerade},\ x < 10 \,\}`} x={X} y={250} size={50} opacity={s3 * prog(t, T.sieb, 0.6)} />
      <Lead x={X} y={320} size={34} width={740} p={s3 * prog(t, T.laufen, 0.6)} color={TEXT.secondary}>
        Lies: alle x aus ℕ, für die gilt: gerade und kleiner als 10.
      </Lead>
      <Tex tex={String.raw`= \cM{\{2,\ 4,\ 6,\ 8\}}`} x={X} y={450} size={56} opacity={s3 * prog(t, T.bleiben + 2.0, 0.6)} />
      <Tex tex={String.raw`\{\, n^2 \mid n \in \mathbb{N} \,\} = \cY{\{1,\ 4,\ 9,\ 16,\ \dots\}}`} x={X} y={640} size={44} opacity={s3 * prog(t, T.quadrat, 0.6)} />
      <Lead x={X} y={710} size={34} width={740} p={s3 * prog(t, T.quadrat + 1.6, 0.6)} color={TEXT.secondary}>
        Hier steht, wie die Elemente entstehen.
      </Lead>

      <Tex tex={String.raw`\{\, x \in \mathbb{R} \mid x^2 = -1 \,\} = \cM{\emptyset}`} x={X} y={250} size={52} opacity={s4 * prog(t, T.keine, 0.6)} />
      <Lead x={X} y={360} size={42} width={740} p={s4 * prog(t, T.leer, 0.6)}>
        Die Menge <Marker p={prog(t, T.leer + 1.0, 0.6)}>ohne jedes Element.</Marker>
      </Lead>
      <Tex tex={String.raw`|\emptyset| = 0`} x={X} y={530} size={60} opacity={s4 * prog(t, T.leer + 1.6, 0.6)} />

      <Tex tex={String.raw`\cS{\{\emptyset\}}`} x={X} y={250} size={72} opacity={s5 * prog(t, T.vorsicht, 0.6)} />
      <Lead x={X} y={330} size={38} width={740} p={s5 * prog(t, T.enthaelt, 0.6)} color={TEXT.secondary}>
        Ihr einziges Element ist die leere Menge.
      </Lead>
      <Lead x={X} y={460} size={42} width={740} p={s5 * prog(t, T.etwas, 0.6)}>
        Gehört etwas dazu? <Marker p={prog(t, T.genau, 0.6)}>Ja, genau ein Ding.</Marker>
      </Lead>
      <Tex tex={String.raw`|\{\emptyset\}| = \cM{1} \;\neq\; 0 = |\emptyset|`} x={X} y={650} size={56} opacity={s5 * prog(t, T.hat, 0.6)} />

      <Takeaway x={X} y={240} width={760} size={44} p={clamp((t - T.gleich) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Zwei Mengen sind gleich, wenn sie auf die Frage „Gehört x dazu?“ immer <Marker p={prog(t, T.gleich + 2.0, 0.7)}>dieselbe Antwort</Marker> geben.
      </Takeaway>
      <Tex tex={String.raw`A = B`} x={X} y={620} size={52} opacity={s6 * prog(t, T.mehr, 0.6)} />
      <Tex tex={String.raw`\iff\ \big(\, x \in A \Leftrightarrow x \in B \ \text{für alle } x \,\big)`} x={X} y={710} size={44} opacity={s6 * prog(t, T.mehr + 0.3, 0.6)} />

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Mengen und Abbildungen · Kapitel 1" title="Eine einzige Frage" size={120} lead={<>Gehört es dazu oder <Marker p={prog(t, T.mark, 0.7)}>nicht?</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Schreibweisen und Zahlbereiche" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.zwei + 0.4} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.fuenf + 0.9} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.bleiben + 2.2} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.genau} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
