// MG-V2 „Acht Ecken“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {useCanvasFonts} from '../img/useCanvasFonts';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import './math';
import {drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const ORIGIN: [number, number] = [1380, 560];
export const VideoIMG2: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.teil, T.wieviele, 0.6, 0.5);
  const s2 = life(t, T.wieviele, T.raum, 0.6, 0.5);
  const s3 = life(t, T.raum, T.kante, 0.6, 0.5);
  const s4 = life(t, T.kante, T.weg, 0.6, 0.5);
  const s5 = life(t, T.weg, T.vergleich, 0.6, 0.5);
  const s6 = life(t, T.vergleich, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 560]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Subset</Kicker>
      <Kicker x={X} y={110} p={s2}>In or out</Kicker>
      <Kicker x={X} y={110} p={s3}>Switches become directions</Kicker>
      <Kicker x={X} y={110} p={s4}>The cube, rotated</Kicker>
      <Kicker x={X} y={110} p={s5}>Power set</Kicker>
      <Kicker x={X} y={110} p={s6}>Not comparable</Kicker>

      <Tex tex={String.raw`\cS{A} \subseteq \cL{B}`} x={X} y={240} size={64} opacity={s1 * prog(t, T.teil, 0.6)} />
      <Lead x={X} y={300} size={40} width={720} p={s1 * prog(t, T.teil + 1.2, 0.6)}>
        Every element of A <Marker p={prog(t, T.teil + 2.4, 0.6)}>also lies in B.</Marker>
      </Lead>
      <Tex tex={String.raw`\cM{\{2,\ 4\} \subseteq \{1, \dots, 5\}}`} x={X} y={470} size={50} opacity={s1 * prog(t, T.gut + 1.6, 0.6)} />
      <Tex tex={String.raw`\cK{\{2,\ 6\} \not\subseteq \{1, \dots, 5\}}`} x={X} y={560} size={50} opacity={s1 * prog(t, T.sechs + 2.0, 0.6)} />
      <Lead x={X} y={610} size={34} width={720} p={s1 * prog(t, T.genuegt, 0.6)} color={TEXT.secondary}>
        A single counterexample is enough.
      </Lead>
      <Tex tex={String.raw`\cM{\emptyset \subseteq B}`} x={X} y={760} size={56} opacity={s1 * prog(t, T.deshalb, 0.6)} />
      <Lead x={X + 200} y={738} size={34} width={520} p={s1 * prog(t, T.kein, 0.6)} color={TEXT.secondary}>
        There is nothing that could fail.
      </Lead>

      <Tex tex={String.raw`A = \{1,\ 2,\ 3\}`} x={X} y={240} size={60} opacity={s2 * prog(t, T.wieviele, 0.6)} />
      <Lead x={X} y={310} size={40} width={720} p={s2 * prog(t, T.schalter, 0.6)}>
        A switch for every element: <Marker p={prog(t, T.schalter + 1.4, 0.6)}>in or out.</Marker>
      </Lead>
      <Lead x={X} y={440} size={36} width={720} p={s2 * prog(t, T.stellung, 0.6)} color={TEXT.secondary}>
        Every setting gives exactly one subset.
      </Lead>
      <Tex tex={String.raw`(0,\,0,\,0) \;\mapsto\; \cM{\emptyset}`} x={X} y={590} size={50} opacity={s2 * prog(t, T.aus, 0.6)} />
      <Tex tex={String.raw`(1,\,0,\,1) \;\mapsto\; \cM{\{1,\ 3\}}`} x={X} y={680} size={50} opacity={s2 * prog(t, T.einsdrei + 0.6, 0.6)} />

      <Lead x={X} y={210} size={40} width={720} p={s3 * prog(t, T.raum, 0.6)}>
        Every switch becomes a direction in space.
      </Lead>
      <Lead x={X} y={340} size={40} width={720} p={s3 * prog(t, T.ecke, 0.6)}>
        Every subset is a <Marker p={prog(t, T.ecke + 1.0, 0.6)}>corner of the cube.</Marker>
      </Lead>
      <Tex tex={String.raw`2 \cdot 2 \cdot 2 = \cY{8}`} x={X} y={530} size={60} opacity={s3 * prog(t, T.acht, 0.6)} />
      <Tex tex={String.raw`|A| = n \;\Longrightarrow\; \cY{2^n} \text{ subsets}`} x={X} y={650} size={50} opacity={s3 * prog(t, T.hochn, 0.6)} />

      <Lead x={X} y={210} size={40} width={720} p={s4 * prog(t, T.kante, 0.6)}>
        Every edge adds <Marker p={prog(t, T.kante + 1.0, 0.6)}>one element</Marker>.
      </Lead>
      <Lead x={X} y={340} size={38} width={720} p={s4 * prog(t, T.drehen, 0.6)} color={TEXT.secondary}>
        Rotated: ∅ at the bottom, the whole set at the top.
      </Lead>
      <Lead x={X} y={460} size={40} width={720} p={s4 * prog(t, T.ordnen, 0.6)}>
        The corners are arranged <Marker p={prog(t, T.ordnen + 1.0, 0.6)}>by size.</Marker>
      </Lead>
      <Tex tex={String.raw`1 + 3 + 3 + 1 = \cY{8}`} x={X} y={650} size={56} opacity={s4 * prog(t, T.ordnen + 6.0, 0.6)} />

      <Tex tex={String.raw`\cY{\emptyset \subseteq \{1\} \subseteq \{1,\ 3\} \subseteq \{1,\ 2,\ 3\}}`} x={X} y={240} size={44} opacity={s5 * prog(t, T.weg, 0.6)} />
      <Lead x={X} y={300} size={38} width={720} p={s5 * prog(t, T.weg + 1.2, 0.6)} color={TEXT.secondary}>
        A path going only upwards means: subset.
      </Lead>
      <Tex tex={String.raw`\mathcal{P}(A) = \{\, M \mid M \subseteq A \,\}`} x={X} y={500} size={54} opacity={s5 * prog(t, T.potenz, 0.6)} />
      <Tex tex={String.raw`|\mathcal{P}(A)| = \cY{2^{|A|}}`} x={X} y={610} size={54} opacity={s5 * prog(t, T.potenz + 1.6, 0.6)} />

      <Lead x={X} y={210} size={40} width={720} p={s6 * prog(t, T.vergleich, 0.6)}>
        Some subsets <Marker p={prog(t, T.vergleich + 1.4, 0.6)}>cannot be compared.</Marker>
      </Lead>
      <Tex tex={String.raw`\cK{\{1\} \not\subseteq \{2\}} \quad\text{and}\quad \cK{\{2\} \not\subseteq \{1\}}`} x={X} y={360} size={44} opacity={s6 * prog(t, T.hoehe, 0.6)} />
      <Lead x={X} y={410} size={36} width={720} p={s6 * prog(t, T.hoehe + 1.4, 0.6)} color={TEXT.secondary}>
        Same height, no path going only upwards.
      </Lead>
      <Takeaway x={X} y={560} width={740} size={42} p={clamp((t - T.hoehe - 3.0) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        n elements, n switches: <Marker p={prog(t, T.hoehe + 4.2, 0.7)}>2ⁿ subsets.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={ORIGIN} step={60} kicker="Sets and Mappings · Chapter 2" title="Eight corners" size={130} lead={<>The subsets of {'{'}1, 2, 3{'}'} <Marker p={prog(t, T.mark, 0.7)}>as a cube.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={ORIGIN} step={60} title="The power set" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.sechs + 2.2} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.deshalb + 0.3} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.einsdrei + 0.4} src="sfx/click.wav" vol={0.1} />
      <Sfx at={T.drehen} src="sfx/swell.wav" vol={0.08} />
      <Sfx at={T.hoehe} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
