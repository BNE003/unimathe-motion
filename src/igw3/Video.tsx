// GW-V3 „Links, rechts, unendlich“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIGW3: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.betrag, T.eins, 0.6, 0.5);
  const s2 = life(t, T.eins, T.jetzt, 0.6, 0.5);
  const s3 = life(t, T.jetzt, T.oft, 0.6, 0.5);
  const s4 = life(t, T.oft, OUTRO, 0.6, 0.4);
  const f4 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>From the left, from the right</Kicker>
      <Kicker x={X} y={110} p={s2}>Poles</Kicker>
      <Kicker x={X} y={110} p={s3}>Towards infinity</Kicker>
      <Kicker x={X} y={110} p={s4}>The asymptote</Kicker>

      <Tex tex={String.raw`\lim_{x \to 0^+} \frac{|x|}{x} = \cL{1}`} x={X} y={240} size={42} opacity={s1 * prog(t, T.rechts, 0.6)} />
      <Tex tex={String.raw`\lim_{x \to 0^-} \frac{|x|}{x} = \cL{-1}`} x={X} y={360} size={42} opacity={s1 * prog(t, T.rechts + 1.6, 0.6)} />
      <Lead x={X} y={480} size={34} width={600} p={s1 * prog(t, T.gew, 0.6)}>
        The limit exists exactly when both of them exist and <Marker p={prog(t, T.gew + 2.6, 0.6)}>are equal.</Marker>
      </Lead>

      <Tex tex={String.raw`\lim_{x \to 0^+} \frac{1}{x} = \cY{+\infty}`} x={X} y={240} size={42} opacity={s2 * prog(t, T.schreibt, 0.6)} />
      <Lead x={X} y={350} size={32} width={600} p={s2 * prog(t, T.keine, 0.6)} color={TEXT.secondary}>
        Not a number but an abbreviation: beyond every bound M.
      </Lead>
      <Tex tex={String.raw`\lim_{x \to 0^-} \frac{1}{x} = \cY{-\infty}, \qquad \lim_{x \to 0} \frac{1}{x^2} = \cY{+\infty}`} x={X} y={460} size={34} opacity={s2 * prog(t, T.links, 0.6)} />
      <Lead x={X} y={570} size={34} width={600} p={s2 * prog(t, T.vorz, 0.6)}>
        The sign is revealed by <Marker p={prog(t, T.vorz + 1.2, 0.6)}>a number right next to it.</Marker>
      </Lead>

      <Tex tex={String.raw`\frac{x^2 + x}{x^2 + 1} = \frac{1 + \frac1x}{1 + \frac1{x^2}} \;\to\; \cY{1}`} x={X} y={250} size={40} opacity={s3 * prog(t, T.teilt, 0.6)} />
      <Lead x={X} y={380} size={34} width={600} p={s3 * prog(t, T.schlauch, 0.6)}>
        The tube game for sequences: for every ε there is a <Marker p={prog(t, T.jedem + 1.6, 0.6)}>bound M.</Marker>
      </Lead>

      <Tex tex={String.raw`g(1) = \frac{1 + 1}{1 + 1} = \cY{1}`} x={X} y={250} size={42} opacity={s4 * prog(t, T.rechne, 0.6) * f4} />
      <Lead x={X} y={360} size={34} width={600} p={s4 * prog(t, T.schneidet, 0.6) * f4} color={TEXT.secondary}>
        The graph crosses the asymptote and then approaches it from above.
      </Lead>
      <Tex tex={String.raw`\frac{\sin x}{x} \to 0 \quad (x \to \infty)`} x={X} y={480} size={40} opacity={s4 * prog(t, T.sinus, 0.6) * f4} />
      <Lead x={X} y={590} size={36} width={600} p={s4 * prog(t, T.asym, 0.6) * f4}>
        An asymptote describes the end, <Marker p={prog(t, T.asym + 1.4, 0.6)}>not a ban.</Marker>
      </Lead>
      <Takeaway x={X} y={340} width={620} size={34} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Check left and right separately. Infinity means: beyond every bound. <Marker p={prog(t, T.schluss + 5.0, 0.7)}>An asymptote only describes the end.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Limits · Chapter 3" title="Left, right, infinity" size={110} lead={<>When the neighbourhood splits <Marker p={prog(t, T.mark, 0.7)}>or reaches to infinity.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="One-sided and infinite" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.rechts + 0.6} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.hoehe + 1.4} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.rechne + 1.4} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.asym + 0.6} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
