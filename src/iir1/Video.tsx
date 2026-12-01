// IR-V1 „Vom Tacho zur Strecke“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIIR1: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.auto, T.zerlege, 0.6, 0.5);
  const s2 = life(t, T.zerlege, T.wahr, 0.6, 0.5);
  const s3 = life(t, T.wahr, T.grenz, 0.6, 0.5);
  const s4 = life(t, T.grenz, OUTRO, 0.6, 0.4);
  const f4 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 560]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Strecke aus dem Tacho</Kicker>
      <Kicker x={X} y={110} p={s2}>Streifen</Kicker>
      <Kicker x={X} y={110} p={s3}>Eingeklemmt</Kicker>
      <Kicker x={X} y={110} p={s4}>Das Integral</Kicker>

      <Lead x={X} y={240} size={34} width={620} p={s1 * prog(t, T.zwei, 0.6)}>
        Konstant 20 m/s: ein Rechteck, 200 m.
      </Lead>
      <Lead x={X} y={350} size={34} width={620} p={s1 * prog(t, T.drei, 0.6)}>
        Gleichmäßig schneller: ein Dreieck, 100 m.
      </Lead>
      <Lead x={X} y={460} size={38} width={620} p={s1 * prog(t, T.krumm, 0.6)}>
        Gekrümmt: <Marker p={prog(t, T.krumm + 0.8, 0.6)}>keine Schulformel.</Marker>
      </Lead>

      <Lead x={X} y={240} size={34} width={620} p={s2 * prog(t, T.jedem, 0.6)} color={TEXT.secondary}>
        In jedem kurzen Stück ist die Geschwindigkeit fast konstant.
      </Lead>
      <Tex tex={String.raw`\text{Streifen} = \cS{f(x_k)} \cdot \cM{\Delta x}`} x={X} y={370} size={40} opacity={s2 * prog(t, T.jedem + 2.4, 0.6)} />
      <Lead x={X} y={480} size={32} width={620} p={s2 * prog(t, T.vier, 0.6)}>
        Linker Rand, unter der Kurve: 1,75 · 2,19 · 2,42
      </Lead>
      <Lead x={X} y={590} size={32} width={620} p={s2 * prog(t, T.rechts, 0.6)}>
        Rechter Rand, über der Kurve: 3,75 · 3,19
      </Lead>

      <Lead x={X} y={240} size={36} width={620} p={s3 * prog(t, T.schieb, 0.6)}>
        Die Lücke stapelt sich zu <Marker p={prog(t, T.saeule, 0.6)}>einer Säule.</Marker>
      </Lead>
      <Tex tex={String.raw`\cK{\text{Lücke}} = (f(2) - f(0)) \cdot \Delta x = 4\,\Delta x`} x={X} y={370} size={38} opacity={s3 * prog(t, T.saeule + 1.0, 0.6)} />
      <Lead x={X} y={470} size={34} width={620} p={s3 * prog(t, T.halb, 0.6)} color={TEXT.secondary}>
        Halbe Breite, halbe Lücke.
      </Lead>
      <Tex tex={String.raw`\text{Untersumme} \le \cY{\tfrac83} \le \text{Obersumme}`} x={X} y={580} size={40} opacity={s3 * prog(t, T.acht3, 0.6)} />

      <Tex tex={String.raw`\sum_{k} f(x_k)\,\Delta x \;\xrightarrow{\;n \to \infty\;}\; \cY{\int_0^2 x^2\,dx}`} x={X} y={240} size={42} opacity={s4 * prog(t, T.grenz, 0.6) * f4} />
      <Lead x={X} y={400} size={34} width={620} p={s4 * prog(t, T.zeichen, 0.6) * f4}>
        ∫ ist ein langgezogenes S <Marker p={prog(t, T.zeichen + 1.2, 0.6)}>für Summe.</Marker>
      </Lead>
      <Lead x={X} y={510} size={34} width={620} p={s4 * prog(t, T.dx, 0.6) * f4} color={TEXT.secondary}>
        dx erinnert an die Breite der Streifen, die gegen 0 geht.
      </Lead>
      <Takeaway x={X} y={340} width={620} size={34} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Das Integral ist kein neues Ding, sondern <Marker p={prog(t, T.schluss + 2.0, 0.7)}>der Grenzwert von Streifensummen.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Integralrechnung · Kapitel 1" title="Vom Tacho zur Strecke" size={110} lead={<>Fläche als <Marker p={prog(t, T.mark, 0.7)}>Grenzwert von Summen.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Streifen" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.krumm + 1.2} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.rechts + 0.8} src="sfx/click.wav" vol={0.08} />
      <Sfx at={T.schieb + 0.6} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.acht3 + 0.3} src="sfx/lock.wav" vol={0.08} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
