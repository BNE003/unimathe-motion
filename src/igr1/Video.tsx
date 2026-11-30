// GR-V1 „Drei Welten, vier Regeln“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C1, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIGR1: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.drei, T.nichts, 0.6, 0.5);
  const s2 = life(t, T.nichts, T.rueck, 0.6, 0.5);
  const s3 = life(t, T.rueck, T.vierte, 0.6, 0.5);
  const s4 = life(t, T.vierte, T.selbst, 0.6, 0.5);
  const s5 = life(t, T.selbst, T.def, 0.6, 0.5);
  const s6 = life(t, T.def, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1370, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Verknüpfen</Kicker>
      <Kicker x={X} y={110} p={s2}>Das neutrale Element</Kicker>
      <Kicker x={X} y={110} p={s3}>Das Inverse</Kicker>
      <Kicker x={X} y={110} p={s4}>Assoziativität</Kicker>
      <Kicker x={X} y={110} p={s5}>Gegenbeispiele</Kicker>
      <Kicker x={X} y={110} p={s6}>Die Definition</Kicker>

      <Lead x={X} y={210} size={40} width={640} p={s1 * prog(t, T.ueberall, 0.6)}>
        Zwei Elemente ergeben ein drittes.
      </Lead>
      <Lead x={X} y={360} size={34} width={640} p={s1 * prog(t, T.bleibt, 0.6)} color={TEXT.secondary}>
        Das Ergebnis liegt wieder in derselben Menge: abgeschlossen.
      </Lead>

      <Lead x={X} y={210} size={40} width={640} p={s2 * prog(t, T.nichts, 0.6)}>
        Ein Nichtstun, das bei <Marker p={prog(t, T.wichtig + 1.0, 0.6)}>jedem</Marker> Element nichts ändert.
      </Lead>
      <Tex tex={String.raw`\cM{\exists e}\; \forall a\colon\; e \circ a = a \circ e = a`} x={X} y={430} size={40} opacity={s2 * prog(t, T.quant, 0.6)} />
      <Lead x={X} y={510} size={32} width={640} p={s2 * prog(t, T.erst, 0.6)} color={TEXT.secondary}>
        Erst wird e gewählt, dann muss es gegen jedes a bestehen.
      </Lead>

      <Lead x={X} y={210} size={40} width={640} p={s3 * prog(t, T.rueck, 0.6)}>
        Jedes Element lässt sich rückgängig machen.
      </Lead>
      <Tex tex={String.raw`\forall a\; \cS{\exists a^{-1}}\colon\; a \circ a^{-1} = a^{-1} \circ a = e`} x={X} y={430} size={38} opacity={s3 * prog(t, T.umgek, 0.6)} />
      <Lead x={X} y={510} size={32} width={640} p={s3 * prog(t, T.erstk, 0.6)} color={TEXT.secondary}>
        Erst kommt a, dann wird das Inverse passend gewählt.
      </Lead>

      <Lead x={X} y={210} size={40} width={640} p={s4 * prog(t, T.vierte, 0.6)}>
        Bei drei Schritten sind <Marker p={prog(t, T.klam, 0.6)}>Klammern egal.</Marker>
      </Lead>
      <Tex tex={String.raw`(a \circ b) \circ c = a \circ (b \circ c)`} x={X} y={420} size={42} opacity={s4 * prog(t, T.klam, 0.6)} />
      <Lead x={X} y={500} size={32} width={640} p={s4 * prog(t, T.bew, 0.6)} color={TEXT.secondary}>
        Bei Bewegungen gilt das immer: Beide Klammerungen beschreiben dieselbe Folge.
      </Lead>

      <Lead x={X} y={210} size={40} width={640} p={s5 * prog(t, T.selbst, 0.6)}>
        Selbstverständlich ist das nicht.
      </Lead>
      <Tex tex={String.raw`\cK{(5 - 3) - 1 \neq 5 - (3 - 1)}`} x={X} y={380} size={40} opacity={s5 * prog(t, T.minus2 + 2.4, 0.6)} />
      <Lead x={X} y={470} size={32} width={640} p={s5 * prog(t, T.mult, 0.6)} color={TEXT.secondary}>
        Bei (ℤ, ·) fehlt das Inverse der 2.
      </Lead>

      <Lead x={X} y={210} size={40} width={640} p={s6 * prog(t, T.gruppe, 0.6)}>
        Eine Gruppe ist eine Menge mit einer Verknüpfung, die (G1) bis (G3) erfüllt.
      </Lead>
      <Tex tex={String.raw`a \circ b = b \circ a\;?`} x={1140} y={815} size={36} opacity={s6 * prog(t, T.komm, 0.5)} />
      <Takeaway x={X} y={460} width={640} size={40} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Verknüpfen, nichts tun, rückgängig machen, und <Marker p={prog(t, T.schluss + 2.4, 0.7)}>Klammern egal.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Gruppen · Kapitel 2" title="Drei Welten, vier Regeln" size={116} lead={<>Was Drehen, Uhr und Zahlen <Marker p={prog(t, T.mark, 0.7)}>gemeinsam haben.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Die Definition" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.bleibt} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.erst} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.erstk} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.klam} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.minus2 + 2.6} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.halb + 0.8} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.gruppe + 2.6} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.gruppe + 4.0} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.gruppe + 5.4} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
