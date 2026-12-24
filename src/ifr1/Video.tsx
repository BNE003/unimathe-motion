// FR-V1 „Irgendwann für immer“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIFR1: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.aus, T.erste, 0.6, 0.5);
  const s2 = life(t, T.erste, T.zweite, 0.6, 0.5);
  const s3 = life(t, T.zweite, T.ende, 0.6, 0.5);
  const s4 = life(t, T.ende, T.wie, 0.6, 0.5);
  const s5 = life(t, T.wie, OUTRO, 0.6, 0.4);
  const f5 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>The game from “Logic”</Kicker>
      <Kicker x={X} y={110} p={s2}>Mistake 1: closer and closer</Kicker>
      <Kicker x={X} y={110} p={s3}>Mistake 2: never reaches it</Kicker>
      <Kicker x={X} y={110} p={s4}>Only the end counts</Kicker>
      <Kicker x={X} y={110} p={s5}>Finding N</Kicker>

      <Tex tex={String.raw`\forall \cM{\varepsilon} > 0\;\; \exists \cY{N}\;\; \forall n \ge N\colon`} x={X} y={230} size={38} opacity={s1 * prog(t, T.aus + 0.4, 0.6)} />
      <Tex tex={String.raw`|a_n - a| < \cM{\varepsilon}`} x={X} y={300} size={40} opacity={s1 * prog(t, T.aus + 0.8, 0.6)} />
      <Lead x={X} y={400} size={34} width={560} p={s1 * prog(t, T.gewinnst, 0.6)}>
        If you win against <Marker p={prog(t, T.gewinnst + 0.8, 0.6)}>every ε,</Marker> the sequence converges.
      </Lead>

      <Lead x={X} y={220} size={34} width={560} p={s2 * prog(t, T.einsN, 0.6)}>
        1/n gets closer and closer to 0, but also to −1.
      </Lead>
      <Tex tex={String.raw`\left|\tfrac1n - (-1)\right| = \cM{1 + \tfrac1n} > \cL{1}`} x={X} y={360} size={42} opacity={s2 * prog(t, T.abstand, 0.6)} />
      <Lead x={X} y={460} size={36} width={560} p={s2 * prog(t, T.immerN, 0.6)}>
        Closer and closer is not the same as <Marker p={prog(t, T.immerN + 1.2, 0.6)}>arbitrarily close.</Marker>
      </Lead>

      <Tex tex={String.raw`c_n = \tfrac{1 + (-1)^n}{n}\colon\;\; \cY{0},\, 1,\, \cY{0},\, \tfrac12,\, \cY{0},\, \tfrac13,\, \dots`} x={X} y={240} size={36} opacity={s3 * prog(t, T.schau, 0.6)} />
      <Lead x={X} y={340} size={34} width={560} p={s3 * prog(t, T.springt, 0.6)} color={TEXT.secondary}>
        It jumps away and keeps landing exactly on 0.
      </Lead>
      <Lead x={X} y={460} size={36} width={560} p={s3 * prog(t, T.konv, 0.6)}>
        It converges anyway: <Marker p={prog(t, T.konv + 1.0, 0.6)}>reaching is allowed.</Marker>
      </Lead>

      <Lead x={X} y={220} size={36} width={560} p={s4 * prog(t, T.amGw, 0.6)}>
        Finitely many terms don’t change the limit. Convergence is a property of the <Marker p={prog(t, T.eig + 0.6, 0.6)}>tail.</Marker>
      </Lead>
      <Lead x={X} y={430} size={32} width={560} p={s4 * prog(t, T.daraus, 0.6)} color={TEXT.secondary}>
        That’s why every convergent sequence is bounded: the tail lies in the tube, before it there are only finitely many terms.
      </Lead>

      <Tex tex={String.raw`|a_n - 2| = \cM{\frac{5}{n+3}}`} x={X} y={240} size={42} opacity={s5 * prog(t, T.ihr, 0.6) * f5} />
      <Tex tex={String.raw`\frac{5}{n+3} < \cL{\frac{5}{n}} < \varepsilon \;\Leftarrow\; n > \frac{5}{\varepsilon}`} x={X} y={360} size={40} opacity={s5 * prog(t, T.fuenf, 0.6) * f5} />
      <Tex tex={String.raw`\varepsilon = 0.1\colon\;\; N = \cY{51}`} x={X} y={480} size={40} opacity={s5 * prog(t, T.fuerEps, 0.6) * f5} />
      <Lead x={X} y={570} size={32} width={560} p={s5 * prog(t, T.aber, 0.6) * f5} color={TEXT.secondary}>
        Generous estimates are allowed. The smallest N would be 48.
      </Lead>
      <Takeaway x={X} y={360} width={600} size={36} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Convergence means: eventually and forever <Marker p={prog(t, T.schluss + 2.6, 0.7)}>arbitrarily close.</Marker> Not closer and closer, and reaching is allowed.
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Sequences and series · Chapter 2" title="Eventually and forever" size={116} lead={<>What convergence <Marker p={prog(t, T.mark, 0.7)}>really means.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Convergence" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.inEinen + 0.3} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={T.springt + 1.4} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.ersetze + 0.4} src="sfx/whoosh.wav" vol={0.06} />
      <Sfx at={T.fuerEps + 0.6} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
