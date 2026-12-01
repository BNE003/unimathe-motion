// FR-V3 „Die Lücke bei Wurzel zwei“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIFR3: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.gesucht, T.konv, 0.6, 0.5);
  const s2 = life(t, T.konv, T.vorsicht, 0.6, 0.5);
  const s3 = life(t, T.vorsicht, T.jetzt, 0.6, 0.5);
  const s4 = life(t, T.jetzt, T.reihen, 0.6, 0.5);
  const s5 = life(t, T.reihen, OUTRO, 0.6, 0.4);
  const f5 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Herons Rechteck</Kicker>
      <Kicker x={X} y={110} p={s2}>Monoton und beschränkt</Kicker>
      <Kicker x={X} y={110} p={s3}>Die Lücke</Kicker>
      <Kicker x={X} y={110} p={s4}>Der Grenzwert</Kicker>
      <Kicker x={X} y={110} p={s5}>Die Falle</Kicker>

      <Lead x={X} y={220} size={34} width={560} p={s1 * prog(t, T.heron, 0.6)}>
        Ein Rechteck mit Fläche 2. Als Quadrat hätte es die Seite √2.
      </Lead>
      <Tex tex={String.raw`\text{neue Länge} = \frac{\cS{\text{Länge}} + \cL{\text{Breite}}}{2}`} x={X} y={370} size={36} opacity={s1 * prog(t, T.nimm, 0.6)} />
      <Tex tex={String.raw`2,\;\; \tfrac{3}{2},\;\; \tfrac{17}{12},\;\; \tfrac{577}{408},\;\; \dots`} x={X} y={480} size={42} opacity={s1 * prog(t, T.wieder, 0.6)} />
      <Lead x={X} y={570} size={32} width={560} p={s1 * prog(t, T.stellen, 0.6)} color={TEXT.secondary}>
        Die richtigen Stellen verdoppeln sich ungefähr: 2, 5, 11.
      </Lead>

      <Lead x={X} y={220} size={34} width={560} p={s2 * prog(t, T.neue, 0.6)}>
        Die Länge fällt und bleibt über der Breite. Die Breite wächst von 1 an.
      </Lead>
      <Lead x={X} y={420} size={36} width={560} p={s2 * prog(t, T.eine, 0.6)}>
        Fallend und nach unten beschränkt ⇒ <Marker p={prog(t, T.sieK, 0.6)}>konvergent,</Marker> ohne den Grenzwert zu kennen.
      </Lead>

      <Lead x={X} y={220} size={34} width={560} p={s3 * prog(t, T.vorsicht, 0.6)}>
        Alle Glieder sind Brüche. Die Intervalle [Breite, Länge] schachteln sich ineinander.
      </Lead>
      <Tex tex={String.raw`\sqrt{2} \notin \mathbb{Q}`} x={X} y={400} size={46} opacity={s3 * prog(t, T.amEnde + 1.6, 0.6)} />
      <Lead x={X} y={490} size={36} width={560} p={s3 * prog(t, T.voll, 0.6)}>
        <Marker p={prog(t, T.voll + 0.6, 0.6)}>Vollständigkeit:</Marker> ℝ hat keine Löcher. Darum gilt: monoton + beschränkt ⇒ konvergent.
      </Lead>

      <Tex tex={String.raw`a = \tfrac{1}{2}\left(a + \tfrac{2}{a}\right)`} x={X} y={240} size={42} opacity={s4 * prog(t, T.mittel, 0.6)} />
      <Tex tex={String.raw`\Rightarrow\; a^2 = 2 \;\Rightarrow\; a = \cY{\sqrt{2}}`} x={X} y={340} size={42} opacity={s4 * prog(t, T.daraus, 0.6)} />
      <Lead x={X} y={440} size={32} width={560} p={s4 * prog(t, T.imBild, 0.6)} color={TEXT.secondary}>
        Im Bild: wo die Kurve die Diagonale trifft.
      </Lead>

      <Tex tex={String.raw`a_{n+1} = a_n^2,\;\; a_1 = 2`} x={X} y={240} size={42} opacity={s5 * prog(t, T.nimmV, 0.6) * f5} />
      <Tex tex={String.raw`a = a^2 \;\Rightarrow\; a \in \{\cL{0}, \cL{1}\}\;?`} x={X} y={340} size={40} opacity={s5 * prog(t, T.dieselbe, 0.6) * f5} />
      <Tex tex={String.raw`\cK{2,\; 4,\; 16,\; 256,\; \dots}`} x={X} y={440} size={42} opacity={s5 * prog(t, T.aberF, 0.6) * f5} />
      <Lead x={X} y={530} size={32} width={560} p={s5 * prog(t, T.fix, 0.6) * f5}>
        Die Fixpunktgleichung nennt nur <Marker p={prog(t, T.fix + 1.0, 0.6)}>Kandidaten.</Marker>
      </Lead>
      <Takeaway x={X} y={360} width={600} size={36} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Erst Konvergenz zeigen, dann den Grenzwert ausrechnen. Monoton und beschränkt genügt, <Marker p={prog(t, T.schluss + 3.6, 0.7)}>weil ℝ keine Löcher hat.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C3} step={60} kicker="Folgen und Reihen · Kapitel 4" title="Die Lücke bei Wurzel zwei" size={104} lead={<>Ankommen, ohne zu wissen, <Marker p={prog(t, T.mark, 0.7)}>wo.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C3} step={60} title="Monotonie und Vollständigkeit" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.nimm + 0.6} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.sieK} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.amEnde + 1.6} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={T.reell + 0.4} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.aberF + 0.4} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
