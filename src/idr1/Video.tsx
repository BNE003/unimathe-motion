// DR-V1 „Was eine Tangente wirklich ist“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIDR1: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.schule, T.was, 0.6, 0.5);
  const s2 = life(t, T.was, T.zweites, 0.6, 0.5);
  const s3 = life(t, T.zweites, T.betrag, 0.6, 0.5);
  const s4 = life(t, T.betrag, OUTRO, 0.6, 0.4);
  const f4 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>The school idea</Kicker>
      <Kicker x={X} y={110} p={s2}>Limiting position of the secants</Kicker>
      <Kicker x={X} y={110} p={s3}>The magnifying glass</Kicker>
      <Kicker x={X} y={110} p={s4}>A kink</Kicker>

      <Lead x={X} y={230} size={34} width={600} p={s1 * prog(t, T.schule + 0.4, 0.6)} color={TEXT.secondary}>
        “A tangent touches the graph in exactly one point.”
      </Lead>
      <Lead x={X} y={360} size={38} width={600} p={s1 * prog(t, T.weder, 0.6)}>
        <Marker p={prog(t, T.weder + 0.8, 0.6)}>Neither necessary nor sufficient.</Marker>
      </Lead>
      <Lead x={X} y={460} size={32} width={600} p={s1 * prog(t, T.tan3, 0.6)}>
        The tangent to x³ at 1 crosses the graph at −2.
      </Lead>
      <Lead x={X} y={580} size={32} width={600} p={s1 * prog(t, T.senk, 0.6)}>
        The vertical line through the vertex meets the parabola once and is not a tangent.
      </Lead>

      <Tex tex={String.raw`\frac{(1 + h)^2 - 1}{h} = \cM{2 + h}`} x={X} y={250} size={44} opacity={s2 * prog(t, T.sek, 0.6)} />
      <Tex tex={String.raw`h = 1\colon\; 3, \qquad h = 0.1\colon\; 2.1`} x={X} y={360} size={36} opacity={s2 * prog(t, T.fuerH, 0.6)} />
      <Tex tex={String.raw`h \to 0\colon\;\; 2 + h \to \cL{2}`} x={X} y={450} size={40} opacity={s2 * prog(t, T.laesst, 0.6)} />
      <Lead x={X} y={560} size={34} width={600} p={s2 * prog(t, T.grenz, 0.6)}>
        The limiting position is the <Marker p={prog(t, T.grenz + 1.2, 0.6)}>tangent,</Marker> its slope the derivative.
      </Lead>

      <Lead x={X} y={240} size={34} width={600} p={s3 * prog(t, T.zehn, 0.6)} color={TEXT.secondary}>
        ×10: almost straight. ×100: a line with slope 2.
      </Lead>
      <Lead x={X} y={380} size={38} width={600} p={s3 * prog(t, T.diffb, 0.6)}>
        Differentiable means: under the magnifying glass, the graph becomes <Marker p={prog(t, T.diffb + 1.6, 0.6)}>a straight line.</Marker>
      </Lead>

      <Tex tex={String.raw`f(x) = |x|`} x={X} y={240} size={46} opacity={s4 * prog(t, T.betrag, 0.6) * f4} />
      <Lead x={X} y={340} size={32} width={600} p={s4 * prog(t, T.rechts, 0.6) * f4} color={TEXT.secondary}>
        Slope 1 from the right, −1 from the left. No common limiting position.
      </Lead>
      <Lead x={X} y={470} size={34} width={600} p={s4 * prog(t, T.stetig, 0.6) * f4}>
        Continuous at 0, but <Marker p={prog(t, T.stetig + 1.4, 0.6)}>not differentiable.</Marker>
      </Lead>
      <Tex tex={String.raw`\text{differentiable} \;\Rightarrow\; \text{continuous}`} x={X} y={600} size={38} opacity={s4 * prog(t, T.umg, 0.6) * f4} />
      <Takeaway x={X} y={340} width={620} size={34} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        The tangent is the limiting position of the secants: <Marker p={prog(t, T.schluss + 3.0, 0.7)}>the line that is left under the magnifying glass.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Differential calculus · Chapter 2" title="What a tangent is" size={110} lead={<>More than a <Marker p={prog(t, T.mark, 0.7)}>line that touches.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Tangent" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.weder + 0.2} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={T.tan3 + 3.2} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.grenz + 0.4} src="sfx/lock.wav" vol={0.08} />
      <Sfx at={T.vergr + 0.4} src="sfx/whoosh.wav" vol={0.06} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
