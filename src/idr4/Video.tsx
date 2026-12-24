// DR-V4 „Irgendwann genau 120“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIDR4: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.du, T.auf, 0.6, 0.5);
  const s2 = life(t, T.auf, T.braucht, 0.6, 0.5);
  const s3 = life(t, T.braucht, T.wichtig, 0.6, 0.5);
  const s4 = life(t, T.wichtig, OUTRO, 0.6, 0.4);
  const f4 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>120 km in one hour</Kicker>
      <Kicker x={X} y={110} p={s2}>Average speed cameras</Kicker>
      <Kicker x={X} y={110} p={s3}>Without a kink</Kicker>
      <Kicker x={X} y={110} p={s4}>The most important consequence</Kicker>

      <Lead x={X} y={230} size={34} width={600} p={s1 * prog(t, T.mal, 0.6)} color={TEXT.secondary}>
        Sometimes 100, sometimes 150, at the traffic light 0.
      </Lead>
      <Lead x={X} y={320} size={36} width={600} p={s1 * prog(t, T.zeigt, 0.6)}>
        Does the speedometer show exactly 120 at some moment?
      </Lead>
      <Lead x={X} y={440} size={34} width={600} p={s1 * prog(t, T.dort, 0.6)}>
        Where the tangent is parallel to the secant: <Marker p={prog(t, T.dort + 1.4, 0.6)}>exactly 120.</Marker>
      </Lead>
      <Tex tex={String.raw`f'(\xi) = \frac{f(b) - f(a)}{b - a}`} x={X} y={590} size={42} opacity={s1 * prog(t, T.istF, 0.6)} />

      <Tex tex={String.raw`\frac{10\ \text{km}}{4\ \text{min}} = 150\ \tfrac{\text{km}}{\text{h}}`} x={X} y={260} size={42} opacity={s2 * prog(t, T.zehn, 0.6)} />
      <Lead x={X} y={400} size={36} width={600} p={s2 * prog(t, T.also, 0.6)}>
        So the car was going at <Marker p={prog(t, T.also + 1.0, 0.6)}>exactly 150</Marker> at some moment.
      </Lead>

      <Lead x={X} y={240} size={34} width={600} p={s3 * prog(t, T.braucht, 0.6)}>
        The theorem needs a graph without a kink.
      </Lead>
      <Lead x={X} y={370} size={32} width={600} p={s3 * prog(t, T.betrag, 0.6)} color={TEXT.secondary}>
        |x| on [−1, 2]: mean slope ⅓, but only slope 1 or −1 everywhere.
      </Lead>

      <Tex tex={String.raw`f' = 0 \text{ on an interval} \;\Rightarrow\; f \text{ constant}`} x={X} y={250} size={34} opacity={s4 * prog(t, T.istAbl, 0.6) * f4} />
      <Tex tex={String.raw`F' = G' \;\Rightarrow\; F = G + \cY{C}`} x={X} y={370} size={42} opacity={s4 * prog(t, T.daraus, 0.6) * f4} />
      <Lead x={X} y={480} size={36} width={600} p={s4 * prog(t, T.plusC, 0.6) * f4}>
        The <Marker p={prog(t, T.plusC + 0.8, 0.6)}>+ C</Marker> of integral calculus.
      </Lead>
      <Takeaway x={X} y={340} width={620} size={34} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        The mean slope is taken on somewhere. <Marker p={prog(t, T.schluss + 2.6, 0.7)}>From the derivative back to the function.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Differential calculus · Chapter 5" title="Exactly 120 at some moment" size={110} lead={<>The <Marker p={prog(t, T.mark, 0.7)}>mean value theorem.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Mean value theorem" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.dort + 0.4} src="sfx/lock.wav" vol={0.08} />
      <Sfx at={T.also} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.betrag + 4.2} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={T.plusC + 0.4} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
