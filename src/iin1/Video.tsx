// IN-V1 „Die Kette“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import './math';
import {C1, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIIN1: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.eins, T.kette, 0.6, 0.5);
  const s2 = life(t, T.kette, T.versprechen, 0.6, 0.5);
  const s3 = life(t, T.versprechen, T.ebenso, 0.6, 0.5);
  const s4 = life(t, T.ebenso, T.warum, 0.6, 0.5);
  const s5 = life(t, T.warum, T.schluss, 0.6, 0.5);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1400, 580]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Examples</Kicker>
      <Kicker x={X} y={110} p={s2}>The chain</Kicker>
      <Kicker x={X} y={110} p={s3}>Without a start</Kicker>
      <Kicker x={X} y={110} p={s4}>Without one arrow</Kicker>
      <Kicker x={X} y={110} p={s5}>Why all of them fall</Kicker>

      <Lead x={X} y={210} size={40} width={760} p={s1 * prog(t, T.eins, 0.6)}>
        The first odd numbers add up to <Marker p={prog(t, T.summe + 1.0, 0.6)}>square numbers.</Marker>
      </Lead>
      <Tex tex={String.raw`1 + 3 + \dots + (2n - 1) = n^2`} x={X} y={420} size={46} opacity={s1 * prog(t, T.summe, 0.6)} />
      <Lead x={X} y={500} size={36} width={760} p={s1 * prog(t, T.doch, 0.6)} color={TEXT.secondary}>
        Five examples are not a proof.
      </Lead>

      <Lead x={X} y={210} size={40} width={760} p={s2 * prog(t, T.kette, 0.6)}>
        Every statement is a card, every step an arrow.
      </Lead>
      <Lead x={X} y={370} size={30} width={760} p={s2 * prog(t, T.anfang, 0.5)} color={TEXT.secondary}>
        Start
      </Lead>
      <Tex tex={String.raw`\cM{A(1)} \text{ is true}`} x={X} y={440} size={46} opacity={s2 * prog(t, T.anfang, 0.6)} />
      <Lead x={X} y={530} size={30} width={760} p={s2 * prog(t, T.schritt, 0.5)} color={TEXT.secondary}>
        Step
      </Lead>
      <Tex tex={String.raw`A(n) \Rightarrow A(n+1) \text{ for every } n`} x={X} y={600} size={46} opacity={s2 * prog(t, T.schritt, 0.6)} />
      <Lead x={X} y={700} size={38} width={760} p={s2 * prog(t, T.dann + 1.0, 0.6)}>
        Then <Marker p={prog(t, T.dann + 2.0, 0.6)}>every card is true.</Marker>
      </Lead>

      <Lead x={X} y={210} size={40} width={760} p={s3 * prog(t, T.versprechen, 0.6)}>
        An arrow is a promise: <Marker p={prog(t, T.fallsja + 0.6, 0.6)}>if this one, then the next.</Marker>
      </Lead>
      <Tex tex={String.raw`A(n)\colon\ n = n + 1`} x={X} y={440} size={46} opacity={s3 * prog(t, T.nimm, 0.6)} />
      <Tex tex={String.raw`n = n + 1 \;\Rightarrow\; n + 1 = n + 2`} x={X} y={540} size={42} opacity={s3 * prog(t, T.jeder + 0.8, 0.6)} />
      <Lead x={X} y={620} size={36} width={760} p={s3 * prog(t, T.ff, 0.6)} color={TEXT.secondary}>
        Every arrow holds, but no card is true.
      </Lead>

      <Lead x={X} y={210} size={40} width={760} p={s4 * prog(t, T.ebenso, 0.6)}>
        You also need <Marker p={prog(t, T.ebenso + 1.0, 0.6)}>every arrow.</Marker>
      </Lead>
      <Tex tex={String.raw`n^2 + n + 41 \text{ is prime}`} x={X} y={430} size={46} opacity={s4 * prog(t, T.bei39 - 0.6, 0.6)} />
      <Lead x={X} y={500} size={36} width={760} p={s4 * prog(t, T.bei39, 0.6)} color={TEXT.secondary}>
        True for n = 0 to 39.
      </Lead>
      <Tex tex={String.raw`\cK{A(39) \Rightarrow A(40) \text{ is false}}`} x={X} y={640} size={44} opacity={s4 * prog(t, T.gebrochen + 1.0, 0.6)} />

      <Lead x={X} y={210} size={40} width={760} p={s5 * prog(t, T.warum, 0.6)}>
        Suppose one card were false.
      </Lead>
      <Tex tex={String.raw`\cY{A(m)}\colon \text{ the smallest false one}`} x={X} y={420} size={44} opacity={s5 * prog(t, T.kleinste + 0.6, 0.6)} />
      <Lead x={X} y={480} size={34} width={760} p={s5 * prog(t, T.erste, 0.6)} color={TEXT.secondary}>
        m ≠ 1, because A(1) is true.
      </Lead>
      <Lead x={X} y={560} size={34} width={760} p={s5 * prog(t, T.vorg, 0.6)} color={TEXT.secondary}>
        A(m − 1) is true, because m was the smallest.
      </Lead>
      <Lead x={X} y={640} size={36} width={760} p={s5 * prog(t, T.pfeilvom + 0.8, 0.6)}>
        Then one arrow would be broken: <Marker p={prog(t, T.wid, 0.6)}>contradiction.</Marker>
      </Lead>

      <Takeaway x={X} y={300} width={760} size={42} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        A start and every arrow: <Marker p={prog(t, T.schluss + 1.6, 0.7)}>then all.</Marker>
      </Takeaway>
      <Tex tex={String.raw`A(1) \,\land\, \forall n\,\big(A(n) \Rightarrow A(n+1)\big) \;\Rightarrow\; \forall n\colon A(n)`} x={X} y={560} size={34} opacity={prog(t, T.schluss + 1.0, 0.7) * (1 - prog(t, OUTRO, 0.4))} />

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Mathematical Induction · Chapter 1" title="The chain" size={120} lead={<>Why a start and a step <Marker p={prog(t, T.mark, 0.7)}>cover all cases.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="The idea of induction" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.summe + 0.3} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.anfang + 0.5} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.dann + 0.6} src="sfx/rise.wav" vol={0.07} />
      <Sfx at={T.keine + 0.3} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.gebrochen + 1.0} src="sfx/accent_small.wav" vol={0.12} />
      <Sfx at={T.pfeilvom + 1.0} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.keinef + 0.3} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
