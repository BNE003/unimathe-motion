// DR-V6 „Mehr als eine Gerade“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {FONT, useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {useCanvasFonts} from '../img/useCanvasFonts';
import {C1, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const ROWS: [string, string, string, string][] = [
  ['sin 1', '0,84147', '', MATH.sky.base],
  ['T₁(1)', '1', '0,16', MATH.lavender.base],
  ['T₃(1)', '0,83333', '0,008', MATH.mint.base],
  ['T₅(1)', '0,84167', '0,0002', MATH.yellow.base],
];
export const VideoIDR6: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.tang, T.sinus, 0.6, 0.5);
  const s2 = life(t, T.sinus, T.wie, 0.6, 0.5);
  const s3 = life(t, T.wie, T.ehoch, 0.6, 0.5);
  const s4 = life(t, T.ehoch, OUTRO, 0.6, 0.4);
  const f4 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Mehr als Wert und Steigung</Kicker>
      <Kicker x={X} y={110} p={s2}>Der Sinus</Kicker>
      <Kicker x={X} y={110} p={s3}>Wie gut?</Kicker>
      <Kicker x={X} y={110} p={s4}>Die Exponentialfunktion</Kicker>

      <Lead x={X} y={240} size={34} width={600} p={s1 * prog(t, T.tang + 0.3, 0.6)}>
        Die Tangente kopiert <Marker p={prog(t, T.tang + 1.6, 0.6)}>Wert und Steigung.</Marker>
      </Lead>
      <Lead x={X} y={360} size={32} width={600} p={s1 * prog(t, T.poly, 0.6)} color={TEXT.secondary}>
        Grad 2 trifft auch die Krümmung, Grad 3 auch deren Änderung.
      </Lead>
      <Tex tex={String.raw`T_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(0)}{k!}\, x^k`} x={X} y={500} size={40} opacity={s1 * prog(t, T.taylor, 0.6)} />

      <Lead x={X} y={240} size={32} width={600} p={s2 * prog(t, T.sinus, 0.6)} color={TEXT.secondary}>
        Ableitungen bei 0: 0, 1, 0, −1, …
      </Lead>
      <Tex tex={String.raw`\sin x \approx \cL{x} \cM{\,-\, \frac{x^3}{6}} \cY{\,+\, \frac{x^5}{120}}`} x={X} y={350} size={42} opacity={s2 * prog(t, T.daraus, 0.6)} />
      <Lead x={X} y={470} size={34} width={600} p={s2 * prog(t, T.jeder, 0.6)}>
        Jeder Summand <Marker p={prog(t, T.jeder + 1.2, 0.6)}>verlängert die Strecke,</Marker> auf der es passt.
      </Lead>

      {ROWS.map(([n, v, e, c], i) => (
        <div key={i} style={{position: 'absolute', left: X, top: 230 + i * 62, display: 'flex', gap: 40, fontFamily: FONT.mono, fontWeight: 800, fontSize: 32, color: c, opacity: s3 * prog(t, i === 0 ? T.beiX : T.liefert + 2.0 * (i - 1), 0.5)}}>
          <span style={{width: 130}}>{n}</span>
          <span style={{width: 170}}>{v}</span>
          <span style={{color: MATH.coral.base}}>{e ? `Fehler ${e}` : ''}</span>
        </div>
      ))}
      <Lead x={X} y={530} size={34} width={600} p={s3 * prog(t, T.stufe, 0.6)}>
        Jede Stufe: Fehler <Marker p={prog(t, T.stufe + 1.0, 0.6)}>mehr als zehnmal kleiner.</Marker>
      </Lead>

      <Tex tex={String.raw`e^x = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \dots`} x={X} y={300} size={40} opacity={s4 * prog(t, T.tpoly, 0.6) * f4} />
      <Lead x={X} y={420} size={34} width={600} p={s4 * prog(t, T.unendl, 0.6) * f4}>
        Mit unendlich vielen Summanden: <Marker p={prog(t, T.unendl + 1.2, 0.6)}>die Funktion selbst.</Marker>
      </Lead>
      <Takeaway x={X} y={340} width={620} size={34} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Die Tangente kopiert Wert und Steigung. <Marker p={prog(t, T.schluss + 2.4, 0.7)}>Taylor-Polynome kopieren mehr und tragen weiter.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Differentialrechnung · Kapitel 7" title="Mehr als eine Gerade" size={110} lead={<>Taylor-Polynome als <Marker p={prog(t, T.mark, 0.7)}>bessere Tangenten.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Taylor" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.daraus + 0.4} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.daraus + 2.4} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.daraus + 5.0} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.stufe + 0.6} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
