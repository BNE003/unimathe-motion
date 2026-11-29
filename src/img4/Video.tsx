// MG-V4 „Zeilen zählen“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
const ORIGIN: [number, number] = [1360, 600];
const YES = String.raw`\cM{\checkmark}`;
const NO = String.raw`\cK{\times}`;
export const VideoIMG4: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.spalte, T.parabel, 0.6, 0.5);
  const s2 = life(t, T.parabel, T.beweis, 0.6, 0.5);
  const s3 = life(t, T.beweis, T.spiegel, 0.6, 0.5);
  const s4 = life(t, T.spiegel, OUTRO, 0.6, 0.4);
  const rows: [string, number, [string, string]][] = [
    [String.raw`f_1\colon \mathbb{R} \to \mathbb{R}`, T.weder, [NO, NO]],
    [String.raw`f_2\colon \mathbb{R} \to [0, \infty)`, T.leeren + 2.0, [NO, YES]],
    [String.raw`f_3\colon [0, \infty) \to [0, \infty)`, T.genau + 2.0, [YES, YES]],
  ];
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1360, 580]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Zeilen zählen</Kicker>
      <Kicker x={X} y={110} p={s2}>Dieselbe Formel, drei Fenster</Kicker>
      <Kicker x={X} y={110} p={s3}>Beweise im Gitter</Kicker>
      <Kicker x={X} y={110} p={s4}>Umkehren</Kicker>

      <Lead x={X} y={210} size={38} width={740} p={s1 * prog(t, T.spalte, 0.6)} color={TEXT.secondary}>
        Spalten: genau ein Punkt. Jetzt zählen wir die Zeilen.
      </Lead>
      <Lead x={X} y={320} size={38} width={740} p={s1 * prog(t, T.zwei + 0.4, 0.6)} color={MATH.coral.base}>
        Zwei Punkte in einer Zeile: zwei Elemente, ein Ziel.
      </Lead>
      <Lead x={X} y={460} size={36} width={780} p={s1 * prog(t, T.inj, 0.6)}>
        <Marker p={prog(t, T.inj + 2.4, 0.6)}>injektiv:</Marker> höchstens ein Punkt pro Zeile
      </Lead>
      <Lead x={X} y={550} size={36} width={780} p={s1 * prog(t, T.surj, 0.6)}>
        <Marker p={prog(t, T.surj + 2.6, 0.6)}>surjektiv:</Marker> mindestens ein Punkt pro Zeile
      </Lead>
      <Lead x={X} y={640} size={36} width={780} p={s1 * prog(t, T.bij, 0.6)}>
        <Marker p={prog(t, T.bij + 2.0, 0.6)}>bijektiv:</Marker> genau ein Punkt pro Zeile
      </Lead>

      <Tex tex={String.raw`\text{injektiv}`} x={X + 500} y={230} size={30} align={0.5} color={TEXT.secondary} opacity={s2 * prog(t, T.parabel + 0.4, 0.6)} />
      <Tex tex={String.raw`\text{surjektiv}`} x={X + 660} y={230} size={30} align={0.5} color={TEXT.secondary} opacity={s2 * prog(t, T.parabel + 0.4, 0.6)} />
      {rows.map(([f, at, [i, s]], k) => (
        <React.Fragment key={k}>
          <Tex tex={f} x={X} y={310 + k * 90} size={40} opacity={s2 * prog(t, k === 0 ? T.parabel + 0.6 : k === 1 ? T.ziel : T.defi, 0.6)} />
          <Tex tex={i} x={X + 500} y={310 + k * 90} size={46} align={0.5} opacity={s2 * prog(t, at, 0.5)} />
          <Tex tex={s} x={X + 660} y={310 + k * 90} size={46} align={0.5} opacity={s2 * prog(t, at + 0.4, 0.5)} />
        </React.Fragment>
      ))}
      <Lead x={X} y={590} size={36} width={740} p={s2 * life(t, T.hoehe1, T.fenster, 0.6, 0.4)} color={TEXT.secondary}>
        Höhe 1: zwei Punkte. Höhe −1: keiner.
      </Lead>
      <Lead x={X} y={590} size={36} width={740} p={s2 * life(t, T.fenster, T.formel, 0.6, 0.4)} color={TEXT.secondary}>
        Nur das Fenster ändert sich, die Formel bleibt x².
      </Lead>
      <Lead x={X} y={590} size={40} width={740} p={s2 * prog(t, T.formel, 0.6)}>
        Dieselbe Formel, aber <Marker p={prog(t, T.formel + 1.2, 0.6)}>eine andere Abbildung.</Marker>
      </Lead>

      <Lead x={X} y={210} size={40} width={760} p={s3 * prog(t, T.beweis + 0.6, 0.6)}>
        Injektiv: gleiche Zeile ⇒ <Marker p={prog(t, T.injz + 2.6, 0.6)}>gleiche Spalte.</Marker>
      </Lead>
      <Tex tex={String.raw`f(x_1) = f(x_2) \;\Longrightarrow\; x_1 = x_2`} x={X} y={340} size={50} opacity={s3 * prog(t, T.aus, 0.6)} />
      <Lead x={X} y={460} size={40} width={760} p={s3 * prog(t, T.surjz, 0.6)}>
        Surjektiv: zu jeder Zeile <Marker p={prog(t, T.surjz + 2.0, 0.6)}>einen Punkt finden.</Marker>
      </Lead>
      <Tex tex={String.raw`2x + 3 = y \iff x = \frac{y - 3}{2}`} x={X} y={620} size={50} opacity={s3 * prog(t, T.zweix + 0.6, 0.6)} />
      <Tex tex={String.raw`\cL{y = 1}: \quad x = \frac{1 - 3}{2} = \cY{-1}`} x={X} y={740} size={42} opacity={s3 * prog(t, T.zweix + 2.2, 0.6)} />

      <Lead x={X} y={210} size={40} width={760} p={s4 * prog(t, T.spiegel, 0.6)}>
        Spiegeln an der Diagonalen: <Marker p={prog(t, T.werden, 0.6)}>Zeilen werden Spalten.</Marker>
      </Lead>
      <Lead x={X} y={350} size={36} width={740} p={s4 * prog(t, T.nur, 0.6)} color={TEXT.secondary}>
        Eine Abbildung entsteht nur, wenn vorher jede Zeile genau einen Punkt hatte.
      </Lead>
      <Lead x={X} y={460} size={34} width={740} p={s4 * life(t, T.nur + 2.6, T.umkehr + 0.6, 0.6, 0.5)} color={MATH.coral.base}>
        Ganze Parabel gespiegelt: über 1 zwei Punkte.
      </Lead>
      <Takeaway x={X} y={560} width={740} size={48} p={clamp((t - T.umkehr) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Umkehrbar <Marker p={prog(t, T.umkehr + 1.0, 0.7)}>⇔ bijektiv.</Marker>
      </Takeaway>
      <Tex tex={String.raw`f_3^{-1}(y) = \cY{\sqrt{y}}`} x={X} y={800} size={50} opacity={s4 * prog(t, T.wurzel, 0.6)} />

      <TitleLayer t={t} T={T} origin={ORIGIN} step={60} kicker="Mengen und Abbildungen · Kapitel 6" title="Zeilen zählen" size={130} lead={<>Injektiv, surjektiv, <Marker p={prog(t, T.mark, 0.7)}>bijektiv.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={ORIGIN} step={60} title="Injektiv, surjektiv, bijektiv" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.zwei + 0.4} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.hoehe1 + 0.6} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.ziel + 0.4} src="sfx/click.wav" vol={0.1} />
      <Sfx at={T.defi + 0.4} src="sfx/click.wav" vol={0.1} />
      <Sfx at={T.genau + 2.0} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.werden} src="sfx/swell.wav" vol={0.08} />
      <Sfx at={T.umkehr} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
