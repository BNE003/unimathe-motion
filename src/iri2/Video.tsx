// RI-V2 „Wenn die Uhr sich faltet“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C2, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIRI2: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.auf, T.schauen, 0.6, 0.5);
  const s2 = life(t, T.schauen, T.folgen, 0.6, 0.5);
  const s3 = life(t, T.folgen, T.woher, 0.6, 0.5);
  const s4 = life(t, T.woher, T.sieben, 0.6, 0.5);
  const s5 = life(t, T.sieben, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1150, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Multiplying on the clock</Kicker>
      <Kicker x={X} y={110} p={s2}>Zero divisors</Kicker>
      <Kicker x={X} y={110} p={s3}>Cancelling</Kicker>
      <Kicker x={X} y={110} p={s4}>Where zero divisors come from</Kicker>
      <Kicker x={X} y={110} p={s5}>Integral domains</Kicker>

      <Lead x={X} y={210} size={40} width={600} p={s1 * prog(t, T.was, 0.6)}>
        Times 2: every hour jumps to its double.
      </Lead>
      <Lead x={X} y={370} size={32} width={580} p={s1 * prog(t, T.band, 0.6)} color={TEXT.secondary}>
        On the clock, stretching means: the band winds around.
      </Lead>
      <Lead x={X} y={520} size={32} width={580} p={s1 * prog(t, T.spiegelt, 0.6)} color={TEXT.secondary}>
        Times 5 doesn’t fold, it reflects: 5 = −1.
      </Lead>

      <Lead x={X} y={210} size={40} width={600} p={s2 * prog(t, T.schauen, 0.6)}>
        What lands on <Marker p={prog(t, T.schauen + 1.4, 0.6)} color={MATH.mint.base}>zero?</Marker>
      </Lead>
      <Tex tex={String.raw`\cY{2 \cdot 3 = 0}, \quad 2 \neq 0,\; 3 \neq 0`} x={X} y={360} size={40} opacity={s2 * prog(t, T.zm3, 0.6)} />
      <Lead x={X} y={460} size={30} width={580} p={s2 * prog(t, T.solche, 0.6)} color={TEXT.secondary}>
        Zero divisor: a ≠ 0, and there is b ≠ 0 with ab = 0.
      </Lead>
      <Tex tex={String.raw`\ker(x \mapsto 2x) = \cM{\{0, 3\}} \neq \{0\}`} x={X} y={600} size={36} opacity={s2 * prog(t, T.kern, 0.6)} />

      <Lead x={X} y={210} size={40} width={600} p={s3 * prog(t, T.folgen, 0.6)}>
        Where things fall together, you may not cancel.
      </Lead>
      <Tex tex={String.raw`2 \cdot 1 = 2 \cdot 4, \quad \cK{1 \neq 4}`} x={X} y={390} size={40} opacity={s3 * prog(t, T.zm1, 0.6)} />
      <Tex tex={String.raw`ax = ay \iff a(x - y) = 0`} x={X} y={490} size={36} opacity={s3 * prog(t, T.darf, 0.6)} />
      <Lead x={X} y={580} size={30} width={580} p={s3 * prog(t, T.darf + 3.0, 0.6)} color={TEXT.secondary}>
        Cancelling a is allowed ⇔ the kernel of times a is {'{0}'}.
      </Lead>

      <Lead x={X} y={210} size={40} width={600} p={s4 * prog(t, T.woher, 0.6)}>
        Three steps of length 2 make a full lap.
      </Lead>
      <Tex tex={String.raw`6 = 2 \cdot 3 \;\Rightarrow\; 2 \cdot 3 \equiv 0`} x={X} y={390} size={40} opacity={s4 * prog(t, T.schritte + 1.6, 0.6)} />
      <Lead x={X} y={490} size={30} width={580} p={s4 * prog(t, T.kehrt, 0.6)} color={TEXT.secondary}>
        If the path of a returns to 0 before the full lap, a is a zero divisor.
      </Lead>

      <Lead x={X} y={210} size={40} width={600} p={s5 * prog(t, T.sieben, 0.6)}>
        With 7 hours, no multiplication folds.
      </Lead>
      <Lead x={X} y={360} size={30} width={580} p={s5 * prog(t, T.integ, 0.6)} color={TEXT.secondary}>
        Integral domain: no zero divisors, cancelling allowed.
      </Lead>
      <Takeaway x={X} y={480} width={620} size={38} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        A zero divisor folds the clock. Where nothing is folded, <Marker p={prog(t, T.schluss + 2.2, 0.7)}>you may cancel.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C2} step={60} kicker="Rings · Chapter 3" title="When the clock folds" size={116} lead={<>Zero divisors and <Marker p={prog(t, T.mark, 0.7)}>cancelling.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C2} step={60} title="Zero divisors" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.band + 1.0} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.fallen} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.zm3} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.kuerzen} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.integ} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
