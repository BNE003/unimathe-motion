// LG-V5 „Der Punkt, der übrig bleibt“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import './math';
import {C5, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoILG5: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.def, T.satz, 0.6, 0.5);
  const s2 = life(t, T.satz, T.umkehr, 0.6, 0.5);
  const s3 = life(t, T.umkehr, T.damit, 0.6, 0.5);
  const s4 = life(t, T.damit, T.warum, 0.6, 0.5);
  const s5 = life(t, T.warum, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 600]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Definitionen zuerst</Kicker>
      <Kicker x={X} y={110} p={s2}>Direkter Beweis</Kicker>
      <Kicker x={X} y={110} p={s3}>Kontraposition</Kicker>
      <Kicker x={X} y={110} p={s4}>Widerspruch</Kicker>
      <Kicker x={X} y={110} p={s5}>Beispiele beweisen nichts</Kicker>

      <Lead x={X} y={210} size={40} width={740} p={s1 * prog(t, T.def, 0.6)}>
        Ein Beweis beginnt mit <Marker p={prog(t, T.def + 1.2, 0.6)}>Definitionen.</Marker>
      </Lead>
      <Tex tex={String.raw`n \text{ gerade} \;\iff\; \cM{n = 2k},\ k \in \mathbb{Z}`} x={X} y={400} size={46} opacity={s1 * prog(t, T.gerade, 0.6)} />
      <Lead x={X} y={460} size={36} width={740} p={s1 * prog(t, T.punkte, 0.6)} color={TEXT.secondary}>
        Als Punkte: zwei gleich lange Reihen.
      </Lead>
      <Tex tex={String.raw`n \text{ ungerade} \;\iff\; \cK{n = 2k + 1}`} x={X} y={640} size={46} opacity={s1 * prog(t, T.ungerade, 0.6)} />
      <Lead x={X} y={700} size={36} width={740} p={s1 * prog(t, T.ungerade + 1.2, 0.6)} color={TEXT.secondary}>
        Ein Punkt bleibt übrig.
      </Lead>

      <Tex tex={String.raw`n \text{ gerade} \;\Rightarrow\; n^2 \text{ gerade}`} x={X} y={250} size={50} opacity={s2 * prog(t, T.satz, 0.6)} />
      <Lead x={X} y={310} size={36} width={740} p={s2 * prog(t, T.direkt, 0.6)} color={TEXT.secondary}>
        Direkt: Voraussetzung ausschreiben, rechnen.
      </Lead>
      <Tex tex={String.raw`n = 2k \;\Rightarrow\; n^2 = 4k^2 = \cY{2 \cdot 2k^2}`} x={X} y={500} size={46} opacity={s2 * prog(t, T.zerfaellt, 0.6)} />
      <Lead x={X} y={560} size={38} width={740} p={s2 * prog(t, T.jedes, 0.6)}>
        Für <Marker p={prog(t, T.jedes + 0.8, 0.6)}>jedes k</Marker>, nicht nur für dieses Bild.
      </Lead>

      <Tex tex={String.raw`n^2 \text{ gerade} \;\Rightarrow\; n \text{ gerade}\ \ ?`} x={X} y={250} size={46} opacity={s3 * prog(t, T.umkehr, 0.6)} />
      <Lead x={X} y={310} size={36} width={740} p={s3 * prog(t, T.umkehr + 2.4, 0.6)} color={TEXT.secondary}>
        Direkt schwer zu zeigen.
      </Lead>
      <Tex tex={String.raw`\cM{n \text{ ungerade} \;\Rightarrow\; n^2 \text{ ungerade}}`} x={X} y={450} size={46} opacity={s3 * prog(t, T.kontra + 1.2, 0.6)} />
      <Tex tex={String.raw`(2k+1)^2 = \cS{4k^2} + \cL{4k} + \cK{1}`} x={X} y={580} size={46} opacity={s3 * prog(t, T.besteht, 0.6)} />
      <Lead x={X} y={640} size={36} width={740} p={s3 * prog(t, T.besteht + 1.2, 0.6)} color={TEXT.secondary}>
        Block und Streifen sind gerade, ein Punkt bleibt übrig.
      </Lead>

      <Tex tex={String.raw`\sqrt{2} \text{ ist irrational}`} x={X} y={250} size={52} opacity={s4 * prog(t, T.damit, 0.6)} />
      <Lead x={X} y={310} size={36} width={740} p={s4 * prog(t, T.damit + 1.6, 0.6)} color={TEXT.secondary}>
        Annehmen, dass es falsch ist, und etwas Unmögliches herleiten.
      </Lead>
      <Lead x={X} y={480} size={36} width={740} p={s4 * prog(t, T.pger, 0.6)}>
        Der Satz von eben wird <Marker p={prog(t, T.pger + 1.0, 0.6)}>zweimal benutzt.</Marker>
      </Lead>
      <Tex tex={String.raw`\cY{\sqrt{2} \notin \mathbb{Q}}`} x={X} y={700} size={60} opacity={s4 * prog(t, T.annahme, 0.6)} />

      <Tex tex={String.raw`n^2 + n + 41`} x={X} y={250} size={56} opacity={s5 * prog(t, T.ausdruck, 0.6)} />
      <Lead x={X} y={310} size={36} width={740} p={s5 * prog(t, T.ausdruck + 2.0, 0.6)} color={TEXT.secondary}>
        Für n = 0, 1, …, 39 immer eine Primzahl.
      </Lead>
      <Tex tex={String.raw`\cK{n = 40\colon\ 1681 = 41 \cdot 41}`} x={X} y={480} size={46} opacity={s5 * prog(t, T.doch + 0.6, 0.6)} />
      <Takeaway x={X} y={600} width={740} size={40} p={clamp((t - T.finden) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Beispiele helfen beim Finden. <Marker p={prog(t, T.finden + 2.0, 0.7)}>Beweisen kann nur ein Argument für jedes n.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C5} step={60} kicker="Logik · Kapitel 6" title="Der Punkt, der übrig bleibt" size={104} lead={<>Beweise <Marker p={prog(t, T.mark, 0.7)}>mit Punktbildern.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C5} step={60} title="Beweismethoden" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.ungerade + 1.6} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.zerfaellt + 1.2} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.kontra + 0.6} src="sfx/swell.wav" vol={0.08} />
      <Sfx at={T.paart + 1.6} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.bruch + 1.3} src="sfx/accent_small.wav" vol={0.12} />
      <Sfx at={T.doch + 0.8} src="sfx/rise.wav" vol={0.07} />
      <Sfx at={T.keineP} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
