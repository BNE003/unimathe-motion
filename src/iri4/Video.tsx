// RI-V4 „Zahlen ohne Übertrag“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIRI4: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.elf, T.mult, 0.6, 0.5);
  const s2 = life(t, T.mult, T.div, 0.6, 0.5);
  const s3 = life(t, T.div, T.teilt, 0.6, 0.5);
  const s4 = life(t, T.teilt, T.null, 0.6, 0.5);
  const s5 = life(t, T.null, T.nur, 0.6, 0.5);
  const s6 = life(t, T.nur, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1360, 520]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Number and polynomial</Kicker>
      <Kicker x={X} y={110} p={s2}>Multiplying</Kicker>
      <Kicker x={X} y={110} p={s3}>Division with remainder</Kicker>
      <Kicker x={X} y={110} p={s4}>The remainder is the value</Kicker>
      <Kicker x={X} y={110} p={s5}>Roots</Kicker>
      <Kicker x={X} y={110} p={s6}>Only without zero divisors</Kicker>

      <Lead x={X} y={210} size={40} width={560} p={s1 * prog(t, T.elf, 0.6)}>
        A number, digit by digit.
      </Lead>
      <Lead x={X} y={330} size={36} width={560} p={s1 * prog(t, T.ersetze, 0.6)}>
        Replace 10 by <Marker p={prog(t, T.ersetze + 0.6, 0.6)} color={MATH.sky.base}>x.</Marker>
      </Lead>
      <Lead x={X} y={440} size={32} width={540} p={s1 * prog(t, T.eine, 0.6)} color={TEXT.secondary}>
        A number is a polynomial into which 10 has been substituted.
      </Lead>

      <Lead x={X} y={210} size={40} width={560} p={s2 * prog(t, T.mult, 0.6)}>
        The same rectangle, the same digits.
      </Lead>
      <Lead x={X} y={340} size={32} width={540} p={s2 * prog(t, T.ohne, 0.6)} color={TEXT.secondary}>
        Polynomials calculate like numbers, only <Marker p={prog(t, T.ohne + 1.2, 0.6)}>without carries.</Marker>
      </Lead>
      <Tex tex={String.raw`\deg(fg) = \deg f + \deg g`} x={X} y={500} size={38} opacity={s2 * prog(t, T.grad + 1.4, 0.6)} />

      <Lead x={X} y={210} size={40} width={560} p={s3 * prog(t, T.div, 0.6)}>
        The same steps as in long division.
      </Lead>
      <Tex tex={String.raw`f = q \cdot g + r, \quad \deg r < \deg g`} x={X} y={400} size={36} opacity={s3 * prog(t, T.rest + 1.4, 0.6)} />

      <Lead x={X} y={210} size={40} width={560} p={s4 * prog(t, T.teilt, 0.6)}>
        If you divide by x − a, a number is left as the remainder.
      </Lead>
      <Tex tex={String.raw`f = (x - a) \cdot q + \cY{f(a)}`} x={X} y={400} size={42} opacity={s4 * prog(t, T.wert, 0.6)} />
      <Lead x={X} y={500} size={32} width={540} p={s4 * prog(t, T.wert, 0.6)} color={MATH.yellow.base}>
        The remainder is the value.
      </Lead>

      <Lead x={X} y={210} size={40} width={560} p={s5 * prog(t, T.null, 0.6)}>
        Root a ⇒ x − a divides the polynomial.
      </Lead>
      <Tex tex={String.raw`f(a) = 0 \iff (x - a) \mid f`} x={X} y={400} size={40} opacity={s5 * prog(t, T.null + 1.2, 0.6)} />
      <Lead x={X} y={500} size={32} width={540} p={s5 * prog(t, T.deshalb, 0.6)} color={TEXT.secondary}>
        Degree n: at most n roots.
      </Lead>

      <Lead x={X} y={210} size={40} width={560} p={s6 * prog(t, T.nur, 0.6)}>
        With zero divisors, the rule fails.
      </Lead>
      <Takeaway x={X} y={420} width={600} size={38} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Polynomials calculate like numbers without carries. Every root <Marker p={prog(t, T.schluss + 2.4, 0.7)}>splits off a linear factor.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C4} step={60} kicker="Rings · Chapter 5" title="Numbers without carries" size={116} lead={<>Polynomials calculate <Marker p={prog(t, T.mark, 0.7)}>like numbers.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C4} step={60} title="Polynomial rings" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.ersetze + 0.4} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.eine} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.erst + 1.6} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.setzt + 1.2} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.wert} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.uhr + 1.2} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
