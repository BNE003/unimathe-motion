// KZ-V1 „Bombellis Umweg“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIKZ1: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.kurve, T.formel, 0.6, 0.5);
  const s2 = life(t, T.formel, T.bomb, 0.6, 0.5);
  const s3 = life(t, T.bomb, T.verlangt, 0.6, 0.5);
  const s4 = life(t, T.verlangt, T.addiert, 0.6, 0.5);
  const s5 = life(t, T.addiert, T.soEnt, 0.6, 0.5);
  const s6 = life(t, T.soEnt, T.undDie, 0.6, 0.5);
  const s7 = life(t, T.undDie, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>An equation</Kicker>
      <Kicker x={X} y={110} p={s2}>Cardano’s formula</Kicker>
      <Kicker x={X} y={110} p={s3}>Bombelli’s courage</Kicker>
      <Kicker x={X} y={110} p={s4}>The check</Kicker>
      <Kicker x={X} y={110} p={s5}>Back to the reals</Kicker>
      <Kicker x={X} y={110} p={s6}>Complex numbers</Kicker>
      <Kicker x={X} y={110} p={s7}>Outlook</Kicker>

      <Tex tex={String.raw`x^3 = 15x + 4`} x={X} y={230} size={46} opacity={s1 * prog(t, T.kurve, 0.6)} />
      <Lead x={X} y={320} size={34} width={560} p={s1 * prog(t, T.kurve + 1.0, 0.6)}>
        Three intersections, so three real solutions.
      </Lead>
      <Lead x={X} y={460} size={32} width={560} p={s1 * prog(t, T.eine, 0.6)} color={TEXT.secondary}>
        One is easy to spot: <Marker p={prog(t, T.vier + 0.6, 0.6)}>x = 4.</Marker>
      </Lead>

      <Lead x={X} y={210} size={38} width={560} p={s2 * prog(t, T.formel, 0.6)}>
        A formula for x³ = px + q, from the 16th century.
      </Lead>
      <Lead x={X} y={370} size={34} width={560} p={s2 * prog(t, T.unsere, 0.6)}>
        For x³ = 15x + 4 it asks for <Marker p={prog(t, T.unsere + 1.2, 0.6)} color={MATH.coral.base}>√−121.</Marker>
      </Lead>
      <Lead x={X} y={510} size={32} width={560} p={s2 * prog(t, T.ausger, 0.6)} color={TEXT.secondary}>
        With three real solutions, of all things, it fails.
      </Lead>

      <Lead x={X} y={210} size={38} width={560} p={s3 * prog(t, T.bomb, 0.6)}>
        Rafael Bombelli, 1572: simply keep calculating.
      </Lead>
      <Tex tex={String.raw`\cL{i}^2 = -1`} x={X} y={360} size={52} opacity={s3 * prog(t, T.heute, 0.6)} />
      <Lead x={X} y={450} size={32} width={560} p={s3 * prog(t, T.sonst, 0.6)} color={TEXT.secondary}>
        The only new rule. Otherwise, calculate as usual.
      </Lead>

      <Lead x={X} y={210} size={38} width={560} p={s4 * prog(t, T.verlangt, 0.6)}>
        Wanted: a number whose cube is 2 + 11i.
      </Lead>
      <Tex tex={String.raw`(2 + i)^3 = \cY{2 + 11i}`} x={X} y={380} size={42} opacity={s4 * prog(t, T.passt, 0.6)} />
      <Tex tex={String.raw`(2 - i)^3 = \cM{2 - 11i}`} x={X} y={470} size={42} opacity={s4 * prog(t, T.genauso, 0.6)} />

      <Tex tex={String.raw`x = (2 + i) + (2 - i) = \cY{4}`} x={X} y={240} size={40} opacity={s5 * prog(t, T.heben, 0.6)} />
      <Lead x={X} y={340} size={34} width={560} p={s5 * prog(t, T.weg, 0.6)}>
        The path leads through the impossible and ends at an <Marker p={prog(t, T.weg + 2.2, 0.6)}>ordinary number.</Marker>
      </Lead>

      <Tex tex={String.raw`z = \cS{a} + \cL{b}\,i, \quad a, b \in \mathbb{R}`} x={X} y={240} size={40} opacity={s6 * prog(t, T.soEnt, 0.6)} />
      <Lead x={X} y={340} size={32} width={560} p={s6 * prog(t, T.vorsicht, 0.6)} color={TEXT.secondary}>
        The imaginary part is the real number b, without the i.
      </Lead>
      <Lead x={X} y={470} size={32} width={560} p={s6 * prog(t, T.multi, 0.6)} color={TEXT.secondary}>
        Expand and replace every i² by −1.
      </Lead>

      <Lead x={X} y={210} size={36} width={560} p={s7 * prog(t, T.undDie, 0.6) * (1 - prog(t, T.schluss - 0.4, 0.4))}>
        The two other solutions are hidden in the formula, too.
      </Lead>
      <Takeaway x={X} y={360} width={600} size={36} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        With i, you calculate as usual and replace i² by −1. The detour leads to <Marker p={prog(t, T.schluss + 3.2, 0.7)}>perfectly real solutions.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Complex numbers · Chapter 1" title="Bombelli’s detour" size={116} lead={<>Calculating with the <Marker p={prog(t, T.mark, 0.7)}>impossible.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Complex numbers" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.vier + 0.6} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.ausger + 0.6} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.heute} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.passt} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.heben + 1.0} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
