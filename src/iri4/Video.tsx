// RI-V4 „Zahlen ohne Übertrag“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C4, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIRI4: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.elf, T.mult, 0.6, 0.5);
  const s2 = life(t, T.mult, T.div, 0.6, 0.5);
  const s3 = life(t, T.div, T.teilt, 0.6, 0.5);
  const s4 = life(t, T.teilt, T.null, 0.6, 0.5);
  const s5 = life(t, T.null, T.nur, 0.6, 0.5);
  const s6 = life(t, T.nur, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1360, 520]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Zahl und Polynom</Kicker>
      <Kicker x={X} y={110} p={s2}>Multiplizieren</Kicker>
      <Kicker x={X} y={110} p={s3}>Division mit Rest</Kicker>
      <Kicker x={X} y={110} p={s4}>Der Rest ist der Wert</Kicker>
      <Kicker x={X} y={110} p={s5}>Nullstellen</Kicker>
      <Kicker x={X} y={110} p={s6}>Nur ohne Nullteiler</Kicker>

      <Lead x={X} y={210} size={40} width={560} p={s1 * prog(t, T.elf, 0.6)}>
        Eine Zahl, Ziffer für Ziffer.
      </Lead>
      <Lead x={X} y={330} size={36} width={560} p={s1 * prog(t, T.ersetze, 0.6)}>
        Ersetze die 10 durch <Marker p={prog(t, T.ersetze + 0.6, 0.6)} color={MATH.sky.base}>x.</Marker>
      </Lead>
      <Lead x={X} y={440} size={32} width={540} p={s1 * prog(t, T.eine, 0.6)} color={TEXT.secondary}>
        Eine Zahl ist ein Polynom, in das man 10 eingesetzt hat.
      </Lead>

      <Lead x={X} y={210} size={40} width={560} p={s2 * prog(t, T.mult, 0.6)}>
        Dasselbe Rechteck, dieselben Ziffern.
      </Lead>
      <Lead x={X} y={340} size={32} width={540} p={s2 * prog(t, T.ohne, 0.6)} color={TEXT.secondary}>
        Polynome rechnen wie Zahlen, nur <Marker p={prog(t, T.ohne + 1.2, 0.6)}>ohne Übertrag.</Marker>
      </Lead>
      <Tex tex={String.raw`\deg(fg) = \deg f + \deg g`} x={X} y={500} size={38} opacity={s2 * prog(t, T.grad + 1.4, 0.6)} />

      <Lead x={X} y={210} size={40} width={560} p={s3 * prog(t, T.div, 0.6)}>
        Dieselben Schritte wie beim schriftlichen Teilen.
      </Lead>
      <Tex tex={String.raw`f = q \cdot g + r, \quad \deg r < \deg g`} x={X} y={400} size={36} opacity={s3 * prog(t, T.rest + 1.4, 0.6)} />

      <Lead x={X} y={210} size={40} width={560} p={s4 * prog(t, T.teilt, 0.6)}>
        Teilt man durch x − a, bleibt eine Zahl als Rest.
      </Lead>
      <Tex tex={String.raw`f = (x - a) \cdot q + \cY{f(a)}`} x={X} y={400} size={42} opacity={s4 * prog(t, T.wert, 0.6)} />
      <Lead x={X} y={500} size={32} width={540} p={s4 * prog(t, T.wert, 0.6)} color={MATH.yellow.base}>
        Der Rest ist der Wert.
      </Lead>

      <Lead x={X} y={210} size={40} width={560} p={s5 * prog(t, T.null, 0.6)}>
        Nullstelle a ⇒ x − a teilt das Polynom.
      </Lead>
      <Tex tex={String.raw`f(a) = 0 \iff (x - a) \mid f`} x={X} y={400} size={40} opacity={s5 * prog(t, T.null + 1.2, 0.6)} />
      <Lead x={X} y={500} size={32} width={540} p={s5 * prog(t, T.deshalb, 0.6)} color={TEXT.secondary}>
        Grad n: höchstens n Nullstellen.
      </Lead>

      <Lead x={X} y={210} size={40} width={560} p={s6 * prog(t, T.nur, 0.6)}>
        Mit Nullteilern versagt die Regel.
      </Lead>
      <Takeaway x={X} y={420} width={600} size={38} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Polynome rechnen wie Zahlen ohne Übertrag. Jede Nullstelle <Marker p={prog(t, T.schluss + 2.4, 0.7)}>spaltet einen Linearfaktor ab.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C4} step={60} kicker="Ringe · Kapitel 5" title="Zahlen ohne Übertrag" size={116} lead={<>Polynome rechnen <Marker p={prog(t, T.mark, 0.7)}>wie Zahlen.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C4} step={60} title="Polynomringe" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.ersetze + 0.4} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.eine} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.erst + 1.6} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.setzt + 1.2} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.wert} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.uhr + 1.2} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
