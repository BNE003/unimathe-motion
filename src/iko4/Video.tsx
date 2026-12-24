// KO-V4 „Eine Zahl dazuerfinden“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {useCanvasFonts} from '../img/useCanvasFonts';
import {C4, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIKO4: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.gl, T.mit, 0.6, 0.5);
  const s2 = life(t, T.mit, T.teilen, 0.6, 0.5);
  const s3 = life(t, T.teilen, T.rezept, 0.6, 0.5);
  const s4 = life(t, T.rezept, T.vorsicht, 0.6, 0.5);
  const s5 = life(t, T.vorsicht, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>A gap</Kicker>
      <Kicker x={X} y={110} p={s2}>Calculating with √2</Kicker>
      <Kicker x={X} y={110} p={s3}>Dividing</Kicker>
      <Kicker x={X} y={110} p={s4}>The same recipe</Kicker>
      <Kicker x={X} y={110} p={s5}>Where it fails</Kicker>

      <Lead x={X} y={210} size={40} width={560} p={s1 * prog(t, T.gl, 0.6)}>
        x² = 2 has no solution in ℚ.
      </Lead>
      <Lead x={X} y={330} size={34} width={540} p={s1 * prog(t, T.erfindet, 0.6)}>
        You <Marker p={prog(t, T.erfindet + 0.8, 0.6)}>invent</Marker> one: √2 · √2 = 2.
      </Lead>

      <Tex tex={String.raw`\mathbb{Q}(\sqrt{2}) = \{a + b\sqrt{2} \mid a, b \in \mathbb{Q}\}`} x={X} y={230} size={34} opacity={s2 * prog(t, T.mit, 0.6)} />
      <Lead x={X} y={340} size={32} width={540} p={s2 * prog(t, T.ebene, 0.6)} color={TEXT.secondary}>
        Every number is a grid point (a, b) of the plane.
      </Lead>
      <Lead x={X} y={460} size={32} width={540} p={s2 * prog(t, T.beim, 0.6)} color={TEXT.secondary}>
        Multiply as usual, replace √2 · √2 by 2.
      </Lead>

      <Lead x={X} y={210} size={40} width={560} p={s3 * prog(t, T.mult, 0.6)}>
        Expand with the <Marker p={prog(t, T.versch, 0.6)}>conjugate</Marker>.
      </Lead>
      <Tex tex={String.raw`\frac{1}{1 + \sqrt{2}} = \frac{1 - \sqrt{2}}{-1} = \cY{\sqrt{2} - 1}`} x={X} y={360} size={36} opacity={s3 * prog(t, T.also, 0.6)} />
      <Tex tex={String.raw`a^2 - 2b^2 \neq 0 \text{ for } (a, b) \neq (0, 0)`} x={X} y={480} size={32} opacity={s3 * prog(t, T.genau, 0.6)} />
      <Lead x={X} y={570} size={30} width={540} p={s3 * prog(t, T.weil, 0.6)} color={MATH.yellow.base}>
        Because x² = 2 had no solution, you can now divide.
      </Lead>

      <Tex tex={String.raw`\mathbb{C} = \mathbb{R}(i), \quad i^2 = -1`} x={X} y={230} size={40} opacity={s4 * prog(t, T.rezept + 0.6, 0.6)} />
      <Lead x={X} y={340} size={32} width={540} p={s4 * prog(t, T.erfindetI, 0.6)} color={TEXT.secondary}>
        If a solution is missing, you invent it.
      </Lead>

      <Lead x={X} y={210} size={40} width={560} p={s5 * prog(t, T.vorsicht, 0.6)}>
        In 𝔽₅, there already is <Marker p={prog(t, T.f5 + 1.6, 0.6)} color={MATH.coral.base}>2² = −1.</Marker>
      </Lead>
      <Tex tex={String.raw`(i - 2)(i + 2) = \cK{0}`} x={X} y={350} size={38} opacity={s5 * prog(t, T.trotzdem + 1.0, 0.6)} />
      <Takeaway x={X} y={460} width={600} size={36} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        If an equation has no solution, you invent one. This gives a field <Marker p={prog(t, T.schluss + 2.6, 0.7)}>because there was no solution before.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C4} step={60} kicker="Fields · Chapter 5" title="Inventing a number" size={116} lead={<>Field extensions <Marker p={prog(t, T.mark, 0.7)}>such as ℚ(√2).</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C4} step={60} title="Field extensions" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.nenne} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.quadrat + 1.2} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.ergibt} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.bilden} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.trotzdem + 1.0} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
