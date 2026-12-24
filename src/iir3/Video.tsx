// IR-V3 „Die wachsende Fläche“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIIR3: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.schieb, T.lies, 0.6, 0.5);
  const s2 = life(t, T.lies, T.daraus, 0.6, 0.5);
  const s3 = life(t, T.daraus, T.eine, 0.6, 0.5);
  const s4 = life(t, T.eine, OUTRO, 0.6, 0.4);
  const f4 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 560]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>The growing area</Kicker>
      <Kicker x={X} y={110} p={s2}>For the cosine</Kicker>
      <Kicker x={X} y={110} p={s3}>The rule for calculating</Kicker>
      <Kicker x={X} y={110} p={s4}>Without a formula</Kicker>

      <Tex tex={String.raw`A(x) = \int_a^x f(t)\,dt`} x={X} y={240} size={42} opacity={s1 * prog(t, T.flfn, 0.6)} />
      <Tex tex={String.raw`A(x + h) - A(x) \approx \cY{f(x)} \cdot \cL{h}`} x={X} y={360} size={38} opacity={s1 * prog(t, T.fast, 0.6)} />
      <Tex tex={String.raw`\frac{A(x + h) - A(x)}{h} \;\xrightarrow{\;h \to 0\;}\; f(x)`} x={X} y={470} size={38} opacity={s1 * prog(t, T.zuw, 0.6)} />
      <Lead x={X} y={610} size={38} width={600} p={s1 * prog(t, T.abl, 0.6)}>
        <Marker p={prog(t, T.abl + 1.2, 0.6)}>A′ = f.</Marker> This is the fundamental theorem.
      </Lead>

      <Lead x={X} y={240} size={34} width={600} p={s2 * prog(t, T.solange, 0.6)}>
        cos &gt; 0: the area grows.
      </Lead>
      <Lead x={X} y={330} size={34} width={600} p={s2 * prog(t, T.pihalb, 0.6)}>
        At π/2, cos = 0: the area is at its maximum, exactly 1.
      </Lead>
      <Lead x={X} y={460} size={34} width={600} p={s2 * prog(t, T.danach, 0.6)}>
        Then negative strips: it shrinks to 0.
      </Lead>
      <Tex tex={String.raw`\int_0^x \cos t\,dt = \cY{\sin x}`} x={X} y={590} size={42} opacity={s2 * prog(t, T.diese, 0.6)} />

      <Tex tex={String.raw`F' = f \;\Rightarrow\; F \text{ is an antiderivative}`} x={X} y={240} size={36} opacity={s3 * prog(t, T.jede, 0.6)} />
      <Lead x={X} y={340} size={34} width={600} p={s3 * prog(t, T.zwei, 0.6)} color={TEXT.secondary}>
        Two antiderivatives differ only by + C.
      </Lead>
      <Tex tex={String.raw`\int_a^b f(x)\,dx = \cY{F(b) - F(a)}`} x={X} y={470} size={42} opacity={s3 * prog(t, T.also, 0.6)} />
      <Tex tex={String.raw`\int_0^2 x^2\,dx = \Big[\tfrac{x^3}{3}\Big]_0^2 = \cY{\tfrac{8}{3}}`} x={X} y={590} size={40} opacity={s3 * prog(t, T.fuer, 0.6)} />
      <Lead x={X} y={700} size={32} width={600} p={s3 * prog(t, T.genau, 0.6)} color={TEXT.secondary}>
        The value of the sums of strips, in one line.
      </Lead>

      <Lead x={X} y={240} size={36} width={600} p={s4 * prog(t, T.eine, 0.6) * f4}>
        Every continuous function has an antiderivative: <Marker p={prog(t, T.eine + 2.0, 0.6)}>the area function.</Marker>
      </Lead>
      <Tex tex={String.raw`\cK{\int e^{-x^2}\,dx} \;\;\text{has no formula}`} x={X} y={420} size={40} opacity={s4 * prog(t, T.bei, 0.6) * f4} />
      <Takeaway x={X} y={340} width={620} size={34} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        The area grows as fast as the function is high. <Marker p={prog(t, T.schluss + 3.4, 0.7)}>Integrating means differentiating backwards.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Integral calculus · Chapter 3" title="The growing area" size={110} lead={<>Why integrating <Marker p={prog(t, T.mark, 0.7)}>reverses differentiating.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Fundamental theorem" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.abl + 1.2} src="sfx/lock.wav" vol={0.08} />
      <Sfx at={T.pihalb} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.diese} src="sfx/accent_small.wav" vol={0.08} />
      <Sfx at={T.diff + 1.8} src="sfx/click.wav" vol={0.08} />
      <Sfx at={T.bei} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
