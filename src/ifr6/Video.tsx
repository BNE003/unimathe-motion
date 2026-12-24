// FR-V6 „Die Reihenfolge zählt“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIFR6: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.eins, T.jetzt, 0.6, 0.5);
  const s2 = life(t, T.jetzt, T.noch, 0.6, 0.5);
  const s3 = life(t, T.noch, T.bei, 0.6, 0.5);
  const s4 = life(t, T.bei, OUTRO, 0.6, 0.4);
  const f4 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Alternating signs</Kicker>
      <Kicker x={X} y={110} p={s2}>Rearranging</Kicker>
      <Kicker x={X} y={110} p={s3}>Riemann’s theorem</Kicker>
      <Kicker x={X} y={110} p={s4}>Absolute convergence</Kicker>

      <Tex tex={String.raw`1 - \tfrac12 + \tfrac13 - \tfrac14 + \dots`} x={X} y={240} size={42} opacity={s1 * prog(t, T.eins, 0.6)} />
      <Lead x={X} y={330} size={32} width={560} p={s1 * prog(t, T.jeder, 0.6)}>
        The jumps get shorter and change direction: <Marker p={prog(t, T.so, 0.6)}>nested intervals.</Marker>
      </Lead>
      <Tex tex={String.raw`= \cY{\ln 2} \approx 0.693`} x={X} y={480} size={42} opacity={s1 * prog(t, T.die, 0.6)} />
      <Lead x={X} y={560} size={30} width={560} p={s1 * prog(t, T.leib, 0.6)} color={TEXT.secondary}>
        Leibniz: summands decrease monotonically to 0, signs alternate.
      </Lead>

      <Tex tex={String.raw`1 + \tfrac13 - \tfrac12 + \tfrac15 + \tfrac17 - \tfrac14 + \dots`} x={X} y={240} size={38} opacity={s2 * prog(t, T.einsP, 0.6)} />
      <Tex tex={String.raw`= \cY{\tfrac32 \ln 2} \approx 1.040`} x={X} y={350} size={42} opacity={s2 * prog(t, T.trotz, 0.6)} />
      <Lead x={X} y={450} size={34} width={560} p={s2 * prog(t, T.endl, 0.6)}>
        The same summands, <Marker p={prog(t, T.hier, 0.6)}>a different value.</Marker>
      </Lead>

      <Tex tex={String.raw`\cS{1 + \tfrac13 + \tfrac15 + \dots} = \infty`} x={X} y={240} size={38} opacity={s3 * prog(t, T.pos, 0.6)} />
      <Tex tex={String.raw`\cL{\tfrac12 + \tfrac14 + \tfrac16 + \dots} = \infty`} x={X} y={320} size={38} opacity={s3 * prog(t, T.neg, 0.6)} />
      <Lead x={X} y={410} size={32} width={560} p={s3 * prog(t, T.nimm, 0.6)} color={TEXT.secondary}>
        Positive ones until above the target, negative ones until below, and so on. The swings shrink.
      </Lead>
      <Lead x={X} y={560} size={36} width={560} p={s3 * prog(t, T.genauso, 0.6)}>
        <Marker p={prog(t, T.genauso + 0.8, 0.6)}>Every value</Marker> can be reached.
      </Lead>

      <Tex tex={String.raw`1 - \tfrac14 + \tfrac19 - \tfrac{1}{16} + \dots`} x={X} y={240} size={40} opacity={s4 * prog(t, T.bei, 0.6) * f4} />
      <Tex tex={String.raw`\cS{\tfrac{\pi^2}{8}} - \cL{\tfrac{\pi^2}{24}} = \cY{\tfrac{\pi^2}{12}}`} x={X} y={350} size={44} opacity={s4 * prog(t, T.inWel, 0.6) * f4} />
      <Lead x={X} y={460} size={34} width={560} p={s4 * prog(t, T.abs, 0.6) * f4}>
        Both piles finite: <Marker p={prog(t, T.nur, 0.6)}>rearranging allowed.</Marker>
      </Lead>
      <Takeaway x={X} y={360} width={600} size={36} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        For absolutely convergent series, the order doesn’t matter. For conditionally convergent ones <Marker p={prog(t, T.schluss + 3.4, 0.7)}>it decides the value.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C6} step={60} kicker="Sequences and series · Chapter 6" title="The order counts" size={112} lead={<>Why you can’t simply <Marker p={prog(t, T.mark, 0.7)}>rearrange infinite sums.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C6} step={60} title="Leibniz and absolute convergence" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.die} src="sfx/lock.wav" vol={0.08} />
      <Sfx at={T.einsP - 0.4} src="sfx/whoosh.wav" vol={0.06} />
      <Sfx at={T.hier} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.acht} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.abs} src="sfx/lock.wav" vol={0.08} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
