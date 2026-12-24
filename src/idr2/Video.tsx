// DR-V2 „Rechteck und Zahnräder“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIDR2: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.warum, T.stell, 0.6, 0.5);
  const s2 = life(t, T.stell, T.ketten, 0.6, 0.5);
  const s3 = life(t, T.ketten, T.sinus, 0.6, 0.5);
  const s4 = life(t, T.sinus, OUTRO, 0.6, 0.4);
  const f4 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>A test</Kicker>
      <Kicker x={X} y={110} p={s2}>The rectangle</Kicker>
      <Kicker x={X} y={110} p={s3}>Compositions</Kicker>
      <Kicker x={X} y={110} p={s4}>Two examples</Kicker>

      <Lead x={X} y={240} size={36} width={600} p={s1 * prog(t, T.warum + 0.3, 0.6)}>
        Is the derivative of a product the product of the derivatives?
      </Lead>
      <Lead x={X} y={420} size={38} width={600} p={s1 * prog(t, T.falsch, 0.6)}>
        <Marker p={prog(t, T.falsch + 0.6, 0.6)}>No.</Marker> It already goes wrong for x · x.
      </Lead>

      <Tex tex={String.raw`\Delta(uv) = \cM{v\,\Delta u} + \cL{u\,\Delta v} + \cK{\Delta u\,\Delta v}`} x={X} y={250} size={38} opacity={s2 * prog(t, T.ecke, 0.6)} />
      <Tex tex={String.raw`(uv)' = \cM{u'v} + \cL{uv'}`} x={X} y={370} size={44} opacity={s2 * prog(t, T.ustrich, 0.6)} />
      <Lead x={X} y={480} size={34} width={600} p={s2 * prog(t, T.eck, 0.6)} color={TEXT.secondary}>
        The corner piece is small times small and vanishes.
      </Lead>
      <Lead x={X} y={590} size={36} width={600} p={s2 * prog(t, T.genau, 0.6)}>
        u′v′ is <Marker p={prog(t, T.genau + 1.6, 0.6)}>exactly the corner piece.</Marker>
      </Lead>

      <Lead x={X} y={240} size={34} width={600} p={s3 * prog(t, T.ketten + 0.4, 0.6)}>
        Under the magnifying glass, g stretches by g′(x), then f by f′(g(x)).
      </Lead>
      <Lead x={X} y={390} size={36} width={600} p={s3 * prog(t, T.zwei, 0.6)}>
        Stretches <Marker p={prog(t, T.zwei + 1.2, 0.6)}>multiply.</Marker>
      </Lead>
      <Tex tex={String.raw`\big(f(g(x))\big)' = f'(g(x)) \cdot \cM{g'(x)}`} x={X} y={520} size={38} opacity={s3 * prog(t, T.regel, 0.6)} />

      <Tex tex={String.raw`(\sin 2x)' = \cY{2}\cos 2x`} x={X} y={250} size={42} opacity={s4 * prog(t, T.abl, 0.6) * f4} />
      <Tex tex={String.raw`\big(e^{x^2}\big)' = e^{x^2} \cdot \cY{2x}`} x={X} y={370} size={42} opacity={s4 * prog(t, T.aeussere, 0.6) * f4} />
      <Tex tex={String.raw`x = 1\colon\;\; 2e \approx 5.4, \text{ not } e`} x={X} y={480} size={38} opacity={s4 * prog(t, T.beiX, 0.6) * f4} />
      <Takeaway x={X} y={340} width={620} size={34} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        For a product, both strips count. For a composition <Marker p={prog(t, T.schluss + 2.6, 0.7)}>the stretches multiply.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Differential calculus · Chapter 3" title="Rectangle and gears" size={110} lead={<>Why products and compositions <Marker p={prog(t, T.mark, 0.7)}>need rules of their own.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Differentiation rules" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.falsch} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={T.eck + 0.6} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.zwei + 0.2} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
