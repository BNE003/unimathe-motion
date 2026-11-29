// DE-V1 „Der Flächenfaktor“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {de, mul, P2, px} from '../ima/kit2d';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {detAB} from './math';
import {bNow, drawScene, Mt, W1} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIDE1: React.FC = () => {
  useTexFonts();
  const t = useT();
  const M = Mt(t);
  const at = (p: P2) => px(W1, p);
  const tex = (s: string, p: P2, op: number, size = 38, dx = 0, dy = 0) =>
    op > 0.005 && <Tex tex={s} x={at(p)[0] + dx} y={at(p)[1] + dy} align={0.5} valign={0.5} size={size} opacity={op} />;
  const d = detAB(bNow(t));
  const s12 = life(t, T.matrix, T.dreh, 0.6, 0.5);
  const s34 = life(t, T.dreh, T.nullDet, 0.6, 0.5);
  const s5 = life(t, T.nullDet, T.betrag, 0.6, 0.5);
  const centre = mul(M, [0.5, 0.5]);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1150, 560]} />
      <Canvas3D t={t} draw={drawScene} />
      {tex('5', centre, life(t, T.flaeche + 1.2, T.dreh, 0.5, 0.4), 50)}
      {[
        [2, 1],
        [-1, 1],
        [1, -2],
      ].map(([i, j], k) => (
        <React.Fragment key={k}>{tex(String.raw`\cM{5}`, mul(M, [i + 0.5, j + 0.5]), life(t, T.kaestchen + 0.8 + k * 0.3, T.dreh, 0.4, 0.4), 40)}</React.Fragment>
      ))}
      {tex(String.raw`\cL{3 \to 15}`, mul(M, [-1.4, 0]), life(t, T.figur + 1.6, T.dreh, 0.5, 0.4), 40)}
      {tex(String.raw`\det = ${de(d)}`, centre, s34 * (Math.abs(d) > 0.5 ? 1 : 0.6), 42, 0, 0)}

      <Kicker x={X} y={110} p={s12}>Flächenfaktor</Kicker>
      <Kicker x={X} y={110} p={s34}>Vorzeichen</Kicker>
      <Kicker x={X} y={110} p={s5}>Determinante null</Kicker>

      <Tex tex={String.raw`A = \begin{pmatrix} \cS{3} & \cK{1} \\ \cS{1} & \cK{2} \end{pmatrix}`} x={X} y={260} size={56} opacity={s12 * prog(t, T.matrix, 0.6)} />
      <Tex tex={String.raw`\det A = 3 \cdot 2 - 1 \cdot 1 = 5`} x={X} y={390} size={52} opacity={s12 * prog(t, T.flaeche, 0.6)} />
      <Lead x={X} y={460} size={38} width={800} p={s12 * prog(t, T.kaestchen, 0.6)} color={TEXT.secondary}>
        Jedes Kästchen: Fläche 1 wird zu Fläche 5.
      </Lead>
      <Lead x={X} y={530} size={42} width={800} p={s12 * prog(t, T.faktor, 0.6)}>
        <Marker p={prog(t, T.faktor + 0.6, 0.7)}>|det A| ist der Flächenfaktor.</Marker>
      </Lead>
      <Tex tex={String.raw`\det(\cS{a},\, \cK{b}) = ${de(d)}`} x={X} y={260} size={60} opacity={s34} />
      <Lead x={X} y={360} size={38} width={800} p={s34 * prog(t, T.nullL, 0.6)} color={TEXT.secondary}>
        Spalten auf einer Geraden: Fläche 0.
      </Lead>
      <Lead x={X} y={420} size={38} width={800} p={s34 * prog(t, T.weiter + 1.0, 0.6)} color={MATH.coral.base}>
        Danach negativ.
      </Lead>
      <Lead x={X} y={520} size={40} width={800} p={s34 * prog(t, T.jetzt, 0.6)}>
        Minus heißt: <Marker p={prog(t, T.blatt, 0.7)}>Orientierung umgedreht.</Marker>
      </Lead>
      <Tex tex={String.raw`\det A = 0`} x={X} y={260} size={60} opacity={s5 * prog(t, T.nullDet, 0.6)} />
      <Lead x={X} y={360} size={38} width={800} p={s5 * prog(t, T.punkte, 0.6)} color={TEXT.secondary}>
        Alles liegt auf einer Geraden, Punkte fallen zusammen.
      </Lead>
      <Lead x={X} y={500} size={40} width={800} p={s5 * prog(t, T.umkehr, 0.6)}>
        Nicht invertierbar.
      </Lead>

      <Takeaway x={X} y={280} width={820} size={44} p={clamp((t - T.betrag) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        |det| ist der <Marker p={prog(t, T.betrag + 1.2, 0.7)}>Flächenfaktor</Marker>, das Vorzeichen die Orientierung, und det = 0 heißt nicht invertierbar.
      </Takeaway>

      <TitleLayer t={t} T={T} origin={[W1.ox, W1.oy]} step={W1.u} kicker="Determinanten · Kapitel 1" title="Der Flächenfaktor" lead={<>Betrag, Vorzeichen und <Marker p={prog(t, T.mark, 0.7)}>die Null.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[W1.ox, W1.oy]} step={W1.u} title="Die Inverse aus der Determinante" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.faktor + 0.6} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.blatt} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
