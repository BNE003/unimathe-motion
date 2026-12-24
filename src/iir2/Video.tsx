// IR-V2 „Fläche mit Vorzeichen“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIIR2: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.auf, T.wer, 0.6, 0.5);
  const s2 = life(t, T.wer, T.mittel, 0.6, 0.5);
  const s3 = life(t, T.mittel, T.dass, 0.6, 0.5);
  const s4 = life(t, T.dass, OUTRO, 0.6, 0.4);
  const f4 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 560]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>A lift</Kicker>
      <Kicker x={X} y={110} p={s2}>Area to colour in</Kicker>
      <Kicker x={X} y={110} p={s3}>The mean value</Kicker>
      <Kicker x={X} y={110} p={s4}>Estimating</Kicker>

      <Lead x={X} y={240} size={34} width={600} p={s1 * prog(t, T.sinus, 0.6)} color={TEXT.secondary}>
        First up, then down.
      </Lead>
      <Tex tex={String.raw`\int_0^{\pi} \sin t\,dt = \cM{2}, \quad \int_{\pi}^{2\pi} \sin t\,dt = \cL{-2}`} x={X} y={350} size={36} opacity={s1 * prog(t, T.von, 0.6)} />
      <Tex tex={String.raw`\int_0^{2\pi} \sin t\,dt = \cY{0}`} x={X} y={460} size={40} opacity={s1 * prog(t, T.ganze, 0.6)} />
      <Lead x={X} y={550} size={34} width={600} p={s1 * prog(t, T.keine, 0.6)}>
        That is <Marker p={prog(t, T.keine + 1.4, 0.6)}>the displacement.</Marker>
      </Lead>
      <Tex tex={String.raw`\int_0^{2\pi} |\sin t|\,dt = \cM{4} \;\;\text{(travelled)}`} x={X} y={670} size={36} opacity={s1 * prog(t, T.gefahren, 0.6)} />

      <Lead x={X} y={240} size={36} width={600} p={s2 * prog(t, T.wer, 0.6)}>
        Area to colour in: find zeros, integrate piece by piece, add absolute values.
      </Lead>
      <Lead x={X} y={440} size={38} width={600} p={s2 * prog(t, T.selbst, 0.6)}>
        The integral is a <Marker p={prog(t, T.selbst + 1.2, 0.6)}>signed area.</Marker>
      </Lead>

      <Lead x={X} y={240} size={34} width={600} p={s3 * prog(t, T.stell, 0.6)} color={TEXT.secondary}>
        The area settles like water: the hill fills up the edges.
      </Lead>
      <Tex tex={String.raw`\bar f = \frac{1}{b - a} \int_a^b f(x)\,dx`} x={X} y={370} size={40} opacity={s3 * prog(t, T.berg + 2.0, 0.6)} />
      <Tex tex={String.raw`\frac{1}{\pi} \cdot 2 = \cY{\frac{2}{\pi}} \approx 0.64`} x={X} y={490} size={40} opacity={s3 * prog(t, T.hoehe, 0.6)} />
      <Lead x={X} y={610} size={34} width={600} p={s3 * prog(t, T.stetig, 0.6)}>
        Continuous: the sine <Marker p={prog(t, T.stetig + 1.4, 0.6)}>reaches this height</Marker> somewhere.
      </Lead>

      <Tex tex={String.raw`e^{-1} \le e^{-x^2} \le 1 \quad \text{on } [0, 1]`} x={X} y={250} size={38} opacity={s4 * prog(t, T.liegt, 0.6) * f4} />
      <Tex tex={String.raw`\cL{0.37} \le \int_0^1 e^{-x^2}\,dx \le \cL{1}`} x={X} y={370} size={40} opacity={s4 * prog(t, T.also, 0.6) * f4} />
      <Lead x={X} y={490} size={34} width={600} p={s4 * prog(t, T.ausr, 0.6) * f4} color={TEXT.secondary}>
        No formula, but approximately 0.747.
      </Lead>
      <Takeaway x={X} y={340} width={620} size={34} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        The integral counts every strip <Marker p={prog(t, T.schluss + 1.8, 0.7)}>with its sign.</Marker> Divided by the width, it gives the mean value.
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Integral calculus · Chapter 2" title="Signed area" size={110} lead={<>What lies below the axis <Marker p={prog(t, T.mark, 0.7)}>counts as negative.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Sign" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.ganze} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.gefahren} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.setz} src="sfx/swell.wav" vol={0.06} />
      <Sfx at={T.stetig + 0.6} src="sfx/lock.wav" vol={0.08} />
      <Sfx at={T.ausr} src="sfx/accent_small.wav" vol={0.08} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
