// IR-V4 „Die gedehnte Achse“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIIR4: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.kette, T.nimm, 0.6, 0.5);
  const s2 = life(t, T.nimm, T.keine, 0.6, 0.5);
  const s3 = life(t, T.keine, T.grenz, 0.6, 0.5);
  const s4 = life(t, T.grenz, OUTRO, 0.6, 0.4);
  const f4 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 560]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Chain rule backwards</Kicker>
      <Kicker x={X} y={110} p={s2}>The stretched axis</Kicker>
      <Kicker x={X} y={110} p={s3}>What balances the stretching</Kicker>
      <Kicker x={X} y={110} p={s4}>The limits move along</Kicker>

      <Tex tex={String.raw`\big(\sin(x^2)\big)' = \cos(x^2) \cdot \cY{2x}`} x={X} y={240} size={40} opacity={s1 * prog(t, T.kette, 0.6)} />
      <Tex tex={String.raw`\int \cos(x^2) \cdot \cY{2x}\,dx = \sin(x^2) + C`} x={X} y={360} size={38} opacity={s1 * prog(t, T.rueck, 0.6)} />
      <Lead x={X} y={480} size={34} width={600} p={s1 * prog(t, T.wer, 0.6)}>
        Inner function and <Marker p={prog(t, T.wer + 1.6, 0.6)}>its derivative</Marker> side by side: substitute.
      </Lead>

      <Tex tex={String.raw`\int_0^1 2x\,e^{x^2}\,dx, \qquad u = x^2`} x={X} y={240} size={40} opacity={s2 * prog(t, T.nimm, 0.6)} />
      <Tex tex={String.raw`\cL{du} = \cY{2x}\,\cL{dx}`} x={X} y={350} size={44} opacity={s2 * prog(t, T.du, 0.6)} />
      <Lead x={X} y={460} size={34} width={600} p={s2 * prog(t, T.links, 0.6)}>
        On the left, 2x is in the height, on the right in the width.
      </Lead>
      <Tex tex={String.raw`= \int_0^1 e^u\,du = \cY{e - 1}`} x={X} y={590} size={42} opacity={s2 * prog(t, T.das, 0.6)} />

      <Lead x={X} y={240} size={36} width={600} p={s3 * prog(t, T.keine, 0.6)}>
        du = 2x dx is <Marker p={prog(t, T.keine + 1.4, 0.6)}>the stretching of the strips.</Marker>
      </Lead>
      <Tex tex={String.raw`\cK{\int e^{x^2}\,dx}\colon \text{ no } x \text{ to balance it}`} x={X} y={380} size={36} opacity={s3 * prog(t, T.fehlt, 0.6)} />
      <Tex tex={String.raw`\int x\,e^{x^2}\,dx = \tfrac12 \int e^u\,du = \tfrac12\,e^{x^2} + C`} x={X} y={500} size={36} opacity={s3 * prog(t, T.konst, 0.6)} />

      <Tex tex={String.raw`\int_0^2 2x\,(x^2 + 1)^3\,dx, \qquad u = x^2 + 1`} x={X} y={240} size={36} opacity={s4 * prog(t, T.beim, 0.6) * f4} />
      <Tex tex={String.raw`= \int_{\cY{1}}^{\cY{5}} u^3\,du = \Big[\tfrac{u^4}{4}\Big]_1^5 = \cM{156}`} x={X} y={370} size={40} opacity={s4 * prog(t, T.lauft, 0.6) * f4} />
      <Tex tex={String.raw`\cK{\Big[\tfrac{u^4}{4}\Big]_0^2 = 4} \quad \text{old limits: wrong}`} x={X} y={510} size={36} opacity={s4 * prog(t, T.wer2, 0.6) * f4} />
      <Takeaway x={X} y={340} width={620} size={34} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Substitution is the chain rule backwards. <Marker p={prog(t, T.schluss + 2.2, 0.7)}>The inner derivative measures the stretching.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Integral calculus · Chapter 4" title="The stretched axis" size={110} lead={<>Substitution as <Marker p={prog(t, T.mark, 0.7)}>rebuilding the strips.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Substitution" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.streifen + 1.0} src="sfx/whoosh.wav" vol={0.06} />
      <Sfx at={T.streifen + 2.6} src="sfx/whoosh.wav" vol={0.06} />
      <Sfx at={T.jeder} src="sfx/lock.wav" vol={0.08} />
      <Sfx at={T.lauft + 1.0} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.falsch} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
