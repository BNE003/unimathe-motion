// GW-V6 „Es muss eine Stelle geben“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIGW6: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.eine, T.oft, 0.6, 0.5);
  const s2 = life(t, T.oft, T.warum, 0.6, 0.5);
  const s3 = life(t, T.warum, T.beide, 0.6, 0.5);
  const s4 = life(t, T.beide, T.nur, 0.6, 0.5);
  const s5 = life(t, T.nur, OUTRO, 0.6, 0.4);
  const f5 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Drei Prüfungen</Kicker>
      <Kicker x={X} y={110} p={s2}>Ohne Absetzen?</Kicker>
      <Kicker x={X} y={110} p={s3}>Ein Rätsel</Kicker>
      <Kicker x={X} y={110} p={s4}>Beide Voraussetzungen</Kicker>
      <Kicker x={X} y={110} p={s5}>Halbieren</Kicker>

      <Tex tex={String.raw`f \text{ stetig in } a \;:\iff\; \lim_{x \to a} f(x) = f(a)`} x={X} y={240} size={36} opacity={s1 * prog(t, T.eine + 0.4, 0.6)} />
      <Lead x={X} y={340} size={32} width={600} p={s1 * prog(t, T.fw, 0.6)}>1. Gibt es f(a)?</Lead>
      <Lead x={X} y={400} size={32} width={600} p={s1 * prog(t, T.gw, 0.6)}>2. Gibt es den Grenzwert?</Lead>
      <Lead x={X} y={460} size={32} width={600} p={s1 * prog(t, T.gleich, 0.6)}>3. Stimmen beide überein?</Lead>
      <Lead x={X} y={560} size={36} width={600} p={s1 * prog(t, T.alle, 0.6)}>
        Dann passen <Marker p={prog(t, T.alle + 1.6, 0.6)}>Nähe und Stelle</Marker> zusammen.
      </Lead>

      <Tex tex={String.raw`f(x) = \frac{1}{x}`} x={X} y={240} size={46} opacity={s2 * prog(t, T.einsx, 0.6)} />
      <Lead x={X} y={360} size={32} width={600} p={s2 * prog(t, T.jeder, 0.6)} color={TEXT.secondary}>
        Nicht in einem Zug zu zeichnen, aber stetig: An jeder Stelle a ≠ 0 bestehen alle drei Prüfungen.
      </Lead>
      <Lead x={X} y={520} size={36} width={600} p={s2 * prog(t, T.stelle, 0.6)}>
        Stetigkeit prüft man <Marker p={prog(t, T.stelle + 1.2, 0.6)}>Stelle für Stelle.</Marker>
      </Lead>

      <Lead x={X} y={230} size={32} width={600} p={s3 * prog(t, T.wand, 0.6)}>
        Montag hinauf, Dienstag auf demselben Weg hinab, beide Male von 6 bis 18 Uhr.
      </Lead>
      <Lead x={X} y={350} size={34} width={600} p={s3 * prog(t, T.ort, 0.6)} color={TEXT.secondary}>
        Gibt es einen Ort, an dem er an beiden Tagen zur selben Zeit war?
      </Lead>
      <Tex tex={String.raw`f \text{ stetig auf } [a, b],\;\; f(a) < 0 < f(b)`} x={X} y={480} size={34} opacity={s3 * prog(t, T.satz, 0.6)} />
      <Tex tex={String.raw`\Longrightarrow\;\; f(\xi) = \cY{0} \text{ für ein } \xi \in (a, b)`} x={X} y={560} size={34} opacity={s3 * prog(t, T.satz + 2.0, 0.6)} />
      <Lead x={X} y={660} size={32} width={600} p={s3 * prog(t, T.hier, 0.6)}>
        Hier ist f die <Marker p={prog(t, T.hier + 1.2, 0.6)}>Differenz der beiden Kurven.</Marker>
      </Lead>

      <Lead x={X} y={230} size={34} width={600} p={s4 * prog(t, T.mitSprung, 0.6)}>
        Ohne Stetigkeit: Ein Sprung überspringt die 0.
      </Lead>
      <Lead x={X} y={350} size={34} width={600} p={s4 * prog(t, T.rat, 0.6)}>
        Ohne die reellen Zahlen: x² − 2 hat in ℚ keine Nullstelle.
      </Lead>
      <Lead x={X} y={480} size={36} width={600} p={s4 * prog(t, T.voll, 0.6)}>
        Die <Marker p={prog(t, T.voll + 1.0, 0.6)}>Vollständigkeit</Marker> schließt die Lücke bei √2.
      </Lead>

      <Tex tex={String.raw`f(x) = x^3 + x - 1`} x={X} y={240} size={42} opacity={s5 * prog(t, T.poly, 0.6) * f5} />
      <Tex tex={String.raw`f(0{,}5) = \cK{-0{,}375},\;\; f(0{,}75) \approx \cM{0{,}17}`} x={X} y={340} size={34} opacity={s5 * prog(t, T.mitte, 0.6) * f5} />
      <Lead x={X} y={440} size={34} width={600} p={s5 * prog(t, T.jedS, 0.6) * f5}>
        Jeder Schritt halbiert das Intervall: zehn Schritte, <Marker p={prog(t, T.zehn + 1.0, 0.6)}>drei Stellen.</Marker>
      </Lead>
      <Tex tex={String.raw`\xi \approx \cY{0{,}682}`} x={X} y={570} size={46} opacity={s5 * prog(t, T.zehn + 1.8, 0.6) * f5} />
      <Takeaway x={X} y={340} width={620} size={34} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Eine stetige Funktion auf einem Intervall lässt keinen Wert aus. <Marker p={prog(t, T.schluss + 3.6, 0.7)}>Keine Sprünge, keine Lücken.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Grenzwerte · Kapitel 6" title="Es muss eine Stelle geben" size={104} lead={<>Was Stetigkeit <Marker p={prog(t, T.mark, 0.7)}>garantiert.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Stetigkeit" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.alle + 0.6} src="sfx/lock.wav" vol={0.08} />
      <Sfx at={T.einsx + 2.4} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={T.voll + 1.0} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.zehn + 2.0} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
