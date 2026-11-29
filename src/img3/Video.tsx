// MG-V3 „Pfeile werden Punkte“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {useCanvasFonts} from '../img/useCanvasFonts';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import './math';
import {drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const ORIGIN: [number, number] = [1350, 560];
export const VideoIMG3: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.def, T.drehen, 0.6, 0.5);
  const s2 = life(t, T.drehen, T.unendlich, 0.6, 0.5);
  const s3 = life(t, T.unendlich, T.bild, 0.6, 0.5);
  const s4 = life(t, T.bild, T.urbild, 0.6, 0.5);
  const s5 = life(t, T.urbild, T.fazit, 0.6, 0.5);
  const s6 = life(t, T.fazit, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1350, 560]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Abbildung</Kicker>
      <Kicker x={X} y={110} p={s2}>Das Gitter A × B</Kicker>
      <Kicker x={X} y={110} p={s3}>Unendlich viele Spalten</Kicker>
      <Kicker x={X} y={110} p={s4}>Bild</Kicker>
      <Kicker x={X} y={110} p={s5}>Urbild</Kicker>
      <Kicker x={X} y={110} p={s6}>Spalten</Kicker>

      <Tex tex={String.raw`f\colon \cS{A} \to \cL{B}`} x={X} y={240} size={64} opacity={s1 * prog(t, T.def, 0.6)} />
      <Lead x={X} y={300} size={40} width={740} p={s1 * prog(t, T.def + 1.0, 0.6)}>
        <Marker p={prog(t, T.def + 2.0, 0.5)}>Jedem</Marker> Element von A <Marker p={prog(t, T.def + 3.0, 0.5)}>genau ein</Marker> Element von B.
      </Lead>
      <Lead x={X} y={430} size={36} width={740} p={s1 * prog(t, T.pfeil, 0.6)} color={TEXT.secondary}>
        Von jedem Element links geht genau ein Pfeil aus.
      </Lead>
      <Lead x={X} y={560} size={38} width={740} p={s1 * prog(t, T.fehlt + 0.4, 0.6)} color={MATH.coral.base}>
        Ein Pfeil fehlt: keine Abbildung.
      </Lead>
      <Lead x={X} y={630} size={38} width={740} p={s1 * prog(t, T.zwei + 0.6, 0.6)} color={MATH.coral.base}>
        Zwei Pfeile von einem Element: keine Abbildung.
      </Lead>
      <Lead x={X} y={760} size={38} width={740} p={s1 * prog(t, T.rechts, 0.6)} color={MATH.mint.base}>
        Rechts ist alles erlaubt.
      </Lead>

      <Lead x={X} y={210} size={40} width={740} p={s2 * prog(t, T.gitter, 0.6)}>
        Zwischen A und B: das Gitter aller Paare.
      </Lead>
      <Tex tex={String.raw`\cS{A} \times \cL{B} = \{\, (a, b) \mid a \in A,\ b \in B \,\}`} x={X} y={370} size={42} opacity={s2 * prog(t, T.gitter + 1.4, 0.6)} />
      <Tex tex={String.raw`1 \mapsto 2 \quad\leadsto\quad \cY{(1,\ 2)}`} x={X} y={480} size={52} opacity={s2 * prog(t, T.einszwei, 0.6)} />
      <Lead x={X} y={570} size={44} width={740} p={s2 * prog(t, T.regel, 0.6)}>
        In jeder Spalte <Marker p={prog(t, T.regel + 1.2, 0.6)}>genau ein Punkt.</Marker>
      </Lead>

      <Tex tex={String.raw`x \mapsto x^2`} x={X} y={240} size={50} opacity={s3 * prog(t, T.parabel, 0.6)} />
      <Tex tex={String.raw`\cM{\text{jede Spalte: ein Punkt}}`} x={X + 280} y={240} size={36} opacity={s3 * prog(t, T.parabel + 3.0, 0.6)} />
      <Tex tex={String.raw`x \mapsto \tfrac{1}{x}`} x={X} y={360} size={50} opacity={s3 * prog(t, T.hyper, 0.6)} />
      <Tex tex={String.raw`\cK{\text{Spalte über } 0 \text{ leer}}`} x={X + 280} y={360} size={36} opacity={s3 * prog(t, T.hyper + 2.6, 0.6)} />
      <Tex tex={String.raw`\text{erst auf } \mathbb{R} \setminus \{0\} \text{ eine Abbildung}`} x={X} y={440} size={36} color={TEXT.secondary} opacity={s3 * prog(t, T.null, 0.6)} />
      <Tex tex={String.raw`x = y^2`} x={X} y={570} size={50} opacity={s3 * prog(t, T.liegend, 0.6)} />
      <Tex tex={String.raw`\cK{\text{über } 4\text{: zwei Punkte}}`} x={X + 280} y={570} size={36} opacity={s3 * prog(t, T.liegend + 3.4, 0.6)} />
      <Tex tex={String.raw`\cM{\text{nur } y \ge 0\text{: } \sqrt{x}}`} x={X} y={650} size={40} opacity={s3 * prog(t, T.obere, 0.6)} />

      <Lead x={X} y={210} size={40} width={740} p={s4 * prog(t, T.bild + 0.4, 0.6)}>
        Spalten wählen, <Marker p={prog(t, T.spalten + 2.4, 0.6)}>Zeilen ablesen.</Marker>
      </Lead>
      <Tex tex={String.raw`f(\cS{\{-2,\ 1,\ 2\}}) = \cY{\{1,\ 4\}}`} x={X} y={400} size={56} opacity={s4 * prog(t, T.spalten + 3.0, 0.6)} />

      <Lead x={X} y={210} size={40} width={740} p={s5 * prog(t, T.urbild, 0.6)}>
        Zeilen wählen, <Marker p={prog(t, T.urbild + 2.4, 0.6)}>Spalten einsammeln.</Marker>
      </Lead>
      <Tex tex={String.raw`f^{-1}(\cL{\{4\}}) = \cY{\{-2,\ 2\}}`} x={X} y={400} size={56} opacity={s5 * prog(t, T.vier, 0.6)} />
      <Tex tex={String.raw`f^{-1}(\cL{\{-1\}}) = \emptyset`} x={X} y={510} size={56} opacity={s5 * prog(t, T.minus, 0.6)} />
      <Lead x={X} y={600} size={38} width={740} p={s5 * prog(t, T.immer, 0.6)}>
        Ein Urbild gibt es immer, <Marker p={prog(t, T.immer + 1.6, 0.6)}>auch ohne Umkehrabbildung.</Marker>
      </Lead>

      <Takeaway x={X} y={260} width={760} size={44} p={clamp((t - T.fazit) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Abbildung heißt: in jeder Spalte des Gitters <Marker p={prog(t, T.fazit + 1.6, 0.7)}>genau ein Punkt.</Marker>
      </Takeaway>
      <Lead x={X} y={620} size={38} width={740} p={s6 * prog(t, T.naechst, 0.6)} color={TEXT.secondary}>
        Was die Zeilen verraten: nächstes Video.
      </Lead>

      <TitleLayer t={t} T={T} origin={ORIGIN} step={60} kicker="Mengen und Abbildungen · Kapitel 5" title="Pfeile werden Punkte" size={120} lead={<>Eine Abbildung <Marker p={prog(t, T.mark, 0.7)}>im Gitter.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={ORIGIN} step={60} title="Pfeildiagramm und Graph" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.fehlt + 0.4} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.zwei + 0.6} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.drehen + 0.3} src="sfx/swell.wav" vol={0.08} />
      <Sfx at={T.punkt + 1.2} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.hyper + 3.2} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.vier} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
