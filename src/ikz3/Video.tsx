// KZ-V3 „Spiegeln und teilen“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C3, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const RX = 860;
export const VideoIKZ3: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.spiegle, T.fehler, 0.6, 0.5);
  const s2 = life(t, T.fehler, T.mitB, 0.6, 0.5);
  const s3 = life(t, T.mitB, T.teilen, 0.6, 0.5);
  const s4 = life(t, T.teilen, T.geom, 0.6, 0.5);
  const s5 = life(t, T.geom, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Reflecting</Kicker>
      <Kicker x={X} y={110} p={s2}>A mix-up</Kicker>
      <Kicker x={X} y={110} p={s3}>Distances</Kicker>
      <Kicker x={X} y={110} p={s4}>Dividing</Kicker>
      <Kicker x={X} y={110} p={s5}>Dividing means taking back</Kicker>

      <Tex tex={String.raw`\overline{1 + 2i} = \cM{1 - 2i}`} x={X} y={230} size={42} opacity={s1 * prog(t, T.entsteht, 0.6)} />
      <Tex tex={String.raw`z + \bar z = 2`} x={X} y={330} size={40} opacity={s1 * prog(t, T.summe, 0.6)} />
      <Tex tex={String.raw`z \cdot \bar z = 5`} x={X} y={420} size={40} opacity={s1 * prog(t, T.fuenf, 0.6)} />
      <Tex tex={String.raw`(a + bi)(a - bi) = a^2 + b^2 = \cY{|z|^2}`} x={X} y={530} size={36} opacity={s1 * prog(t, T.allg + 1.0, 0.6)} />
      <Lead x={X} y={600} size={30} width={560} p={s1 * prog(t, T.betrag, 0.6)} color={TEXT.secondary}>
        The absolute value |z| is the distance from zero.
      </Lead>

      <Tex tex={String.raw`|z|^2 = z \bar z = \cM{5}`} x={X} y={240} size={42} opacity={s2 * prog(t, T.fehler + 1.0, 0.6)} />
      <Tex tex={String.raw`z^2 = \cK{-3 + 4i}`} x={X} y={340} size={42} opacity={s2 * prog(t, T.zq, 0.6)} />
      <Lead x={X} y={420} size={34} width={560} p={s2 * prog(t, T.laenge, 0.6)}>
        Same length, <Marker p={prog(t, T.laenge + 1.6, 0.6)} color={MATH.coral.base}>different direction.</Marker>
      </Lead>

      <Tex tex={String.raw`|z - w| = \text{distance between } z \text{ and } w`} x={X} y={240} size={36} opacity={s3 * prog(t, T.zw, 0.6)} />
      <Tex tex={String.raw`|z - 1| = 2`} x={X} y={340} size={42} opacity={s3 * prog(t, T.kreis, 0.6)} />
      <Lead x={X} y={410} size={32} width={560} p={s3 * prog(t, T.kreis + 1.2, 0.6)} color={TEXT.secondary}>
        All the points at distance 2 from 1: a circle.
      </Lead>

      <Lead x={X} y={210} size={36} width={540} p={s4 * prog(t, T.rezept, 0.6)}>
        Expand with the <Marker p={prog(t, T.rezept + 1.6, 0.6)} color={MATH.mint.base}>mirror image</Marker> of the denominator.
      </Lead>
      <Lead x={X} y={370} size={32} width={540} p={s4 * prog(t, T.unten + 1.6, 0.6)} color={TEXT.secondary}>
        The denominator becomes real, as with 1 + √2 in the lesson on fields.
      </Lead>
      <Lead x={X} y={520} size={34} width={540} p={s4 * prog(t, T.genau, 0.6)}>
        The result is the <Marker p={prog(t, T.genau + 1.0, 0.6)}>number from video 2.</Marker>
      </Lead>
      <Tex tex={String.raw`\text{Video 2: } (2 + 3i)(1 - i) = 5 + i`} x={RX} y={220} size={32} color={TEXT.secondary} opacity={s4 * prog(t, T.letzten, 0.6)} />
      <Tex tex={String.raw`\dfrac{5 + i}{1 - i} = \;?`} x={RX} y={340} size={46} opacity={s4 * prog(t, T.was, 0.6)} />
      <Tex tex={String.raw`= \dfrac{(5 + i)\,\cM{(1 + i)}}{(1 - i)\,\cM{(1 + i)}}`} x={RX} y={490} size={42} opacity={s4 * prog(t, T.rezept + 2.4, 0.6)} />
      <Tex tex={String.raw`\text{bottom: } (1 - i)(1 + i) = 1 - i^2 = \cS{2}`} x={RX} y={620} size={34} opacity={s4 * prog(t, T.unten, 0.6)} />
      <Tex tex={String.raw`\text{top: } 5 + 5i + i + i^2 = 4 + 6i`} x={RX} y={700} size={34} opacity={s4 * prog(t, T.oben, 0.6)} />
      <Tex tex={String.raw`= \dfrac{4 + 6i}{2} = \cY{2 + 3i}`} x={RX} y={830} size={46} opacity={s4 * prog(t, T.geteilt, 0.6)} />

      <Lead x={X} y={210} size={34} width={560} p={s5 * prog(t, T.geom, 0.6) * (1 - prog(t, T.schluss - 0.4, 0.4))}>
        The fraction takes the multiplication back.
      </Lead>
      <Tex tex={String.raw`\dfrac{1}{z} = \dfrac{\cM{\bar z}}{|z|^2}, \qquad \dfrac{1}{i} = -i`} x={X} y={370} size={42} opacity={s5 * prog(t, T.allg2, 0.6) * (1 - prog(t, T.schluss - 0.4, 0.4))} />
      <Takeaway x={X} y={360} width={600} size={36} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        With its mirror image, every complex number becomes real: z · z̄ = |z|². That’s why you can divide by <Marker p={prog(t, T.schluss + 3.6, 0.7)}>everything except 0.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C3} step={60} kicker="Complex numbers · Chapter 3" title="Reflecting and dividing" size={116} lead={<>Conjugation, absolute value, <Marker p={prog(t, T.mark, 0.7)}>division.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C3} step={60} title="Conjugate and absolute value" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.entsteht} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.fuenf} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.zq + 0.6} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.kreis + 0.6} src="sfx/whoosh.wav" vol={0.06} />
      <Sfx at={T.geteilt} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.durch2 + 1.8} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
