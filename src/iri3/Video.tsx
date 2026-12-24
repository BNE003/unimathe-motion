// RI-V3 „Wer sich umkehren lässt“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIRI3: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.m5, T.uhr, 0.6, 0.5);
  const s2 = life(t, T.uhr, T.welche, 0.6, 0.5);
  const s3 = life(t, T.welche, T.inv, 0.6, 0.5);
  const s4 = life(t, T.inv, T.gruppe, 0.6, 0.5);
  const s5 = life(t, T.gruppe, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1300, 520]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Taking back</Kicker>
      <Kicker x={X} y={110} p={s2}>Zero, unit or zero divisor</Kicker>
      <Kicker x={X} y={110} p={s3}>The units of ℤ/12</Kicker>
      <Kicker x={X} y={110} p={s4}>The inverse</Kicker>
      <Kicker x={X} y={110} p={s5}>The group of units</Kicker>

      <Lead x={X} y={210} size={40} width={600} p={s1 * prog(t, T.m5, 0.6)}>
        Times 5 can be taken back, times 2 cannot.
      </Lead>
      <Lead x={X} y={370} size={32} width={560} p={s1 * prog(t, T.einheit, 0.6)} color={TEXT.secondary}>
        Unit: times a can be undone.
      </Lead>
      <Tex tex={String.raw`a \in R^\times \iff \text{there is } b \text{ with } \cY{ab = 1}`} x={X} y={500} size={34} opacity={s1 * prog(t, T.genuegt, 0.6)} />

      <Lead x={X} y={210} size={40} width={600} p={s2 * prog(t, T.uhr, 0.6)}>
        Six arrows, six places.
      </Lead>
      <Lead x={X} y={330} size={32} width={560} p={s2 * prog(t, T.faellt, 0.6)} color={TEXT.secondary}>
        If nothing falls together, every place is hit, including 1.
      </Lead>
      <Lead x={X} y={480} size={32} width={560} p={s2 * prog(t, T.gerade, 0.6)} color={TEXT.secondary}>
        This only works for finitely many places.
      </Lead>

      <Lead x={X} y={210} size={40} width={600} p={s3 * prog(t, T.trifft, 0.6)}>
        Times a hits the <Marker p={prog(t, T.vielf + 0.6, 0.6)}>multiples of the gcd.</Marker>
      </Lead>
      <Tex tex={String.raw`a \in (\mathbb{Z}/n)^\times \iff \gcd(a, n) = 1`} x={X} y={400} size={38} opacity={s3 * prog(t, T.einh, 0.6)} />
      <Lead x={X} y={500} size={30} width={560} p={s3 * prog(t, T.was, 0.6)} color={TEXT.secondary}>
        In “Groups” they generated the clock, here they can be reversed.
      </Lead>

      <Lead x={X} y={210} size={40} width={600} p={s4 * prog(t, T.inv, 0.6)}>
        The inverse lies on the star.
      </Lead>
      <Tex tex={String.raw`7 \cdot \cY{7} = 49 \equiv 1, \quad 7^{-1} = 7`} x={X} y={390} size={40} opacity={s4 * prog(t, T.sxs, 0.6)} />

      <Lead x={X} y={210} size={40} width={600} p={s5 * prog(t, T.gruppe, 0.6)}>
        The units form a group.
      </Lead>
      <Lead x={X} y={330} size={30} width={560} p={s5 * prog(t, T.teilen, 0.6)} color={TEXT.secondary}>
        In ℤ/7, all except 0 are units. There you can divide.
      </Lead>
      <Takeaway x={X} y={480} width={620} size={38} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        For a unit, multiplying <Marker p={prog(t, T.schluss + 2.2, 0.7)}>can be undone.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C3} step={60} kicker="Rings · Chapter 4" title="What can be reversed" size={116} lead={<>Units and the <Marker p={prog(t, T.mark, 0.7)}>gcd.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C3} step={60} title="Units" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.fxf + 0.8} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.nie} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.deshalb + 0.4} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.einh + 0.8} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.mit7 + 4.4} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.koerper} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
