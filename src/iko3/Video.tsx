// KO-V3 „Die Spur der Eins“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C3, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIKO3: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.jeder, T.sechs, 0.6, 0.5);
  const s2 = life(t, T.sechs, T.seltsam, 0.6, 0.5);
  const s3 = life(t, T.seltsam, T.hochp, 0.6, 0.5);
  const s4 = life(t, T.hochp, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Die Spur der Eins</Kicker>
      <Kicker x={X} y={110} p={s2}>Warum nie 6</Kicker>
      <Kicker x={X} y={110} p={s3}>Pascal modulo p</Kicker>
      <Kicker x={X} y={110} p={s4}>Hoch p rechnet mit</Kicker>

      <Lead x={X} y={210} size={40} width={560} p={s1 * prog(t, T.beginne, 0.6)}>
        Immer wieder 1 addieren.
      </Lead>
      <Lead x={X} y={330} size={32} width={540} p={s1 * prog(t, T.heisst, 0.6)} color={TEXT.secondary}>
        Charakteristik: Zahl der Einsen bis zur 0, oder 0, wenn man nie zurückkommt.
      </Lead>
      <Tex tex={String.raw`\operatorname{char}(\mathbb{F}_5) = 5, \quad \operatorname{char}(\mathbb{Q}) = 0`} x={X} y={520} size={34} opacity={s1 * prog(t, T.nie + 0.6, 0.6)} />

      <Lead x={X} y={210} size={40} width={560} p={s2 * prog(t, T.lege, 0.6)}>
        Sechs Einsen als Rechteck 2 × 3.
      </Lead>
      <Tex tex={String.raw`(1 + 1)(1 + 1 + 1) = \cK{0}`} x={X} y={360} size={40} opacity={s2 * prog(t, T.produkt, 0.6)} />
      <Lead x={X} y={460} size={34} width={560} p={s2 * prog(t, T.deshalb, 0.6)}>
        Die Charakteristik ist 0 oder <Marker p={prog(t, T.deshalb + 1.4, 0.6)}>eine Primzahl.</Marker>
      </Lead>

      <Tex tex={String.raw`\binom{5}{k} = \frac{5!}{k!\,(5 - k)!}`} x={X} y={240} size={40} opacity={s3 * prog(t, T.innen, 0.6)} />
      <Lead x={X} y={370} size={32} width={540} p={s3 * prog(t, T.char5, 0.6)} color={TEXT.secondary}>
        In Charakteristik 5 ist die Zeile innen 0.
      </Lead>
      <Tex tex={String.raw`\cY{(a + b)^5 = a^5 + b^5}`} x={X} y={490} size={40} opacity={s3 * prog(t, T.rechnet + 0.6, 0.6)} />
      <Lead x={X} y={590} size={30} width={540} p={s3 * prog(t, T.vier, 0.6)} color={MATH.coral.base}>
        Nur bei Primzahlen: 6 ist nicht durch 4 teilbar.
      </Lead>

      <Lead x={X} y={210} size={40} width={560} p={s4 * prog(t, T.hochp, 0.6)}>
        Hoch p ist ein <Marker p={prog(t, T.homo + 0.8, 0.6)}>Ringhomomorphismus.</Marker>
      </Lead>
      <Tex tex={String.raw`a^p = a \text{ in } \mathbb{F}_p`} x={X} y={360} size={40} opacity={s4 * prog(t, T.eigene, 0.6)} />
      <Takeaway x={X} y={480} width={600} size={38} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Die Charakteristik zählt, wie viele Einsen 0 ergeben. Sie ist 0 oder <Marker p={prog(t, T.schluss + 2.4, 0.7)}>eine Primzahl.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C3} step={60} kicker="Körper · Kapitel 4" title="Die Spur der Eins" size={120} lead={<>Die <Marker p={prog(t, T.mark, 0.7)}>Charakteristik.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C3} step={60} title="Charakteristik" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.kopie} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.fuenf + 4.4} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.produkt} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.char5} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.homo + 0.8} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
