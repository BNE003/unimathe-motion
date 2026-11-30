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

      <Kicker x={X} y={110} p={s1}>Beispiele</Kicker>
      <Kicker x={X} y={110} p={s2}>Die Kette</Kicker>
      <Kicker x={X} y={110} p={s3}>Ohne Anfang</Kicker>
      <Kicker x={X} y={110} p={s4}>Ohne einen Pfeil</Kicker>
      <Kicker x={X} y={110} p={s5}>Warum alle fallen</Kicker>

      <Lead x={X} y={210} size={40} width={760} p={s1 * prog(t, T.eins, 0.6)}>
        Die ersten ungeraden Zahlen ergeben <Marker p={prog(t, T.summe + 1.0, 0.6)}>Quadratzahlen.</Marker>
      </Lead>
      <Tex tex={String.raw`1 + 3 + \dots + (2n - 1) = n^2`} x={X} y={420} size={46} opacity={s1 * prog(t, T.summe, 0.6)} />
      <Lead x={X} y={500} size={36} width={760} p={s1 * prog(t, T.doch, 0.6)} color={TEXT.secondary}>
        Fünf Beispiele sind kein Beweis.
      </Lead>

      <Lead x={X} y={210} size={40} width={760} p={s2 * prog(t, T.kette, 0.6)}>
        Jede Aussage ist eine Karte, jeder Schritt ein Pfeil.
      </Lead>
      <Lead x={X} y={370} size={30} width={760} p={s2 * prog(t, T.anfang, 0.5)} color={TEXT.secondary}>
        Anfang
      </Lead>
      <Tex tex={String.raw`\cM{A(1)} \text{ ist wahr}`} x={X} y={440} size={46} opacity={s2 * prog(t, T.anfang, 0.6)} />
      <Lead x={X} y={530} size={30} width={760} p={s2 * prog(t, T.schritt, 0.5)} color={TEXT.secondary}>
        Schritt
      </Lead>
      <Tex tex={String.raw`A(n) \Rightarrow A(n+1) \text{ für jedes } n`} x={X} y={600} size={46} opacity={s2 * prog(t, T.schritt, 0.6)} />
      <Lead x={X} y={700} size={38} width={760} p={s2 * prog(t, T.dann + 1.0, 0.6)}>
        Dann ist <Marker p={prog(t, T.dann + 2.0, 0.6)}>jede Karte wahr.</Marker>
      </Lead>

      <Lead x={X} y={210} size={40} width={760} p={s3 * prog(t, T.versprechen, 0.6)}>
        Ein Pfeil ist ein Versprechen: <Marker p={prog(t, T.fallsja + 0.6, 0.6)}>falls ja, dann auch.</Marker>
      </Lead>
      <Tex tex={String.raw`A(n)\colon\ n = n + 1`} x={X} y={440} size={46} opacity={s3 * prog(t, T.nimm, 0.6)} />
      <Tex tex={String.raw`n = n + 1 \;\Rightarrow\; n + 1 = n + 2`} x={X} y={540} size={42} opacity={s3 * prog(t, T.jeder + 0.8, 0.6)} />
      <Lead x={X} y={620} size={36} width={760} p={s3 * prog(t, T.ff, 0.6)} color={TEXT.secondary}>
        Jeder Pfeil gilt, aber keine Karte ist wahr.
      </Lead>

      <Lead x={X} y={210} size={40} width={760} p={s4 * prog(t, T.ebenso, 0.6)}>
        Ebenso braucht man <Marker p={prog(t, T.ebenso + 1.0, 0.6)}>jeden Pfeil.</Marker>
      </Lead>
      <Tex tex={String.raw`n^2 + n + 41 \text{ ist prim}`} x={X} y={430} size={46} opacity={s4 * prog(t, T.bei39 - 0.6, 0.6)} />
      <Lead x={X} y={500} size={36} width={760} p={s4 * prog(t, T.bei39, 0.6)} color={TEXT.secondary}>
        Wahr für n = 0 bis 39.
      </Lead>
      <Tex tex={String.raw`\cK{A(39) \Rightarrow A(40) \text{ ist falsch}}`} x={X} y={640} size={44} opacity={s4 * prog(t, T.gebrochen + 1.0, 0.6)} />

      <Lead x={X} y={210} size={40} width={760} p={s5 * prog(t, T.warum, 0.6)}>
        Angenommen, eine Karte wäre falsch.
      </Lead>
      <Tex tex={String.raw`\cY{A(m)}\colon \text{ die kleinste falsche}`} x={X} y={420} size={44} opacity={s5 * prog(t, T.kleinste + 0.6, 0.6)} />
      <Lead x={X} y={480} size={34} width={760} p={s5 * prog(t, T.erste, 0.6)} color={TEXT.secondary}>
        m ≠ 1, denn A(1) ist wahr.
      </Lead>
      <Lead x={X} y={560} size={34} width={760} p={s5 * prog(t, T.vorg, 0.6)} color={TEXT.secondary}>
        A(m − 1) ist wahr, denn m war die kleinste.
      </Lead>
      <Lead x={X} y={640} size={36} width={760} p={s5 * prog(t, T.pfeilvom + 0.8, 0.6)}>
        Dann wäre ein Pfeil gebrochen: <Marker p={prog(t, T.wid, 0.6)}>Widerspruch.</Marker>
      </Lead>

      <Takeaway x={X} y={300} width={760} size={42} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Anfang und jeder Pfeil: <Marker p={prog(t, T.schluss + 1.6, 0.7)}>dann alle.</Marker>
      </Takeaway>
      <Tex tex={String.raw`A(1) \,\land\, \forall n\,\big(A(n) \Rightarrow A(n+1)\big) \;\Rightarrow\; \forall n\colon A(n)`} x={X} y={560} size={34} opacity={prog(t, T.schluss + 1.0, 0.7) * (1 - prog(t, OUTRO, 0.4))} />

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Vollständige Induktion · Kapitel 1" title="Die Kette" size={120} lead={<>Warum ein Anfang und ein Schritt <Marker p={prog(t, T.mark, 0.7)}>alle Fälle erfassen.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Die Idee der Induktion" />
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
