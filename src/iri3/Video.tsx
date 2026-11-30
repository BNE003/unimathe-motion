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

      <Kicker x={X} y={110} p={s1}>Zurücknehmen</Kicker>
      <Kicker x={X} y={110} p={s2}>Null, Einheit oder Nullteiler</Kicker>
      <Kicker x={X} y={110} p={s3}>Die Einheiten von ℤ/12</Kicker>
      <Kicker x={X} y={110} p={s4}>Das Inverse</Kicker>
      <Kicker x={X} y={110} p={s5}>Die Einheitengruppe</Kicker>

      <Lead x={X} y={210} size={40} width={600} p={s1 * prog(t, T.m5, 0.6)}>
        Mal 5 lässt sich zurücknehmen, mal 2 nicht.
      </Lead>
      <Lead x={X} y={370} size={32} width={560} p={s1 * prog(t, T.einheit, 0.6)} color={TEXT.secondary}>
        Einheit: Mal a lässt sich rückgängig machen.
      </Lead>
      <Tex tex={String.raw`a \in R^\times \iff \text{es gibt } b \text{ mit } \cY{ab = 1}`} x={X} y={500} size={34} opacity={s1 * prog(t, T.genuegt, 0.6)} />

      <Lead x={X} y={210} size={40} width={600} p={s2 * prog(t, T.uhr, 0.6)}>
        Sechs Pfeile, sechs Plätze.
      </Lead>
      <Lead x={X} y={330} size={32} width={560} p={s2 * prog(t, T.faellt, 0.6)} color={TEXT.secondary}>
        Fällt nichts aufeinander, wird jeder Platz getroffen, auch die 1.
      </Lead>
      <Lead x={X} y={480} size={32} width={560} p={s2 * prog(t, T.gerade, 0.6)} color={TEXT.secondary}>
        Das gilt nur für endlich viele Plätze.
      </Lead>

      <Lead x={X} y={210} size={40} width={600} p={s3 * prog(t, T.trifft, 0.6)}>
        Mal a trifft die <Marker p={prog(t, T.vielf + 0.6, 0.6)}>Vielfachen des ggT.</Marker>
      </Lead>
      <Tex tex={String.raw`a \in (\mathbb{Z}/n)^\times \iff \operatorname{ggT}(a, n) = 1`} x={X} y={400} size={38} opacity={s3 * prog(t, T.einh, 0.6)} />
      <Lead x={X} y={500} size={30} width={560} p={s3 * prog(t, T.was, 0.6)} color={TEXT.secondary}>
        In „Gruppen“ erzeugten sie die Uhr, hier lassen sie sich umkehren.
      </Lead>

      <Lead x={X} y={210} size={40} width={600} p={s4 * prog(t, T.inv, 0.6)}>
        Das Inverse liegt auf dem Stern.
      </Lead>
      <Tex tex={String.raw`7 \cdot \cY{7} = 49 \equiv 1, \quad 7^{-1} = 7`} x={X} y={390} size={40} opacity={s4 * prog(t, T.sxs, 0.6)} />

      <Lead x={X} y={210} size={40} width={600} p={s5 * prog(t, T.gruppe, 0.6)}>
        Die Einheiten bilden eine Gruppe.
      </Lead>
      <Lead x={X} y={330} size={30} width={560} p={s5 * prog(t, T.teilen, 0.6)} color={TEXT.secondary}>
        In ℤ/7 sind alle außer 0 Einheiten. Dort kann man teilen.
      </Lead>
      <Takeaway x={X} y={480} width={620} size={38} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Bei einer Einheit lässt sich das Multiplizieren <Marker p={prog(t, T.schluss + 2.2, 0.7)}>rückgängig machen.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C3} step={60} kicker="Ringe · Kapitel 4" title="Wer sich umkehren lässt" size={116} lead={<>Einheiten und der <Marker p={prog(t, T.mark, 0.7)}>ggT.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C3} step={60} title="Einheiten" />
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
