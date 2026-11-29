// EW-V4 „Übersetzen, strecken, zurück“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {P2, px} from '../ima/kit2d';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {drawScene, winAt} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIEW4: React.FC = () => {
  useTexFonts();
  const t = useT();
  const w = winAt(t);
  const tex = (s: string, p: P2, op: number, size = 34, dx = 0, dy = 0, align = 0.5) => {
    if (op <= 0.005) return null;
    const q = px(w, p);
    return <Tex tex={s} x={q[0] + dx} y={q[1] + dy} align={align} valign={0.5} size={size} opacity={op} />;
  };
  const on = prog(t, T.reveal, 0.8);
  const s1 = life(t, T.frage, T.wirkt, 0.6, 0.5);
  const s2 = life(t, T.wirkt, T.noch, 0.6, 0.5);
  const s3 = life(t, T.noch, T.matrizen, 0.6, 0.5);
  const s4 = life(t, T.matrizen, T.k10, 0.6, 0.5);
  const s5 = life(t, T.k10, OUTRO, 0.6, 0.4);
  const st = (at: number) => on * life(t, at, T.k10 + 0.6, 0.4, 0.6);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1250, 600]} />
      <Canvas3D t={t} draw={drawScene} />
      {tex('(2,\\,1)', [2, 1], st(T.zusammen + 0.6), 32, 22, 22, 0)}
      {tex('(5,\\,4)', [5, 4], st(T.noch + 1.6), 32, 22, 22, 0)}
      {tex('(14,\\,13)', [14, 13], st(T.noch + 3.1), 32, 22, 34, 0)}
      {tex(String.raw`\cS{\lambda = 3}`, [0, 0], on * prog(t, T.eigen + 0.6, 0.6), 36, 300, -190, 0)}
      {tex(String.raw`\cM{\lambda = 1}`, [0, 0], on * prog(t, T.eigen + 0.9, 0.6), 36, -330, -250, 0)}

      <Kicker x={X} y={110} p={s1}>1. Übersetzen</Kicker>
      <Kicker x={X} y={110} p={s2}>2. Strecken, 3. zurück</Kicker>
      <Kicker x={X} y={110} p={s3}>Immer wieder</Kicker>
      <Kicker x={X} y={110} p={s4}>In Matrizen</Kicker>
      <Kicker x={X} y={110} p={s5}>k = 10</Kicker>

      <Tex tex={String.raw`A^{10}\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \;?`} x={X} y={250} size={60} opacity={s1 * prog(t, T.frage, 0.6)} />
      <Lead x={X} y={380} size={38} width={700} p={s1 * prog(t, T.eigen, 0.6)} color={TEXT.secondary}>
        Die Eigenrichtungen kennen wir schon.
      </Lead>
      <Tex tex={String.raw`\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \cS{\tfrac12\begin{pmatrix} 1 \\ 1 \end{pmatrix}} \;\cM{-\;\tfrac12\begin{pmatrix} -1 \\ 1 \end{pmatrix}}`} x={X} y={530} size={48} opacity={s1 * prog(t, T.halb1, 0.6)} />
      <Tex tex={String.raw`\text{Eigenkoordinaten: } \big(\cS{\tfrac12},\ \cM{-\tfrac12}\big)`} x={X} y={680} size={42} opacity={s1 * prog(t, T.halb2 + 1.4, 0.6)} />

      <Tex tex={String.raw`\cS{\tfrac12\begin{pmatrix} 1 \\ 1 \end{pmatrix}} \;\xrightarrow{\ \cdot 3\ }\; \cS{\tfrac32\begin{pmatrix} 1 \\ 1 \end{pmatrix}}`} x={X} y={270} size={46} opacity={s2 * prog(t, T.dreifach, 0.6)} />
      <Tex tex={String.raw`\cM{-\tfrac12\begin{pmatrix} -1 \\ 1 \end{pmatrix}} \;\xrightarrow{\ \cdot 1\ }\; \cM{-\tfrac12\begin{pmatrix} -1 \\ 1 \end{pmatrix}}`} x={X} y={420} size={46} opacity={s2 * prog(t, T.dreifach + 2.0, 0.6)} />
      <Tex tex={String.raw`A\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \cY{\begin{pmatrix} 2 \\ 1 \end{pmatrix}}`} x={X} y={580} size={50} opacity={s2 * prog(t, T.zusammen, 0.6)} />
      <Lead x={X} y={690} size={38} width={700} p={s2 * prog(t, T.spalte, 0.6)} color={TEXT.secondary}>
        Genau die erste Spalte von A.
      </Lead>

      <Tex
        tex={String.raw`\begin{array}{c|c|c} k & \text{Eigenkoordinaten} & A^k \begin{pmatrix} 1 \\ 0 \end{pmatrix} \\[4pt] \hline 1 & (\cS{\tfrac32},\ \cM{-\tfrac12}) & (2,\,1) \\[2pt] 2 & (\cS{\tfrac92},\ \cM{-\tfrac12}) & (5,\,4) \\[2pt] 3 & (\cS{\tfrac{27}{2}},\ \cM{-\tfrac12}) & (14,\,13) \end{array}`}
        x={X}
        y={330}
        size={40}
        opacity={s3 * prog(t, T.noch + 0.4, 0.6)}
      />
      <Lead x={X} y={560} size={40} width={720} p={s3 * prog(t, T.dreht, 0.6)}>
        Der Pfeil dreht zur Richtung (1, 1): <Marker p={prog(t, T.groesst, 0.7)}>der größte Eigenwert setzt sich durch.</Marker>
      </Lead>

      <Tex tex={String.raw`A^k = \underbrace{P}_{\text{zurück}}\ \underbrace{D^k}_{\text{strecken}}\ \underbrace{P^{-1}}_{\text{übersetzen}}`} x={X} y={300} size={56} opacity={s4 * prog(t, T.pinv, 0.6)} />
      <Tex tex={String.raw`D^k = \begin{pmatrix} \cS{3^k} & 0 \\ 0 & \cM{1^k} \end{pmatrix}`} x={X} y={520} size={48} opacity={s4 * prog(t, T.dstreckt + 1.0, 0.6)} />
      <Tex tex={String.raw`P = \begin{pmatrix} \cS{1} & \cM{-1} \\ \cS{1} & \cM{1} \end{pmatrix}`} x={X} y={680} size={48} opacity={s4 * prog(t, T.pzur, 0.6)} />

      <Tex tex={String.raw`A^{10}\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \cY{\begin{pmatrix} 29525 \\ 29524 \end{pmatrix}}`} x={X} y={270} size={54} opacity={s5 * prog(t, T.k10 + 2.4, 0.6)} />
      <Lead x={X} y={420} size={38} width={700} p={s5 * prog(t, T.ohne, 0.6)} color={TEXT.secondary}>
        Ohne eine einzige Matrixmultiplikation.
      </Lead>
      <Takeaway x={X} y={540} width={720} size={40} p={clamp((t - T.diag) / 1.2) * (1 - prog(t, OUTRO, 0.4))}>
        Diagonalisieren heißt: die Richtungen finden, in denen A nur streckt. Dort werden Potenzen zu <Marker p={prog(t, T.dort + 1.0, 0.7)}>Zahlenpotenzen.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={[1180, 760]} step={118} kicker="Eigenwerte · Kapitel 7" title="Übersetzen, strecken, zurück" size={112} lead={<>Potenzen <Marker p={prog(t, T.mark, 0.7)}>ohne Multiplizieren.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[1180, 760]} step={118} title="Potenzen allgemein" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.zusammen + 0.4} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.noch + 1.4} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.noch + 2.9} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.k10 + 2.4} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
