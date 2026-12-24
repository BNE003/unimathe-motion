// DR-V6 „Mehr als eine Gerade“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {FONT, useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {useCanvasFonts} from '../img/useCanvasFonts';
import {C1, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const ROWS: [string, string, string, string][] = [
  ['sin 1', '0.84147', '', MATH.sky.base],
  ['T₁(1)', '1', '0.16', MATH.lavender.base],
  ['T₃(1)', '0.83333', '0.008', MATH.mint.base],
  ['T₅(1)', '0.84167', '0.0002', MATH.yellow.base],
];
export const VideoIDR6: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.tang, T.sinus, 0.6, 0.5);
  const s2 = life(t, T.sinus, T.wie, 0.6, 0.5);
  const s3 = life(t, T.wie, T.ehoch, 0.6, 0.5);
  const s4 = life(t, T.ehoch, OUTRO, 0.6, 0.4);
  const f4 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>More than value and slope</Kicker>
      <Kicker x={X} y={110} p={s2}>The sine</Kicker>
      <Kicker x={X} y={110} p={s3}>How good?</Kicker>
      <Kicker x={X} y={110} p={s4}>The exponential function</Kicker>

      <Lead x={X} y={240} size={34} width={600} p={s1 * prog(t, T.tang + 0.3, 0.6)}>
        The tangent copies <Marker p={prog(t, T.tang + 1.6, 0.6)}>value and slope.</Marker>
      </Lead>
      <Lead x={X} y={360} size={32} width={600} p={s1 * prog(t, T.poly, 0.6)} color={TEXT.secondary}>
        Degree 2 also matches the curvature, degree 3 its change as well.
      </Lead>
      <Tex tex={String.raw`T_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(0)}{k!}\, x^k`} x={X} y={500} size={40} opacity={s1 * prog(t, T.taylor, 0.6)} />

      <Lead x={X} y={240} size={32} width={600} p={s2 * prog(t, T.sinus, 0.6)} color={TEXT.secondary}>
        Derivatives at 0: 0, 1, 0, −1, …
      </Lead>
      <Tex tex={String.raw`\sin x \approx \cL{x} \cM{\,-\, \frac{x^3}{6}} \cY{\,+\, \frac{x^5}{120}}`} x={X} y={350} size={42} opacity={s2 * prog(t, T.daraus, 0.6)} />
      <Lead x={X} y={470} size={34} width={600} p={s2 * prog(t, T.jeder, 0.6)}>
        Every summand <Marker p={prog(t, T.jeder + 1.2, 0.6)}>lengthens the stretch</Marker> on which it fits.
      </Lead>

      {ROWS.map(([n, v, e, c], i) => (
        <div key={i} style={{position: 'absolute', left: X, top: 230 + i * 62, display: 'flex', gap: 40, fontFamily: FONT.mono, fontWeight: 800, fontSize: 32, color: c, opacity: s3 * prog(t, i === 0 ? T.beiX : T.liefert + 2.0 * (i - 1), 0.5)}}>
          <span style={{width: 130}}>{n}</span>
          <span style={{width: 170}}>{v}</span>
          <span style={{color: MATH.coral.base}}>{e ? `error ${e}` : ''}</span>
        </div>
      ))}
      <Lead x={X} y={530} size={34} width={600} p={s3 * prog(t, T.stufe, 0.6)}>
        Every stage: error <Marker p={prog(t, T.stufe + 1.0, 0.6)}>more than ten times smaller.</Marker>
      </Lead>

      <Tex tex={String.raw`e^x = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \dots`} x={X} y={300} size={40} opacity={s4 * prog(t, T.tpoly, 0.6) * f4} />
      <Lead x={X} y={420} size={34} width={600} p={s4 * prog(t, T.unendl, 0.6) * f4}>
        With infinitely many summands: <Marker p={prog(t, T.unendl + 1.2, 0.6)}>the function itself.</Marker>
      </Lead>
      <Takeaway x={X} y={340} width={620} size={34} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        The tangent copies the value and the slope. <Marker p={prog(t, T.schluss + 2.4, 0.7)}>Taylor polynomials copy more and hold further.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Differential calculus · Chapter 7" title="More than a straight line" size={110} lead={<>Taylor polynomials as <Marker p={prog(t, T.mark, 0.7)}>better tangents.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Taylor" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.daraus + 0.4} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.daraus + 2.4} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.daraus + 5.0} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.stufe + 0.6} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
