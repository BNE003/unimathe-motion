// IR-V5 „Das Rechteck rückwärts“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C1, CARD_A, CARD_B, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIIR5: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.prod, T.zeichne, 0.6, 0.5);
  const s2 = life(t, T.zeichne, T.das, 0.6, 0.5);
  const s3 = life(t, T.das, T.kunst, 0.6, 0.5);
  const s4 = life(t, T.kunst, T.manch, 0.6, 0.5);
  const s5 = life(t, T.manch, OUTRO, 0.6, 0.4);
  const f5 = 1 - prog(t, T.schluss - 0.4, 0.4);
  const cx = CARD_A[0] + 40;
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 560]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>No product rule</Kicker>
      <Kicker x={X} y={110} p={s2}>The rectangle</Kicker>
      <Kicker x={X} y={110} p={s3}>Integration by parts</Kicker>
      <Kicker x={X} y={110} p={s4}>The choice</Kicker>
      <Kicker x={X} y={110} p={s5}>A circle?</Kicker>

      <Tex tex={String.raw`\int_0^1 x \cdot x\,dx = \cM{\tfrac13}`} x={X} y={240} size={42} opacity={s1 * prog(t, T.xx, 0.6)} />
      <Tex tex={String.raw`\int_0^1 x\,dx \cdot \int_0^1 x\,dx = \cK{\tfrac14}`} x={X} y={360} size={40} opacity={s1 * prog(t, T.viertel, 0.6)} />
      <Lead x={X} y={480} size={34} width={600} p={s1 * prog(t, T.wie, 0.6)}>
        You need a rule of its own, from the same picture: <Marker p={prog(t, T.wie + 3.4, 0.6)}>the rectangle.</Marker>
      </Lead>

      <Lead x={X} y={240} size={34} width={600} p={s2 * prog(t, T.rechteck, 0.6)} color={TEXT.secondary}>
        The rectangle e × 1, divided by the curve ln x.
      </Lead>
      <Tex tex={String.raw`\cL{\int_0^1 e^y\,dy = e - 1}`} x={X} y={370} size={40} opacity={s2 * prog(t, T.yachse + 2.0, 0.6)} />
      <Tex tex={String.raw`\cM{\int_1^e \ln x\,dx} = e - (e - 1) = \cY{1}`} x={X} y={490} size={40} opacity={s2 * prog(t, T.bleibt, 0.6)} />

      <Tex tex={String.raw`\cM{\int u\,v'\,dx} = \big[\,u\,v\,\big] - \cL{\int u'\,v\,dx}`} x={X} y={250} size={40} opacity={s3 * prog(t, T.das, 0.6)} />
      <Lead x={X} y={370} size={36} width={600} p={s3 * prog(t, T.rminus, 0.6)}>
        <Marker p={prog(t, T.rminus + 0.6, 0.6)}>Rectangle minus the other area.</Marker>
      </Lead>
      <Tex tex={String.raw`\int \ln x\,dx = x \ln x - x + C`} x={X} y={480} size={40} opacity={s3 * prog(t, T.mitu, 0.6)} />

      <Lead x={X} y={240} size={36} width={600} p={s4 * prog(t, T.kunst, 0.6)}>
        For ∫ x eˣ dx: what do you differentiate?
      </Lead>
      <Lead x={X} y={400} size={34} width={600} p={s4 * prog(t, T.regel, 0.6)}>
        u becomes <Marker p={prog(t, T.regel + 1.0, 0.6)}>simpler</Marker> when differentiated, v′ can be integrated.
      </Lead>
      <Tex tex={String.raw`u = x:\quad \int x e^x\,dx = x e^x - \int \cM{1} \cdot e^x\,dx = \cY{(x - 1)\,e^x + C}`} x={cx} y={CARD_A[1] + 80} size={32} opacity={s4 * prog(t, T.beim + 0.6, 0.6)} />
      <Lead x={cx} y={CARD_A[1] + 165} size={30} width={800} p={s4 * prog(t, T.eins, 0.6)} color={TEXT.secondary}>
        x becomes 1 and disappears.
      </Lead>
      <Tex tex={String.raw`u = e^x:\quad \int x e^x\,dx = \tfrac{x^2}{2}\,e^x - \int \cK{\tfrac{x^2}{2}\,e^x}\,dx`} x={cx} y={CARD_B[1] + 80} size={32} opacity={s4 * prog(t, T.anders, 0.6)} />
      <Lead x={cx} y={CARD_B[1] + 165} size={30} width={800} p={s4 * prog(t, T.anders + 2.4, 0.6)} color={TEXT.secondary}>
        The new integral is harder than the old one.
      </Lead>

      <Lead x={X} y={240} size={36} width={600} p={s5 * prog(t, T.manch, 0.6) * f5}>
        If the integral comes back, <Marker p={prog(t, T.kreis + 0.8, 0.6)}>that is an equation.</Marker>
      </Lead>
      <Tex tex={String.raw`I = \int e^x \sin x\,dx`} x={cx} y={300} size={40} opacity={s5 * prog(t, T.manch + 0.6, 0.6) * f5} />
      <Tex tex={String.raw`I = e^x \sin x - e^x \cos x - \cY{I}`} x={cx} y={420} size={40} opacity={s5 * prog(t, T.manch + 2.4, 0.6) * f5} />
      <Tex tex={String.raw`2I = e^x(\sin x - \cos x)`} x={cx} y={540} size={40} opacity={s5 * prog(t, T.kreis + 1.6, 0.6) * f5} />
      <Takeaway x={X} y={340} width={620} size={34} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Integration by parts is the product rule backwards: <Marker p={prog(t, T.schluss + 2.4, 0.7)}>Rectangle minus the other area.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Integral calculus · Chapter 5" title="The rectangle backwards" size={110} lead={<>Integration by parts <Marker p={prog(t, T.mark, 0.7)}>in one picture.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="By parts" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.viertel + 1.8} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={T.yachse} src="sfx/whoosh.wav" vol={0.06} />
      <Sfx at={T.bleibt + 2.0} src="sfx/lock.wav" vol={0.08} />
      <Sfx at={T.eins + 1.6} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.anders + 3.2} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={T.kreis + 1.6} src="sfx/accent_small.wav" vol={0.08} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
