// KZ-V4 „Drehen und strecken“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIKZ4: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.einen, T.falle, 0.6, 0.5);
  const s2 = life(t, T.falle, T.malZ, 0.6, 0.5);
  const s3 = life(t, T.malZ, T.regel, 0.6, 0.5);
  const s4 = life(t, T.regel, T.nebenbei, 0.6, 0.5);
  const s5 = life(t, T.nebenbei, T.winkelAdd, 0.6, 0.5);
  const s6 = life(t, T.winkelAdd, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Length and angle</Kicker>
      <Kicker x={X} y={110} p={s2}>A trap</Kicker>
      <Kicker x={X} y={110} p={s3}>Times z</Kicker>
      <Kicker x={X} y={110} p={s4}>The most important rule</Kicker>
      <Kicker x={X} y={110} p={s5}>A gift</Kicker>
      <Kicker x={X} y={110} p={s6}>Where the e comes from</Kicker>

      <Lead x={X} y={210} size={34} width={560} p={s1 * prog(t, T.oder, 0.6)}>
        Instead of coordinates: <Marker p={prog(t, T.oder + 1.0, 0.6)} color={MATH.sky.base}>length</Marker> and <Marker p={prog(t, T.oder + 2.4, 0.6)} color={MATH.lavender.base}>angle.</Marker>
      </Lead>
      <Tex tex={String.raw`z = r\,(\cos\varphi + i \sin\varphi)`} x={X} y={360} size={40} opacity={s1 * prog(t, T.polar, 0.6)} />
      <Lead x={X} y={430} size={30} width={560} p={s1 * prog(t, T.polar + 0.8, 0.6)} color={TEXT.secondary}>
        Polar form. r = |z| is the length, φ the angle.
      </Lead>

      <Tex tex={String.raw`\arctan\tfrac{1}{1} = \arctan\tfrac{-1}{-1} = 45^\circ`} x={X} y={240} size={38} opacity={s2 * prog(t, T.arcus, 0.6)} />
      <Lead x={X} y={320} size={34} width={560} p={s2 * prog(t, T.skizze, 0.6)}>
        The arctangent does not know the quadrant. <Marker p={prog(t, T.skizze + 1.6, 0.6)}>Always make a sketch.</Marker>
      </Lead>

      <Lead x={X} y={210} size={34} width={560} p={s3 * prog(t, T.schickt, 0.6)}>
        Times z sends 1 to z and i to iz, so to z rotated by 90°.
      </Lead>
      <Lead x={X} y={390} size={34} width={560} p={s3 * prog(t, T.dreht, 0.6)}>
        Times z <Marker p={prog(t, T.dreht + 1.0, 0.6)} color={MATH.lavender.base}>rotates</Marker> by the angle of z and <Marker p={prog(t, T.dreht + 2.4, 0.6)} color={MATH.sky.base}>stretches</Marker> by |z|.
      </Lead>

      <Tex tex={String.raw`|z w| = |z| \cdot |w|`} x={X} y={240} size={42} opacity={s4 * prog(t, T.beim, 0.6)} />
      <Tex tex={String.raw`\arg(z w) = \arg z + \arg w`} x={X} y={330} size={42} opacity={s4 * prog(t, T.beim + 1.4, 0.6)} />
      <Lead x={X} y={410} size={32} width={560} p={s4 * prog(t, T.ausm, 0.6)} color={TEXT.secondary}>
        If you expand it, you land on the same point.
      </Lead>

      <Lead x={X} y={210} size={32} width={560} p={s5 * prog(t, T.zwei, 0.6)}>
        Multiply two arrows of length 1, compare the parts:
      </Lead>
      <Tex tex={String.raw`\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta`} x={X} y={360} size={30} opacity={s5 * prog(t, T.real, 0.6)} />
      <Tex tex={String.raw`\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta`} x={X} y={430} size={30} opacity={s5 * prog(t, T.real + 1.6, 0.6)} />

      <Tex tex={String.raw`e^{i\alpha} \cdot e^{i\beta} = e^{i(\alpha + \beta)}`} x={X} y={240} size={40} opacity={s6 * prog(t, T.winkelAdd + 0.6, 0.6) * (1 - prog(t, T.schluss - 0.4, 0.4))} />
      <Tex tex={String.raw`e^{x} = \lim_{n\to\infty} \left(1 + \tfrac{x}{n}\right)^{n}`} x={X} y={350} size={36} opacity={s6 * prog(t, T.grenz, 0.6) * (1 - prog(t, T.schluss - 0.4, 0.4))} />
      <Tex tex={String.raw`e^{i\pi} = \cY{-1}`} x={X} y={460} size={48} opacity={s6 * prog(t, T.eiPi, 0.6) * (1 - prog(t, T.schluss - 0.4, 0.4))} />
      <Takeaway x={X} y={360} width={600} size={36} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Multiplying means rotating and stretching. The lengths are multiplied, <Marker p={prog(t, T.schluss + 3.0, 0.7)}>the angles are added.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C4} step={60} kicker="Complex numbers · Chapter 4" title="Rotating and stretching" size={116} lead={<>The polar form and <Marker p={prog(t, T.mark, 0.7)}>e to the iφ.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C4} step={60} title="Polar form" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.skizze + 0.6} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.schickt + 0.6} src="sfx/whoosh.wav" vol={0.06} />
      <Sfx at={T.weil + 0.6} src="sfx/whoosh.wav" vol={0.06} />
      <Sfx at={T.prod + 1.4} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.endet + 0.4} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
