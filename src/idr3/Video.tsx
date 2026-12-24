// DR-V3 „Die Ableitung lesen“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C1, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIDR3: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.fahr, T.aber, 0.6, 0.5);
  const s2 = life(t, T.aber, T.zweite, 0.6, 0.5);
  const s3 = life(t, T.zweite, T.x4, 0.6, 0.5);
  const s4 = life(t, T.x4, OUTRO, 0.6, 0.4);
  const f4 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>The slope meter</Kicker>
      <Kicker x={X} y={110} p={s2}>A trap</Kicker>
      <Kicker x={X} y={110} p={s3}>The handlebars</Kicker>
      <Kicker x={X} y={110} p={s4}>Another trap</Kicker>

      <Tex tex={String.raw`f(x) = x^3 - 3x`} x={X} y={240} size={42} opacity={s1 * prog(t, T.fahr + 0.3, 0.6)} />
      <Lead x={X} y={340} size={32} width={600} p={s1 * prog(t, T.traegt, 0.6)} color={TEXT.secondary}>
        The slopes plotted over x give the graph of f′.
      </Lead>
      <Tex tex={String.raw`f'(x) = \cM{3x^2 - 3}`} x={X} y={460} size={42} opacity={s1 * prog(t, T.traegt + 1.5, 0.6)} />
      <Lead x={X} y={560} size={34} width={600} p={s1 * prog(t, T.wo, 0.6)}>
        f′ &gt; 0: rises. f′ &lt; 0: falls.
      </Lead>
      <Tex tex={String.raw`\cY{\text{max }(-1, 2)}, \quad \cY{\text{min }(1, -2)}`} x={X} y={660} size={36} opacity={s1 * prog(t, T.mEins + 1.0, 0.6)} />

      <Tex tex={String.raw`f(x) = x^3,\;\; f'(0) = 0`} x={X} y={240} size={42} opacity={s2 * prog(t, T.x3, 0.6)} />
      <Lead x={X} y={350} size={32} width={600} p={s2 * prog(t, T.abl3, 0.6)} color={TEXT.secondary}>
        f′ = 3x² touches zero and stays positive.
      </Lead>
      <Lead x={X} y={470} size={36} width={600} p={s2 * prog(t, T.ohne, 0.6)}>
        Without a sign change <Marker p={prog(t, T.ohne + 0.8, 0.6)}>no extremum.</Marker>
      </Lead>

      <Tex tex={String.raw`f''(x) = \cL{6x}`} x={X} y={240} size={42} opacity={s3 * prog(t, T.zweite + 0.6, 0.6)} />
      <Lead x={X} y={340} size={32} width={600} p={s3 * prog(t, T.neg, 0.6)}>
        f″ &lt; 0: right-hand bend, a roof.
      </Lead>
      <Lead x={X} y={410} size={32} width={600} p={s3 * prog(t, T.pos, 0.6)}>
        f″ &gt; 0: left-hand bend, a bowl.
      </Lead>
      <Lead x={X} y={520} size={36} width={600} p={s3 * prog(t, T.urspr, 0.6)}>
        f″ changes its sign at 0: <Marker p={prog(t, T.urspr + 1.4, 0.6)}>inflection point.</Marker>
      </Lead>

      <Tex tex={String.raw`f(x) = x^4,\;\; f''(0) = 0`} x={X} y={240} size={42} opacity={s4 * prog(t, T.x4, 0.6) * f4} />
      <Lead x={X} y={350} size={34} width={600} p={s4 * prog(t, T.x4 + 2.0, 0.6) * f4}>
        f″ = 12x² ≥ 0: left-hand bend everywhere, <Marker p={prog(t, T.x4 + 3.6, 0.6)}>no inflection point.</Marker>
      </Lead>
      <Takeaway x={X} y={340} width={620} size={34} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        f′ says whether the graph rises or falls, f″ how it bends. <Marker p={prog(t, T.schluss + 3.6, 0.7)}>What decides is the sign change.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Differential calculus · Chapter 4" title="Reading the derivative" size={116} lead={<>What f′ and f″ <Marker p={prog(t, T.mark, 0.7)}>reveal about the graph.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Curve sketching" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.mEins + 1.2} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.tief + 0.2} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.ohne} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={T.urspr + 1.6} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
