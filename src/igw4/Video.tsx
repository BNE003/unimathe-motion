// GW-V4 „Null durch null ist ein Auftrag“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIGW4: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.setzt, T.w1, 0.6, 0.5);
  const s2 = life(t, T.w1, T.w2, 0.6, 0.5);
  const s3 = life(t, T.w2, T.w3, 0.6, 0.5);
  const s4 = life(t, T.w3, OUTRO, 0.6, 0.4);
  const f4 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Three fractions, 0/0 three times</Kicker>
      <Kicker x={X} y={110} p={s2}>Tool 1: cancelling</Kicker>
      <Kicker x={X} y={110} p={s3}>Tool 2: expanding</Kicker>
      <Kicker x={X} y={110} p={s4}>Tool 3: squeezing</Kicker>

      <Tex tex={String.raw`\frac{x^2 - 4}{x - 2}\;\Big|_{x = 2} = \cK{\frac{0}{0}}`} x={X} y={250} size={44} opacity={s1 * prog(t, T.setzt + 0.4, 0.6)} />
      <Lead x={X} y={380} size={32} width={600} p={s1 * prog(t, T.viele, 0.6)} color={TEXT.secondary}>
        “So there’s no limit.” “0/0 is 1.” Both are wrong.
      </Lead>
      <Lead x={X} y={500} size={36} width={600} p={s1 * prog(t, T.kommt, 0.6)}>
        It depends on who <Marker p={prog(t, T.kommt + 1.6, 0.6)}>vanishes faster.</Marker>
      </Lead>

      <Tex tex={String.raw`\frac{x^2 - 4}{x - 2} = \frac{\cL{(x - 2)}(x + 2)}{\cL{x - 2}}`} x={X} y={250} size={42} opacity={s2 * prog(t, T.faktor, 0.6)} />
      <Tex tex={String.raw`= x + 2 \;\to\; \cY{4}`} x={X} y={360} size={42} opacity={s2 * prog(t, T.nach, 0.6)} />
      <Lead x={X} y={470} size={34} width={600} p={s2 * prog(t, T.erlaubt, 0.6)}>
        Cancelling is allowed because the limit <Marker p={prog(t, T.erlaubt + 1.8, 0.6)}>doesn’t look at the point at all.</Marker>
      </Lead>

      <Tex tex={String.raw`\frac{\sqrt{1 + x} - 1}{x} \cdot \frac{\cM{\sqrt{1 + x} + 1}}{\cM{\sqrt{1 + x} + 1}}`} x={X} y={250} size={36} opacity={s3 * prog(t, T.erw, 0.6)} />
      <Tex tex={String.raw`= \frac{x}{x\,(\sqrt{1 + x} + 1)}`} x={X} y={360} size={38} opacity={s3 * prog(t, T.binom, 0.6)} />
      <Tex tex={String.raw`= \frac{1}{\sqrt{1 + x} + 1} \;\to\; \cY{\tfrac12}`} x={X} y={470} size={38} opacity={s3 * prog(t, T.bleibt, 0.6)} />
      <Lead x={X} y={580} size={34} width={600} p={s3 * prog(t, T.halb, 0.6)}>
        The numerator vanishes <Marker p={prog(t, T.halb + 1.2, 0.6)}>half as fast as x.</Marker>
      </Lead>

      <Tex tex={String.raw`x \sin\frac{1}{x}`} x={X} y={240} size={46} opacity={s4 * prog(t, T.w3 + 0.4, 0.6) * f4} />
      <Lead x={X} y={340} size={32} width={600} p={s4 * prog(t, T.sinus, 0.6) * f4} color={TEXT.secondary}>
        sin(1/x) has no limit at 0, but stays between −1 and 1.
      </Lead>
      <Tex tex={String.raw`\cL{-|x|} \le x \sin\frac{1}{x} \le \cL{|x|}`} x={X} y={460} size={40} opacity={s4 * prog(t, T.malx, 0.6) * f4} />
      <Tex tex={String.raw`\Longrightarrow\;\; \lim_{x \to 0} x \sin\frac{1}{x} = \cY{0}`} x={X} y={570} size={38} opacity={s4 * prog(t, T.null, 0.6) * f4} />
      <Lead x={X} y={680} size={32} width={600} p={s4 * prog(t, T.produkt, 0.6) * f4} color={TEXT.secondary}>
        You must not use the product rule here: one factor has no limit.
      </Lead>
      <Takeaway x={X} y={340} width={620} size={34} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        0/0 means: find out who vanishes faster. <Marker p={prog(t, T.schluss + 3.4, 0.7)}>Cancel, expand, squeeze,</Marker> then plug in.
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Limits · Chapter 4" title="Zero divided by zero" size={116} lead={<>Not a result <Marker p={prog(t, T.mark, 0.7)}>but a task.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Techniques" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.erste + 0.2} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.erste + 1.5} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.erste + 2.8} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.erlaubt + 1.0} src="sfx/whoosh.wav" vol={0.06} />
      <Sfx at={T.null + 0.4} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
