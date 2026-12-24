// GW-V6 „Es muss eine Stelle geben“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIGW6: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.eine, T.oft, 0.6, 0.5);
  const s2 = life(t, T.oft, T.warum, 0.6, 0.5);
  const s3 = life(t, T.warum, T.beide, 0.6, 0.5);
  const s4 = life(t, T.beide, T.nur, 0.6, 0.5);
  const s5 = life(t, T.nur, OUTRO, 0.6, 0.4);
  const f5 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Three checks</Kicker>
      <Kicker x={X} y={110} p={s2}>Without lifting the pen?</Kicker>
      <Kicker x={X} y={110} p={s3}>A puzzle</Kicker>
      <Kicker x={X} y={110} p={s4}>Both conditions</Kicker>
      <Kicker x={X} y={110} p={s5}>Bisection</Kicker>

      <Tex tex={String.raw`f \text{ continuous at } a \;:\iff\; \lim_{x \to a} f(x) = f(a)`} x={X} y={240} size={36} opacity={s1 * prog(t, T.eine + 0.4, 0.6)} />
      <Lead x={X} y={340} size={32} width={600} p={s1 * prog(t, T.fw, 0.6)}>1. Does f(a) exist?</Lead>
      <Lead x={X} y={400} size={32} width={600} p={s1 * prog(t, T.gw, 0.6)}>2. Does the limit exist?</Lead>
      <Lead x={X} y={460} size={32} width={600} p={s1 * prog(t, T.gleich, 0.6)}>3. Do the two agree?</Lead>
      <Lead x={X} y={560} size={36} width={600} p={s1 * prog(t, T.alle, 0.6)}>
        Then <Marker p={prog(t, T.alle + 1.6, 0.6)}>neighbourhood and point</Marker> fit together.
      </Lead>

      <Tex tex={String.raw`f(x) = \frac{1}{x}`} x={X} y={240} size={46} opacity={s2 * prog(t, T.einsx, 0.6)} />
      <Lead x={X} y={360} size={32} width={600} p={s2 * prog(t, T.jeder, 0.6)} color={TEXT.secondary}>
        Can’t be drawn in one stroke, but continuous: at every point a ≠ 0, all three checks are passed.
      </Lead>
      <Lead x={X} y={520} size={36} width={600} p={s2 * prog(t, T.stelle, 0.6)}>
        You check continuity <Marker p={prog(t, T.stelle + 1.2, 0.6)}>point by point.</Marker>
      </Lead>

      <Lead x={X} y={230} size={32} width={600} p={s3 * prog(t, T.wand, 0.6)}>
        Up on Monday, down the same path on Tuesday, both times from 6 to 18:00.
      </Lead>
      <Lead x={X} y={350} size={34} width={600} p={s3 * prog(t, T.ort, 0.6)} color={TEXT.secondary}>
        Is there a place where they were at the same time on both days?
      </Lead>
      <Tex tex={String.raw`f \text{ continuous on } [a, b],\;\; f(a) < 0 < f(b)`} x={X} y={480} size={34} opacity={s3 * prog(t, T.satz, 0.6)} />
      <Tex tex={String.raw`\Longrightarrow\;\; f(\xi) = \cY{0} \text{ for some } \xi \in (a, b)`} x={X} y={560} size={34} opacity={s3 * prog(t, T.satz + 2.0, 0.6)} />
      <Lead x={X} y={660} size={32} width={600} p={s3 * prog(t, T.hier, 0.6)}>
        Here, f is the <Marker p={prog(t, T.hier + 1.2, 0.6)}>difference of the two curves.</Marker>
      </Lead>

      <Lead x={X} y={230} size={34} width={600} p={s4 * prog(t, T.mitSprung, 0.6)}>
        Without continuity: a jump skips 0.
      </Lead>
      <Lead x={X} y={350} size={34} width={600} p={s4 * prog(t, T.rat, 0.6)}>
        Without the real numbers: x² − 2 has no zero in ℚ.
      </Lead>
      <Lead x={X} y={480} size={36} width={600} p={s4 * prog(t, T.voll, 0.6)}>
        The <Marker p={prog(t, T.voll + 1.0, 0.6)}>completeness</Marker> closes the gap at √2.
      </Lead>

      <Tex tex={String.raw`f(x) = x^3 + x - 1`} x={X} y={240} size={42} opacity={s5 * prog(t, T.poly, 0.6) * f5} />
      <Tex tex={String.raw`f(0.5) = \cK{-0.375},\;\; f(0.75) \approx \cM{0.17}`} x={X} y={340} size={34} opacity={s5 * prog(t, T.mitte, 0.6) * f5} />
      <Lead x={X} y={440} size={34} width={600} p={s5 * prog(t, T.jedS, 0.6) * f5}>
        Every step halves the interval: ten steps, <Marker p={prog(t, T.zehn + 1.0, 0.6)}>three decimals.</Marker>
      </Lead>
      <Tex tex={String.raw`\xi \approx \cY{0.682}`} x={X} y={570} size={46} opacity={s5 * prog(t, T.zehn + 1.8, 0.6) * f5} />
      <Takeaway x={X} y={340} width={620} size={34} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        A continuous function on an interval doesn’t leave out any value. <Marker p={prog(t, T.schluss + 3.6, 0.7)}>No jumps, no gaps.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Limits · Chapter 6" title="There must be a point" size={104} lead={<>What continuity <Marker p={prog(t, T.mark, 0.7)}>guarantees.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Continuity" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.alle + 0.6} src="sfx/lock.wav" vol={0.08} />
      <Sfx at={T.einsx + 2.4} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={T.voll + 1.0} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.zehn + 2.0} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
