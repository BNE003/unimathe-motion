// KO-V5 „Vier ja, sechs nie“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIKO5: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.uhr4, T.bauen, 0.6, 0.5);
  const s2 = life(t, T.bauen, T.neue, 0.6, 0.5);
  const s3 = life(t, T.neue, T.groesse, 0.6, 0.5);
  const s4 = life(t, T.groesse, T.wieviele, 0.6, 0.5);
  const s5 = life(t, T.wieviele, T.sechs, 0.6, 0.5);
  const s6 = life(t, T.sechs, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>ℤ/4 faltet</Kicker>
      <Kicker x={X} y={110} p={s2}>Die Zutaten</Kicker>
      <Kicker x={X} y={110} p={s3}>Der Körper mit vier Elementen</Kicker>
      <Kicker x={X} y={110} p={s4}>Nicht ℤ/4</Kicker>
      <Kicker x={X} y={110} p={s5}>Wie viele Elemente</Kicker>
      <Kicker x={X} y={110} p={s6}>Und sechs?</Kicker>

      <Lead x={X} y={210} size={40} width={560} p={s1 * prog(t, T.faltet, 0.6)}>
        2 · 2 = 0: ℤ/4 ist <Marker p={prog(t, T.faltet + 1.2, 0.6)} color={MATH.coral.base}>kein Körper.</Marker>
      </Lead>
      <Lead x={X} y={360} size={32} width={540} p={s1 * prog(t, T.gibt, 0.6)} color={TEXT.secondary}>
        Gibt es trotzdem einen Körper mit vier Elementen?
      </Lead>

      <Lead x={X} y={210} size={40} width={560} p={s2 * prog(t, T.bits, 0.6)}>
        Bits und eine Gleichung ohne Lösung.
      </Lead>
      <Tex tex={String.raw`x^2 + x + 1 \neq 0 \text{ in } \mathbb{F}_2`} x={X} y={360} size={34} opacity={s2 * prog(t, T.poly + 2.8, 0.6)} />
      <Tex tex={String.raw`\cY{\alpha^2 = \alpha + 1}`} x={X} y={460} size={42} opacity={s2 * prog(t, T.regel, 0.6)} />

      <Tex tex={String.raw`\mathbb{F}_4 = \{0,\ 1,\ \alpha,\ \alpha + 1\}`} x={X} y={230} size={38} opacity={s3 * prog(t, T.vier, 0.6)} />
      <Lead x={X} y={330} size={32} width={540} p={s3 * prog(t, T.drehen, 0.6)} color={TEXT.secondary}>
        Mal α dreht die drei Elemente außer 0 wie die Ecken eines Dreiecks.
      </Lead>
      <Tex tex={String.raw`\alpha \cdot (\alpha + 1) = 1`} x={X} y={480} size={38} opacity={s3 * prog(t, T.nichts, 0.6)} />

      <Lead x={X} y={210} size={40} width={560} p={s4 * prog(t, T.groesse, 0.6)}>
        Gleiche Größe, andere Rechnung.
      </Lead>
      <Lead x={X} y={330} size={32} width={540} p={s4 * prog(t, T.dort, 0.6)} color={TEXT.secondary}>
        In 𝔽₄ ist 1 + 1 = 0, in ℤ/4 erst 1 + 1 + 1 + 1 = 0.
      </Lead>

      <Lead x={X} y={210} size={40} width={560} p={s5 * prog(t, T.seine, 0.6)}>
        Ein endlicher Körper enthält 𝔽ₚ.
      </Lead>
      <Lead x={X} y={330} size={32} width={540} p={s5 * prog(t, T.dann, 0.6)} color={TEXT.secondary}>
        Mit α dazu: p · p verschiedene Ausdrücke x + yα.
      </Lead>
      <Tex tex={String.raw`\cY{|K| = p^n}`} x={X} y={480} size={44} opacity={s5 * prog(t, T.koord + 1.0, 0.6)} />

      <Lead x={X} y={210} size={40} width={560} p={s6 * prog(t, T.muesste, 0.6)}>
        Charakteristik 2 oder 3.
      </Lead>
      <Lead x={X} y={320} size={32} width={540} p={s6 * prog(t, T.bei3, 0.6)} color={TEXT.secondary}>
        Bei 3: neun Elemente. Bei 2: vier, und 4 teilt nicht 6.
      </Lead>
      <Takeaway x={X} y={460} width={600} size={36} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Ein endlicher Körper hat pⁿ Elemente. Den mit vier baut man aus <Marker p={prog(t, T.schluss + 2.6, 0.7)}>Bits und einer erfundenen Lösung.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C5} step={60} kicker="Körper · Kapitel 6" title="Vier ja, sechs nie" size={120} lead={<>Endliche <Marker p={prog(t, T.mark, 0.7)}>Körper.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C5} step={60} title="Endliche Körper" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.faltet + 0.8} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.alpha + 0.8} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.drehen + 0.4} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.koerper} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.keinen} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
