// MG-V3 „Pfeile werden Punkte“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {useCanvasFonts} from '../img/useCanvasFonts';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import './math';
import {drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const ORIGIN: [number, number] = [1350, 560];
export const VideoIMG3: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.def, T.drehen, 0.6, 0.5);
  const s2 = life(t, T.drehen, T.unendlich, 0.6, 0.5);
  const s3 = life(t, T.unendlich, T.bild, 0.6, 0.5);
  const s4 = life(t, T.bild, T.urbild, 0.6, 0.5);
  const s5 = life(t, T.urbild, T.fazit, 0.6, 0.5);
  const s6 = life(t, T.fazit, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1350, 560]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Mapping</Kicker>
      <Kicker x={X} y={110} p={s2}>The grid A × B</Kicker>
      <Kicker x={X} y={110} p={s3}>Infinitely many columns</Kicker>
      <Kicker x={X} y={110} p={s4}>Image</Kicker>
      <Kicker x={X} y={110} p={s5}>Preimage</Kicker>
      <Kicker x={X} y={110} p={s6}>Columns</Kicker>

      <Tex tex={String.raw`f\colon \cS{A} \to \cL{B}`} x={X} y={240} size={64} opacity={s1 * prog(t, T.def, 0.6)} />
      <Lead x={X} y={300} size={40} width={740} p={s1 * prog(t, T.def + 1.0, 0.6)}>
        <Marker p={prog(t, T.def + 2.0, 0.5)}>Every</Marker> element of A <Marker p={prog(t, T.def + 3.0, 0.5)}>gets exactly one</Marker> element of B.
      </Lead>
      <Lead x={X} y={430} size={36} width={740} p={s1 * prog(t, T.pfeil, 0.6)} color={TEXT.secondary}>
        Exactly one arrow starts at every element on the left.
      </Lead>
      <Lead x={X} y={560} size={38} width={740} p={s1 * prog(t, T.fehlt + 0.4, 0.6)} color={MATH.coral.base}>
        An arrow is missing: not a mapping.
      </Lead>
      <Lead x={X} y={630} size={38} width={740} p={s1 * prog(t, T.zwei + 0.6, 0.6)} color={MATH.coral.base}>
        Two arrows from one element: not a mapping.
      </Lead>
      <Lead x={X} y={760} size={38} width={740} p={s1 * prog(t, T.rechts, 0.6)} color={MATH.mint.base}>
        On the right, anything is allowed.
      </Lead>

      <Lead x={X} y={210} size={40} width={740} p={s2 * prog(t, T.gitter, 0.6)}>
        Between A and B: the grid of all pairs.
      </Lead>
      <Tex tex={String.raw`\cS{A} \times \cL{B} = \{\, (a, b) \mid a \in A,\ b \in B \,\}`} x={X} y={370} size={42} opacity={s2 * prog(t, T.gitter + 1.4, 0.6)} />
      <Tex tex={String.raw`1 \mapsto 2 \quad\leadsto\quad \cY{(1,\ 2)}`} x={X} y={480} size={52} opacity={s2 * prog(t, T.einszwei, 0.6)} />
      <Lead x={X} y={570} size={44} width={740} p={s2 * prog(t, T.regel, 0.6)}>
        In every column <Marker p={prog(t, T.regel + 1.2, 0.6)}>exactly one point.</Marker>
      </Lead>

      <Tex tex={String.raw`x \mapsto x^2`} x={X} y={240} size={50} opacity={s3 * prog(t, T.parabel, 0.6)} />
      <Tex tex={String.raw`\cM{\text{every column: one point}}`} x={X + 280} y={240} size={36} opacity={s3 * prog(t, T.parabel + 3.0, 0.6)} />
      <Tex tex={String.raw`x \mapsto \tfrac{1}{x}`} x={X} y={360} size={50} opacity={s3 * prog(t, T.hyper, 0.6)} />
      <Tex tex={String.raw`\cK{\text{column above } 0 \text{ is empty}}`} x={X + 280} y={360} size={36} opacity={s3 * prog(t, T.hyper + 2.6, 0.6)} />
      <Tex tex={String.raw`\text{a mapping only on } \mathbb{R} \setminus \{0\}`} x={X} y={440} size={36} color={TEXT.secondary} opacity={s3 * prog(t, T.null, 0.6)} />
      <Tex tex={String.raw`x = y^2`} x={X} y={570} size={50} opacity={s3 * prog(t, T.liegend, 0.6)} />
      <Tex tex={String.raw`\cK{\text{above } 4\text{: two points}}`} x={X + 280} y={570} size={36} opacity={s3 * prog(t, T.liegend + 3.4, 0.6)} />
      <Tex tex={String.raw`\cM{\text{only } y \ge 0\text{: } \sqrt{x}}`} x={X} y={650} size={40} opacity={s3 * prog(t, T.obere, 0.6)} />

      <Lead x={X} y={210} size={40} width={740} p={s4 * prog(t, T.bild + 0.4, 0.6)}>
        Choose columns, <Marker p={prog(t, T.spalten + 2.4, 0.6)}>read off rows.</Marker>
      </Lead>
      <Tex tex={String.raw`f(\cS{\{-2,\ 1,\ 2\}}) = \cY{\{1,\ 4\}}`} x={X} y={400} size={56} opacity={s4 * prog(t, T.spalten + 3.0, 0.6)} />

      <Lead x={X} y={210} size={40} width={740} p={s5 * prog(t, T.urbild, 0.6)}>
        Choose rows, <Marker p={prog(t, T.urbild + 2.4, 0.6)}>collect columns.</Marker>
      </Lead>
      <Tex tex={String.raw`f^{-1}(\cL{\{4\}}) = \cY{\{-2,\ 2\}}`} x={X} y={400} size={56} opacity={s5 * prog(t, T.vier, 0.6)} />
      <Tex tex={String.raw`f^{-1}(\cL{\{-1\}}) = \emptyset`} x={X} y={510} size={56} opacity={s5 * prog(t, T.minus, 0.6)} />
      <Lead x={X} y={600} size={38} width={740} p={s5 * prog(t, T.immer, 0.6)}>
        A preimage always exists, <Marker p={prog(t, T.immer + 1.6, 0.6)}>even without an inverse.</Marker>
      </Lead>

      <Takeaway x={X} y={260} width={760} size={44} p={clamp((t - T.fazit) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Mapping means: in every column of the grid <Marker p={prog(t, T.fazit + 1.6, 0.7)}>exactly one point.</Marker>
      </Takeaway>
      <Lead x={X} y={620} size={38} width={740} p={s6 * prog(t, T.naechst, 0.6)} color={TEXT.secondary}>
        What the rows reveal: next video.
      </Lead>

      <TitleLayer t={t} T={T} origin={ORIGIN} step={60} kicker="Sets and Mappings · Chapter 5" title="Arrows become points" size={120} lead={<>A mapping <Marker p={prog(t, T.mark, 0.7)}>in the grid.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={ORIGIN} step={60} title="Arrow diagram and graph" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.fehlt + 0.4} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.zwei + 0.6} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.drehen + 0.3} src="sfx/swell.wav" vol={0.08} />
      <Sfx at={T.punkt + 1.2} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.hyper + 3.2} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.vier} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
