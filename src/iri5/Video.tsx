// RI-V5 „Rechnen im Kleinen“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C5, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIRI5: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.stimmt, T.aber, 0.6, 0.5);
  const s2 = life(t, T.aber, T.haette, 0.6, 0.5);
  const s3 = life(t, T.haette, T.hier, 0.6, 0.5);
  const s4 = life(t, T.hier, T.daher, 0.6, 0.5);
  const s5 = life(t, T.daher, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 520]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Casting out nines</Kicker>
      <Kicker x={X} y={110} p={s2}>Why the digit sum</Kicker>
      <Kicker x={X} y={110} p={s3}>What the test can do</Kicker>
      <Kicker x={X} y={110} p={s4}>Casting out elevens</Kicker>
      <Kicker x={X} y={110} p={s5}>Divisibility rules</Kicker>

      <Lead x={X} y={210} size={40} width={560} p={s1 * prog(t, T.stimmt, 0.6)}>
        Is the calculation right? Check it <Marker p={prog(t, T.schneller, 0.6)}>on a small scale</Marker>.
      </Lead>
      <Tex tex={String.raw`\varphi(a + b) = \varphi(a) + \varphi(b)`} x={X} y={390} size={34} opacity={s1 * prog(t, T.rest9 + 0.6, 0.6)} />
      <Tex tex={String.raw`\varphi(ab) = \varphi(a)\,\varphi(b)`} x={X} y={450} size={34} opacity={s1 * prog(t, T.rest9 + 1.6, 0.6)} />
      <Tex tex={String.raw`\varphi(1) = 1`} x={X} y={510} size={34} opacity={s1 * prog(t, T.rest9 + 3.2, 0.6)} />
      <Lead x={X} y={590} size={30} width={540} p={s1 * prog(t, T.so, 0.6)} color={TEXT.secondary}>
        The remainder mod 9 is a ring homomorphism.
      </Lead>

      <Lead x={X} y={210} size={40} width={560} p={s2 * prog(t, T.ausd, 0.6)}>
        Modulo 9, every 10 becomes <Marker p={prog(t, T.auf9 + 0.6, 0.6)} color={MATH.mint.base}>1.</Marker>
      </Lead>
      <Lead x={X} y={360} size={32} width={540} p={s2 * prog(t, T.derR, 0.6)} color={TEXT.secondary}>
        What is left is the digit sum.
      </Lead>

      <Lead x={X} y={210} size={40} width={560} p={s3 * prog(t, T.haette, 0.6)}>
        Failed means: definitely wrong.
      </Lead>
      <Lead x={X} y={360} size={32} width={540} p={s3 * prog(t, T.vorsicht, 0.6)} color={MATH.coral.base}>
        Passed does not mean: right.
      </Lead>

      <Lead x={X} y={210} size={40} width={560} p={s4 * prog(t, T.hier, 0.6)}>
        Modulo 11, every 10 becomes <Marker p={prog(t, T.dort + 0.6, 0.6)} color={MATH.sky.base}>−1.</Marker>
      </Lead>
      <Lead x={X} y={360} size={32} width={540} p={s4 * prog(t, T.aus, 0.6)} color={TEXT.secondary}>
        Alternating digit sum, from the right with alternating plus and minus.
      </Lead>

      <Lead x={X} y={210} size={40} width={560} p={s5 * prog(t, T.daher, 0.6)}>
        Every divisibility rule is a ring homomorphism.
      </Lead>
      <Takeaway x={X} y={420} width={600} size={38} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        A ring homomorphism calculates along on a small scale. What is wrong on the small scale <Marker p={prog(t, T.schluss + 2.6, 0.7)}>is also wrong on the large one.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C5} step={60} kicker="Rings · Chapter 6" title="Calculating on a small scale" size={116} lead={<>Casting out nines and <Marker p={prog(t, T.mark, 0.7)}>divisibility rules.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C5} step={60} title="Ring homomorphisms" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.beide + 0.4} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.jede + 0.3} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.sieben} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.dreher + 0.8} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.faellt + 0.8} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
