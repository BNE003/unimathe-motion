// FR-V3 „Die Lücke bei Wurzel zwei“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C3, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIFR3: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.gesucht, T.konv, 0.6, 0.5);
  const s2 = life(t, T.konv, T.vorsicht, 0.6, 0.5);
  const s3 = life(t, T.vorsicht, T.jetzt, 0.6, 0.5);
  const s4 = life(t, T.jetzt, T.reihen, 0.6, 0.5);
  const s5 = life(t, T.reihen, OUTRO, 0.6, 0.4);
  const f5 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Heron’s rectangle</Kicker>
      <Kicker x={X} y={110} p={s2}>Monotonic and bounded</Kicker>
      <Kicker x={X} y={110} p={s3}>The gap</Kicker>
      <Kicker x={X} y={110} p={s4}>The limit</Kicker>
      <Kicker x={X} y={110} p={s5}>The trap</Kicker>

      <Lead x={X} y={220} size={34} width={560} p={s1 * prog(t, T.heron, 0.6)}>
        A rectangle with area 2. As a square, it would have side √2.
      </Lead>
      <Tex tex={String.raw`\text{new length} = \frac{\cS{\text{length}} + \cL{\text{width}}}{2}`} x={X} y={370} size={36} opacity={s1 * prog(t, T.nimm, 0.6)} />
      <Tex tex={String.raw`2,\;\; \tfrac{3}{2},\;\; \tfrac{17}{12},\;\; \tfrac{577}{408},\;\; \dots`} x={X} y={480} size={42} opacity={s1 * prog(t, T.wieder, 0.6)} />
      <Lead x={X} y={570} size={32} width={560} p={s1 * prog(t, T.stellen, 0.6)} color={TEXT.secondary}>
        The correct places roughly double: 2, 5, 11.
      </Lead>

      <Lead x={X} y={220} size={34} width={560} p={s2 * prog(t, T.neue, 0.6)}>
        The length decreases and stays above the width. The width grows from 1.
      </Lead>
      <Lead x={X} y={420} size={36} width={560} p={s2 * prog(t, T.eine, 0.6)}>
        Decreasing and bounded below ⇒ <Marker p={prog(t, T.sieK, 0.6)}>convergent,</Marker> without knowing the limit.
      </Lead>

      <Lead x={X} y={220} size={34} width={560} p={s3 * prog(t, T.vorsicht, 0.6)}>
        All the terms are fractions. The intervals [width, length] are nested.
      </Lead>
      <Tex tex={String.raw`\sqrt{2} \notin \mathbb{Q}`} x={X} y={400} size={46} opacity={s3 * prog(t, T.amEnde + 1.6, 0.6)} />
      <Lead x={X} y={490} size={36} width={560} p={s3 * prog(t, T.voll, 0.6)}>
        <Marker p={prog(t, T.voll + 0.6, 0.6)}>Completeness:</Marker> ℝ has no holes. That’s why: monotonic + bounded ⇒ convergent.
      </Lead>

      <Tex tex={String.raw`a = \tfrac{1}{2}\left(a + \tfrac{2}{a}\right)`} x={X} y={240} size={42} opacity={s4 * prog(t, T.mittel, 0.6)} />
      <Tex tex={String.raw`\Rightarrow\; a^2 = 2 \;\Rightarrow\; a = \cY{\sqrt{2}}`} x={X} y={340} size={42} opacity={s4 * prog(t, T.daraus, 0.6)} />
      <Lead x={X} y={440} size={32} width={560} p={s4 * prog(t, T.imBild, 0.6)} color={TEXT.secondary}>
        In the picture: where the curve meets the diagonal.
      </Lead>

      <Tex tex={String.raw`a_{n+1} = a_n^2,\;\; a_1 = 2`} x={X} y={240} size={42} opacity={s5 * prog(t, T.nimmV, 0.6) * f5} />
      <Tex tex={String.raw`a = a^2 \;\Rightarrow\; a \in \{\cL{0}, \cL{1}\}\;?`} x={X} y={340} size={40} opacity={s5 * prog(t, T.dieselbe, 0.6) * f5} />
      <Tex tex={String.raw`\cK{2,\; 4,\; 16,\; 256,\; \dots}`} x={X} y={440} size={42} opacity={s5 * prog(t, T.aberF, 0.6) * f5} />
      <Lead x={X} y={530} size={32} width={560} p={s5 * prog(t, T.fix, 0.6) * f5}>
        The fixed-point equation only names <Marker p={prog(t, T.fix + 1.0, 0.6)}>candidates.</Marker>
      </Lead>
      <Takeaway x={X} y={360} width={600} size={36} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        First show convergence, then calculate the limit. Monotonic and bounded is enough <Marker p={prog(t, T.schluss + 3.6, 0.7)}>because ℝ has no holes.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C3} step={60} kicker="Sequences and series · Chapter 4" title="The gap at root two" size={104} lead={<>Arriving without knowing <Marker p={prog(t, T.mark, 0.7)}>where.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C3} step={60} title="Monotonicity and completeness" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.nimm + 0.6} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.sieK} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.amEnde + 1.6} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={T.reell + 0.4} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.aberF + 0.4} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
