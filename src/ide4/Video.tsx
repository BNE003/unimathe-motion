// DE-V4 „Flächenfaktoren multiplizieren sich“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {det, mul, P2, px} from '../ima/kit2d';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {drawScene, Mt, W4} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const frac = (v: number) => (Math.abs(v - 0.5) < 0.03 ? String.raw`\tfrac12` : Math.abs(v - Math.round(v)) < 0.03 ? String(Math.round(v)) : v.toFixed(1).replace('.', '{,}'));
export const VideoIDE4: React.FC = () => {
  useTexFonts();
  const t = useT();
  const M = Mt(t);
  const at = (p: P2) => px(W4, p);
  const c = at(mul(M, [0.5, 0.5]));
  const sk = at(mul(M, [-0.5, 3]));
  const s13 = life(t, T.zwei, T.mehr, 0.6, 0.5);
  const s45 = life(t, T.mehr, T.gitter, 0.6, 0.5);
  const s6 = life(t, T.gitter, T.merke, 0.6, 0.5);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1250, 560]} />
      <Canvas3D t={t} draw={drawScene} />
      <Tex tex={frac(det(M))} x={c[0]} y={c[1]} align={0.5} valign={0.5} size={46} opacity={prog(t, T.bQ, 0.6)} />
      {life(t, T.gitter + 1.2, T.merke + 2, 0.6, 0.6) > 0.01 && <Tex tex={String.raw`\cM{${frac(det(M))}}`} x={sk[0]} y={sk[1]} align={0.5} valign={0.5} size={42} opacity={life(t, T.gitter + 1.2, T.merke + 2, 0.6, 0.6)} />}

      <Kicker x={X} y={110} p={s13}>Erst B, dann A</Kicker>
      <Kicker x={X} y={110} p={s45}>Folgerungen</Kicker>
      <Kicker x={X} y={110} p={s6}>Unabhängig vom Gitter</Kicker>
      <Tex tex={String.raw`B = \begin{pmatrix} 1 & 0 \\ 1 & 3 \end{pmatrix},\ \det B = 3`} x={X} y={250} size={46} opacity={s13 * prog(t, T.zwei, 0.6)} />
      <Tex tex={String.raw`A = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix},\ \det A = 2`} x={X} y={400} size={46} opacity={s13 * prog(t, T.zwei + 2, 0.6)} />
      <Tex tex={String.raw`\det(AB) = \det A \cdot \det B = 2 \cdot 3 = \cM{6}`} x={X} y={540} size={46} opacity={s13 * prog(t, T.formel, 0.6)} />
      <Lead x={X} y={610} size={38} width={800} p={s13 * prog(t, T.egal, 0.6)} color={TEXT.secondary}>
        Flächenfaktoren werden multipliziert.
      </Lead>
      <Tex tex={String.raw`\det(A^{-1}) = \frac{1}{\det A} = \tfrac12`} x={X} y={270} size={50} opacity={s45 * prog(t, T.halb, 0.6)} />
      <Tex tex={String.raw`\det(2A) = 2^2 \cdot \det A`} x={X} y={420} size={50} opacity={s45 * prog(t, T.regel, 0.6)} />
      <Lead x={X} y={490} size={38} width={800} p={s45 * prog(t, T.vier, 0.6)}>
        Doppelt so breit und doppelt so hoch: <Marker p={prog(t, T.vier + 0.6, 0.7)}>Fläche mal 4.</Marker>
      </Lead>
      <Tex tex={String.raw`\det(T^{-1} A T) = \det A`} x={X} y={270} size={50} opacity={s6 * prog(t, T.basis, 0.6)} />
      <Lead x={X} y={360} size={38} width={800} p={s6 * prog(t, T.gitter + 1, 0.6)} color={TEXT.secondary}>
        Auch das schräge Kästchen wird doppelt so groß.
      </Lead>
      <Takeaway x={X} y={280} width={820} size={44} p={clamp((t - T.merke) / 1.3) * (1 - prog(t, OUTRO, 0.4))}>
        det(AB) = det A · det B. Aber <Marker p={prog(t, T.summen, 0.7)}>det(A + B) ≠ det A + det B.</Marker>
      </Takeaway>
      <TitleLayer t={t} T={T} origin={[W4.ox, W4.oy]} step={W4.u} kicker="Determinanten · Kapitel 4" title="Faktoren multiplizieren sich" size={116} lead={<>det(AB) = <Marker p={prog(t, T.mark, 0.7)}>det A · det B.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[W4.ox, W4.oy]} step={W4.u} title="Rechenregeln und Invertierbarkeit" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.ende} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.vier + 0.6} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
