// IR-V6 „Unendlich lang, endlich groß“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIIR6: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.flaeche, T.einsx, 0.6, 0.5);
  const s2 = life(t, T.einsx, T.reihen, 0.6, 0.5);
  const s3 = life(t, T.reihen, T.null, 0.6, 0.5);
  const s4 = life(t, T.null, T.falle, 0.6, 0.5);
  const s5 = life(t, T.falle, OUTRO, 0.6, 0.4);
  const f5 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 560]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Infinitely long</Kicker>
      <Kicker x={X} y={110} p={s2}>Almost the same, quite different</Kicker>
      <Kicker x={X} y={110} p={s3}>Staircases</Kicker>
      <Kicker x={X} y={110} p={s4}>At zero</Kicker>
      <Kicker x={X} y={110} p={s5}>A trap</Kicker>

      <Tex tex={String.raw`\int_1^b \frac{dx}{x^2} = 1 - \frac{1}{b}`} x={X} y={240} size={42} opacity={s1 * prog(t, T.integ, 0.6)} />
      <Lead x={X} y={370} size={34} width={600} p={s1 * prog(t, T.zehn, 0.6)} color={TEXT.secondary}>
        b = 10: 0.9. b = 100: 0.99.
      </Lead>
      <Tex tex={String.raw`\int_1^\infty \frac{dx}{x^2} = \lim_{b \to \infty} \Big(1 - \frac{1}{b}\Big) = \cY{1}`} x={X} y={470} size={38} opacity={s1 * prog(t, T.grenz, 0.6)} />
      <Lead x={X} y={610} size={34} width={600} p={s1 * prog(t, T.unend, 0.6)}>
        Infinitely long, but <Marker p={prog(t, T.unend + 1.0, 0.6)}>area 1.</Marker>
      </Lead>

      <Tex tex={String.raw`\int_1^b \frac{dx}{x} = \ln b`} x={X} y={240} size={42} opacity={s2 * prog(t, T.log, 0.6)} />
      <Lead x={X} y={370} size={34} width={600} p={s2 * prog(t, T.h2, 0.6)} color={TEXT.secondary}>
        b = 100: 4.6. b = 1,000,000: 13.8.
      </Lead>
      <Tex tex={String.raw`\int_1^\infty \frac{dx}{x} = \cK{\infty}`} x={X} y={470} size={42} opacity={s2 * prog(t, T.klein - 1.6, 0.6)} />
      <Lead x={X} y={610} size={34} width={600} p={s2 * prog(t, T.klein, 0.6)}>
        A small difference <Marker p={prog(t, T.klein + 1.2, 0.6)}>in how fast they fall</Marker> decides.
      </Lead>

      <Lead x={X} y={240} size={34} width={600} p={s3 * prog(t, T.rechteck, 0.6)}>
        The harmonic series lies above ∫ 1/x and diverges along with it.
      </Lead>
      <Lead x={X} y={400} size={34} width={600} p={s3 * prog(t, T.treppe2, 0.6)}>
        Σ 1/k² from k = 2 on lies below ∫ 1/x² and stays below 1.
      </Lead>
      <Lead x={X} y={560} size={36} width={600} p={s3 * prog(t, T.gemein, 0.6)}>
        Integral and series <Marker p={prog(t, T.gemein + 1.4, 0.6)}>converge together</Marker> or not at all.
      </Lead>

      <Tex tex={String.raw`\int_0^1 \frac{dx}{\sqrt{x}} = \lim_{a \to 0} \big(2 - 2\sqrt{a}\big) = \cY{2}`} x={X} y={250} size={38} opacity={s4 * prog(t, T.trotz, 0.6)} />
      <Tex tex={String.raw`\int_0^1 \frac{dx}{x^2} = \cK{\infty}`} x={X} y={380} size={40} opacity={s4 * prog(t, T.bei2, 0.6)} />
      <Tex tex={String.raw`\int_1^\infty \frac{dx}{x^s}\colon s > 1, \qquad \int_0^1 \frac{dx}{x^s}\colon s < 1`} x={X} y={510} size={34} opacity={s4 * prog(t, T.bei2 + 1.6, 0.6)} />

      <Tex tex={String.raw`\Big[-\frac{1}{x}\Big]_{-1}^{1} = -1 - 1 = \cK{-2}\;?`} x={X} y={250} size={40} opacity={s5 * prog(t, T.falle + 1.6, 0.6) * f5} />
      <Lead x={X} y={380} size={34} width={600} p={s5 * prog(t, T.neg, 0.6) * f5}>
        A negative area for a positive function!
      </Lead>
      <Lead x={X} y={500} size={34} width={600} p={s5 * prog(t, T.pol, 0.6) * f5}>
        Pole at 0: the fundamental theorem doesn’t hold there. <Marker p={prog(t, T.beide + 0.8, 0.6)}>The integral diverges.</Marker>
      </Lead>
      <Takeaway x={X} y={340} width={620} size={34} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        An improper integral is a limit. <Marker p={prog(t, T.schluss + 2.4, 0.7)}>First integrate up to b, then let b run.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Integral calculus · Chapter 6" title="Infinitely long, finitely large" size={100} lead={<>Improper integrals <Marker p={prog(t, T.mark, 0.7)}>as limits.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Improper" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.hundert - 0.5} src="sfx/whoosh.wav" vol={0.06} />
      <Sfx at={T.grenz} src="sfx/lock.wav" vol={0.08} />
      <Sfx at={T.mio} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.trotz} src="sfx/accent_small.wav" vol={0.08} />
      <Sfx at={T.pol + 0.6} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
