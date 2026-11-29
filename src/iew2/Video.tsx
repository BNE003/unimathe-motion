// EW-V2 „Wo A − λI zusammenklappt“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {de, det} from '../ima/kit2d';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {shifted} from './math';
import {drawScene, graphOn, gx, gy, W2} from './scene';
import {CLIPS, lamAt, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIEW2: React.FC = () => {
  useTexFonts();
  const t = useT();
  const l = lamAt(t);
  const M = shifted(l);
  const d = det(M);
  const g = graphOn(t);
  const s1 = life(t, T.auge, T.schauen, 0.6, 0.5);
  const s2 = life(t, T.schauen, T.parabel, 0.6, 0.5);
  const s3 = life(t, T.parabel, OUTRO, 0.6, 0.4);
  const n2 = (x: number) => de(x, 2).replace('{,}00', '');
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1200, 560]} />
      <Canvas3D t={t} draw={drawScene} />
      {/* Beschriftung des Graphen */}
      <Tex tex={String.raw`\det(A - \lambda I)`} x={gx(0) + 14} y={gy(3.6) - 30} align={0} valign={0.5} size={32} opacity={g} />
      <Tex tex={String.raw`\lambda`} x={gx(4.4) + 4} y={gy(0) - 30} align={1} valign={0.5} size={36} opacity={g} />
      {[1, 2, 3, 4].map((k) => (
        <Tex key={k} tex={String(k)} x={gx(k)} y={gy(0) + 34} align={0.5} valign={0.5} size={30} opacity={0.8 * g} />
      ))}
      {[-1, 1, 2, 3].map((k) => (
        <Tex key={k} tex={k < 0 ? '-1' : String(k)} x={gx(0) - 16} y={gy(k)} align={1} valign={0.5} size={30} opacity={0.8 * g} />
      ))}

      <Kicker x={X} y={110} p={s1}>Eine Rechnung für die Suche</Kicker>
      <Kicker x={X} y={110} p={s2}>λ wächst</Kicker>
      <Kicker x={X} y={110} p={s3}>Das charakteristische Polynom</Kicker>

      <Tex tex={String.raw`A\,v = \lambda\, v`} x={X} y={240} size={58} opacity={s1 * prog(t, T.auge + 2.0, 0.6)} />
      <Tex tex={String.raw`A\,v - \lambda\, v = 0`} x={X} y={340} size={58} opacity={s1 * prog(t, T.bringt + 1.6, 0.6)} />
      <Tex tex={String.raw`(A - \lambda I)\, v = 0`} x={X} y={440} size={58} opacity={s1 * prog(t, T.steht, 0.6)} />
      <Lead x={X} y={530} size={38} width={640} p={s1 * prog(t, T.muss, 0.6)} color={TEXT.secondary}>
        Ein Pfeil v ≠ 0 wird auf 0 geschickt.
      </Lead>
      <Lead x={X} y={650} size={38} width={640} p={s1 * prog(t, T.quetscht, 0.6)} color={TEXT.secondary}>
        Das geht nur, wenn A − λI die Ebene zusammenquetscht.
      </Lead>
      <Tex tex={String.raw`\det(A - \lambda I) = 0`} x={X} y={790} size={62} opacity={s1 * prog(t, T.detNull, 0.6)} />

      <Tex tex={String.raw`\cY{\lambda = ${n2(l)}}`} x={X} y={240} size={70} opacity={s2} />
      <Tex tex={String.raw`A - \lambda I = \begin{pmatrix} ${n2(2 - l)} & 1 \\ 1 & ${n2(2 - l)} \end{pmatrix}`} x={X} y={370} size={44} opacity={s2 * prog(t, T.links, 0.6)} />
      <Tex tex={String.raw`\det(A - \lambda I) = ${d < 0 ? String.raw`\cK{${n2(d)}}` : n2(d)}`} x={X} y={480} size={44} opacity={s2 * prog(t, T.rechts, 0.6)} />
      <Tex tex={String.raw`\cM{\lambda = 1:}\ \text{eine Gerade},\ (-1,\,1) \mapsto 0`} x={X} y={590} size={36} opacity={s2 * prog(t, T.richtung, 0.6)} />
      <Tex tex={String.raw`\cK{\lambda = 2:}\ \text{Spiegelung},\ \det = -1`} x={X} y={660} size={36} opacity={s2 * prog(t, T.zwei + 0.6, 0.6)} />
      <Tex tex={String.raw`\cS{\lambda = 3:}\ \text{eine Gerade},\ (1,\,1) \mapsto 0`} x={X} y={730} size={36} opacity={s2 * prog(t, T.diesmal, 0.6)} />

      <Tex tex={String.raw`\chi_A(\lambda) = \lambda^2 - 4\lambda + 3`} x={X} y={250} size={54} opacity={s3 * prog(t, T.polynom - 0.6, 0.6)} />
      <Tex tex={String.raw`= (\lambda - \cM{1})(\lambda - \cS{3})`} x={X + 40} y={350} size={54} opacity={s3 * prog(t, T.nullst, 0.6)} />
      <Lead x={X} y={450} size={40} width={600} p={s3 * prog(t, T.nullst + 1.0, 0.6)}>
        Nullstellen = <Marker p={prog(t, T.nullst + 1.6, 0.7)}>Eigenwerte</Marker>
      </Lead>
      <Takeaway x={X} y={570} width={600} size={38} p={clamp((t - T.kern) / 1.2) * (1 - prog(t, OUTRO, 0.4))}>
        Was A − λI dort auf 0 schickt, der <Marker p={prog(t, T.kern + 2.0, 0.7)}>Kern</Marker>, sind die Eigenvektoren.
      </Takeaway>

      <TitleLayer t={t} T={T} origin={[W2.ox, W2.oy]} step={W2.u} kicker="Eigenwerte · Kapitel 3" title="Wo A − λI zusammenklappt" size={116} lead={<>Determinante null, <Marker p={prog(t, T.mark, 0.7)}>Eigenvektor gefunden.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[W2.ox, W2.oy]} step={W2.u} title="Das Polynom ausrechnen" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.detNull} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.eins + 0.4} src="sfx/collapse.wav" vol={0.1} />
      <Sfx at={T.drei + 0.6} src="sfx/collapse.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
