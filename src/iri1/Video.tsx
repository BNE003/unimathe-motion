// RI-V1 „Strecken, spiegeln, verteilen“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C1, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIRI1: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.auf, T.was, 0.6, 0.5);
  const s2 = life(t, T.was, T.folgt, 0.6, 0.5);
  const s3 = life(t, T.folgt, T.m1, 0.6, 0.5);
  const s4 = life(t, T.m1, T.waere, 0.6, 0.5);
  const s5 = life(t, T.waere, T.nichts, 0.6, 0.5);
  const s6 = life(t, T.nichts, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1360, 520]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Plus and times</Kicker>
      <Kicker x={X} y={110} p={s2}>The distributive law</Kicker>
      <Kicker x={X} y={110} p={s3}>What follows from it</Kicker>
      <Kicker x={X} y={110} p={s4}>Times minus one</Kicker>
      <Kicker x={X} y={110} p={s5}>The cross-check</Kicker>
      <Kicker x={X} y={110} p={s6}>In every ring</Kicker>

      <Lead x={X} y={210} size={42} width={640} p={s1 * prog(t, T.auf, 0.6)}>
        Plus <Marker p={prog(t, T.plus3, 0.6)}>shifts.</Marker> Times <Marker p={prog(t, T.mal2, 0.6)} color={MATH.lavender.base}>stretches.</Marker>
      </Lead>
      <Lead x={X} y={370} size={32} width={620} p={s1 * prog(t, T.null, 0.6)} color={TEXT.secondary}>
        Zero stays where it is.
      </Lead>

      <Lead x={X} y={210} size={40} width={640} p={s2 * prog(t, T.was, 0.6)}>
        Add first, then stretch, or the other way round: the same.
      </Lead>
      <Tex tex={String.raw`2 \cdot (2 + 3) = 2 \cdot 2 + 2 \cdot 3`} x={X} y={420} size={40} opacity={s2 * prog(t, T.erst, 0.6)} />
      <Tex tex={String.raw`\cY{a(b + c) = ab + ac}`} x={X} y={520} size={46} opacity={s2 * prog(t, T.distr, 0.6)} />
      <Lead x={X} y={620} size={30} width={620} p={s2 * prog(t, T.homo, 0.6)} color={TEXT.secondary}>
        Times a is a homomorphism of (R, +).
      </Lead>

      <Lead x={X} y={210} size={40} width={640} p={s3 * prog(t, T.folgt, 0.6)}>
        What a homomorphism takes along is preserved.
      </Lead>
      <Tex tex={String.raw`a \cdot 0 + a \cdot 0 = a \cdot (0 + 0) = a \cdot 0`} x={X} y={410} size={34} opacity={s3 * prog(t, T.nach, 0.6)} />
      <Tex tex={String.raw`\cM{a \cdot 0 = 0}`} x={X} y={490} size={44} opacity={s3 * prog(t, T.laenge0 + 0.6, 0.6)} />
      <Tex tex={String.raw`ab + a(-b) = a \cdot 0 = 0`} x={X} y={590} size={34} opacity={s3 * prog(t, T.zweitens + 2.0, 0.6)} />
      <Tex tex={String.raw`\cY{a(-b) = -(ab)}`} x={X} y={670} size={44} opacity={s3 * prog(t, T.amb, 0.6)} />

      <Lead x={X} y={210} size={38} width={640} p={s4 * prog(t, T.muss, 0.6)}>
        Times −1 takes addition along and sends 1 to −1.
      </Lead>
      <Lead x={X} y={370} size={32} width={620} p={s4 * prog(t, T.spiegel, 0.6)} color={TEXT.secondary}>
        That can only be the <Marker p={prog(t, T.spiegel + 0.6, 0.6)} color={MATH.lavender.base}>reflection</Marker>.
      </Lead>
      <Tex tex={String.raw`\cY{(-1) \cdot (-1) = 1}`} x={X} y={500} size={46} opacity={s4 * prog(t, T.landet + 0.6, 0.6)} />
      <Lead x={X} y={580} size={30} width={620} p={s4 * prog(t, T.mmp, 0.6)} color={TEXT.secondary}>
        Reflecting twice changes nothing.
      </Lead>
      <Tex tex={String.raw`(-2) \cdot (-3) = 6`} x={X} y={680} size={42} opacity={s4 * prog(t, T.m3 + 2.6, 0.6)} />

      <Lead x={X} y={210} size={40} width={640} p={s5 * prog(t, T.waere, 0.6)}>
        Suppose minus times minus were minus.
      </Lead>
      <Tex tex={String.raw`(-1) \cdot (1 + (-1)) = (-1) \cdot 0 = \cM{0}`} x={X} y={410} size={34} opacity={s5 * prog(t, T.epm, 0.6)} />
      <Tex tex={String.raw`(-1) \cdot 1 + (-1)(-1) = -1 + (-1) = \cK{-2}`} x={X} y={500} size={34} opacity={s5 * prog(t, T.einzeln, 0.6)} />
      <Lead x={X} y={600} size={36} width={620} p={s5 * prog(t, T.kaputt, 0.6)} color={MATH.coral.base}>
        The distributive law would be violated.
      </Lead>

      <Lead x={X} y={210} size={40} width={640} p={s6 * prog(t, T.nichts, 0.6)}>
        The proofs use no special property of numbers.
      </Lead>
      <Takeaway x={X} y={420} width={640} size={38} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        The distributive law turns every multiplication into a map that <Marker p={prog(t, T.schluss + 2.6, 0.7)}>takes addition along.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Rings · Chapter 2" title="Stretching, reflecting, distributing" size={110} lead={<>Why <Marker p={prog(t, T.mark, 0.7)}>minus times minus</Marker> is plus.</>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Rules of calculation in a ring" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.jede} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.distr} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.laenge0 + 1.4} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.landet + 0.2} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.fielen + 1.8} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.kaputt} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
