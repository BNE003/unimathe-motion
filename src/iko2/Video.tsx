// KO-V2 „Mischen und multiplizieren“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C2, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIKO2: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.auf, T.daraus, 0.6, 0.5);
  const s2 = life(t, T.daraus, T.klappt, 0.6, 0.5);
  const s3 = life(t, T.klappt, T.ablaufen, 0.6, 0.5);
  const s4 = life(t, T.ablaufen, T.test, 0.6, 0.5);
  const s5 = life(t, T.test, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Mischen</Kicker>
      <Kicker x={X} y={110} p={s2}>Das Produkt aller Karten</Kicker>
      <Kicker x={X} y={110} p={s3}>Kleiner Satz von Fermat</Kicker>
      <Kicker x={X} y={110} p={s4}>Wege der Potenzen</Kicker>
      <Kicker x={X} y={110} p={s5}>Fermat als Test</Kicker>

      <Lead x={X} y={210} size={40} width={560} p={s1 * prog(t, T.multi, 0.6)}>
        Mal 3 bringt 1 bis 6 nur in eine <Marker p={prog(t, T.amende + 0.8, 0.6)}>andere Reihenfolge.</Marker>
      </Lead>
      <Lead x={X} y={400} size={32} width={540} p={s1 * prog(t, T.kennst, 0.6)} color={TEXT.secondary}>
        Im Körper faltet mal 3 nichts und trifft jede Stunde.
      </Lead>

      <Tex tex={String.raw`1 \cdot 2 \cdots 6 = (3 \cdot 1)(3 \cdot 2) \cdots (3 \cdot 6)`} x={X} y={230} size={32} opacity={s2 * prog(t, T.gemischt, 0.6)} />
      <Tex tex={String.raw`\phantom{1 \cdot 2 \cdots 6} = 3^6 \cdot (1 \cdot 2 \cdots 6)`} x={X} y={300} size={32} opacity={s2 * prog(t, T.zusammen, 0.6)} />
      <Lead x={X} y={400} size={34} width={560} p={s2 * prog(t, T.teilen, 0.6)}>
        Durch das Produkt teilen: <Marker p={prog(t, T.teilen + 1.4, 0.6)}>3⁶ = 1.</Marker>
      </Lead>
      <Lead x={X} y={520} size={30} width={540} p={s2 * prog(t, T.teilen + 0.6, 0.6)} color={TEXT.secondary}>
        Zweimal braucht der Beweis den Körper: beim Mischen und beim Teilen.
      </Lead>

      <Tex tex={String.raw`\cY{a^{p-1} = 1} \quad \text{für } a \neq 0 \text{ in } \mathbb{F}_p`} x={X} y={230} size={40} opacity={s3 * prog(t, T.apm1, 0.6)} />
      <Tex tex={String.raw`a^{-1} = a^{p-2}`} x={X} y={340} size={40} opacity={s3 * prog(t, T.amal, 0.6)} />
      <Tex tex={String.raw`3^{-1} = 3^5 = 243 \equiv 5`} x={X} y={440} size={36} opacity={s3 * prog(t, T.inv3, 0.6)} />

      <Lead x={X} y={210} size={40} width={560} p={s4 * prog(t, T.ablaufen, 0.6)}>
        Die Station vor der 1 ist <Marker p={prog(t, T.nach6 + 1.0, 0.6)}>das Inverse.</Marker>
      </Lead>
      <Lead x={X} y={380} size={32} width={540} p={s4 * prog(t, T.laengen, 0.6)} color={TEXT.secondary}>
        Jede Weglänge teilt 6, wie beim Satz von Lagrange.
      </Lead>

      <Tex tex={String.raw`2^{14} \equiv 4 \not\equiv 1 \pmod{15}`} x={X} y={230} size={38} opacity={s5 * prog(t, T.uhr15 + 1.6, 0.6)} />
      <Lead x={X} y={330} size={32} width={540} p={s5 * prog(t, T.keine, 0.6)} color={MATH.coral.base}>
        15 ist keine Primzahl, ohne dass man einen Teiler kennt.
      </Lead>
      <Takeaway x={X} y={480} width={600} size={38} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Mal a mischt die Zahlen nur. Darum ist <Marker p={prog(t, T.schluss + 2.0, 0.7)}>a hoch p − 1 gleich 1.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C2} step={60} kicker="Körper · Kapitel 3" title="Mischen und multiplizieren" size={112} lead={<>Der kleine Satz <Marker p={prog(t, T.mark, 0.7)}>von Fermat.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C2} step={60} title="Satz von Fermat" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.amende} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.teilen + 1.0} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.wirklich} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.nach6 + 0.8} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.uhr15 + 1.6} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
