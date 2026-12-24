// KZ-V6 „Jedes Polynom zerfällt“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C6, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIKZ6: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.parabel, T.beiden, 0.6, 0.5);
  const s2 = life(t, T.beiden, T.frage, 0.6, 0.5);
  const s3 = life(t, T.frage, T.abspalt, 0.6, 0.5);
  const s4 = life(t, T.abspalt, T.erinnerst, 0.6, 0.5);
  const s5 = life(t, T.erinnerst, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>No real root</Kicker>
      <Kicker x={X} y={110} p={s2}>Mirror pairs</Kicker>
      <Kicker x={X} y={110} p={s3}>Does every polynomial have a root?</Kicker>
      <Kicker x={X} y={110} p={s4}>Fundamental theorem of algebra</Kicker>
      <Kicker x={X} y={110} p={s5}>Back to the eigenvalues</Kicker>

      <Tex tex={String.raw`x^2 + 2x + 5 = 0`} x={X} y={230} size={44} opacity={s1 * prog(t, T.parabel, 0.6)} />
      <Tex tex={String.raw`x = -1 \pm \sqrt{-4} = \cY{-1 \pm 2i}`} x={X} y={340} size={40} opacity={s1 * prog(t, T.komplex, 0.6)} />
      <Lead x={X} y={420} size={32} width={560} p={s1 * prog(t, T.komplex + 1.0, 0.6)} color={TEXT.secondary}>
        √−4 means: a number whose square is −4. That is 2i.
      </Lead>

      <Tex tex={String.raw`p(\bar z) = \overline{p(z)}`} x={X} y={240} size={44} opacity={s2 * prog(t, T.hat, 0.6)} />
      <Lead x={X} y={320} size={34} width={560} p={s2 * prog(t, T.ist, 0.6)}>
        Real coefficients: roots come in <Marker p={prog(t, T.ist + 1.0, 0.6)}>mirror pairs.</Marker>
      </Lead>

      <Tex tex={String.raw`p(z) = z^3 + z^2 + 3z - 5`} x={X} y={240} size={38} opacity={s3 * prog(t, T.nimm, 0.6)} />
      <Lead x={X} y={320} size={32} width={560} p={s3 * prog(t, T.winzig, 0.6)} color={TEXT.secondary}>
        Small circle: the image does not go around 0.
      </Lead>
      <Lead x={X} y={420} size={32} width={560} p={s3 * prog(t, T.gross, 0.6)} color={TEXT.secondary}>
        Large circle: z³ dominates, the image goes around 0 three times.
      </Lead>
      <Lead x={X} y={560} size={34} width={560} p={s3 * prog(t, T.dazw, 0.6)}>
        In between, the curve has to <Marker p={prog(t, T.dazw + 1.4, 0.6)}>slide over 0.</Marker>
      </Lead>

      <Tex tex={String.raw`p(z) = (z - 1)(z^2 + 2z + 5)`} x={X} y={240} size={36} opacity={s4 * prog(t, T.abspalt + 1.0, 0.6)} />
      <Tex tex={String.raw`= (z - 1)(z + 1 - 2i)(z + 1 + 2i)`} x={X} y={320} size={34} opacity={s4 * prog(t, T.uebrig + 1.6, 0.6)} />
      <Lead x={X} y={400} size={34} width={560} p={s4 * prog(t, T.zerfaellt, 0.6)}>
        Degree n: exactly <Marker p={prog(t, T.zerfaellt + 1.4, 0.6)}>n linear factors.</Marker>
      </Lead>

      <Tex tex={String.raw`R = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \quad \lambda^2 = -1`} x={X} y={260} size={36} opacity={s5 * prog(t, T.hatte, 0.6) * (1 - prog(t, T.schluss - 0.4, 0.4))} />
      <Tex tex={String.raw`\lambda = \cY{\pm i}`} x={X} y={380} size={44} opacity={s5 * prog(t, T.inC, 0.6) * (1 - prog(t, T.schluss - 0.4, 0.4))} />
      <Takeaway x={X} y={360} width={600} size={36} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        In the complex numbers, every polynomial has a root. That’s why it splits <Marker p={prog(t, T.schluss + 3.2, 0.7)}>completely into linear factors.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C6} step={60} kicker="Complex numbers · Chapter 6" title="Every polynomial splits" size={112} lead={<>The fundamental theorem <Marker p={prog(t, T.mark, 0.7)}>of algebra.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C6} step={60} title="Polynomials" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.keine} src="sfx/accent_small.wav" vol={0.08} />
      <Sfx at={T.null} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.moment + 0.6} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.fund} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.inC} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
