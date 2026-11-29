// EW-V3 „Doppelt heißt nicht immer zwei“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {V3} from '../ds/canvas3d/camera';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {B, I3, lerp3, mul3} from './math';
import {a2D, a3D, camAt, drawScene, E1s, fan, k3, k5, kE, V5s, W3} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIEW3: React.FC = () => {
  useTexFonts();
  const t = useT();
  const cam = camAt(t);
  const a3 = a3D(t);
  const a2 = a2D(t);
  const lab = (s: string, p: V3, op: number, size = 36) => {
    if (op <= 0.005) return null;
    const q = cam.p(p);
    return <Tex tex={s} x={q[0]} y={q[1]} align={0.5} valign={0.5} size={size} opacity={op} />;
  };
  const sc = (v: V3, k: number): V3 => [v[0] * k, v[1] * k, v[2] * k];
  const v5 = mul3(lerp3(I3, B, k5(t)), V5s);
  const be = mul3(lerp3(I3, B, kE(t)), E1s);
  const s1 = life(t, T.raum, T.fuenf, 0.6, 0.5);
  const s2 = life(t, T.fuenf, T.drei, 0.6, 0.5);
  const s3 = life(t, T.drei, T.gesetz, 0.6, 0.5);
  const s4 = life(t, T.gesetz, T.alg, 0.6, 0.5);
  const s5 = life(t, T.alg, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 560]} />
      <Canvas3D t={t} draw={drawScene} />
      {lab(String.raw`\cK{(1,\,2,\,1)}`, sc(V5s, 1.0 + 4 * k5(t) + 0.55), a3 * life(t, T.fuenf + 0.6, T.drei + 0.4, 0.6, 0.6), 34)}
      {lab(String.raw`e_1`, [1.25, -0.15, 0], a3 * life(t, T.ausser + 0.3, T.drei, 0.6, 0.6), 36)}
      {lab(String.raw`\cY{B\,e_1}`, [be[0] * 1.08 + 0.15, be[1] * 1.08, be[2] * 1.08 + 0.25], a3 * life(t, T.ausser + 1.4, T.drei, 0.6, 0.6), 36)}
      {lab(String.raw`\cM{E_3}`, [-1.8, -2.2, 1.8], a3 * prog(t, T.eigenraum, 0.6), 44)}
      {lab(String.raw`\cM{\times 3}`, sc(fan(1), (1 + 2 * k3(t)) * 1.18), a3 * prog(t, T.jeder + 2.2, 0.6), 36)}

      <Kicker x={X} y={110} p={s1}>Ein doppelter Eigenwert</Kicker>
      <Kicker x={X} y={110} p={s2}>Eigenwert 5</Kicker>
      <Kicker x={X} y={110} p={s3}>Eigenwert 3</Kicker>
      <Kicker x={X} y={110} p={s4}>Scherung</Kicker>
      <Kicker x={X} y={110} p={s5}>Zwei Vielfachheiten</Kicker>

      <Tex tex={String.raw`B = \begin{pmatrix} 4 & 0 & 1 \\ 2 & 3 & 2 \\ 1 & 0 & 4 \end{pmatrix}`} x={X} y={270} size={54} opacity={s1 * prog(t, T.raum, 0.6)} />
      <Tex tex={String.raw`\chi_B(\lambda) = (\cM{3} - \lambda)^2\,(\cK{5} - \lambda)`} x={X} y={430} size={50} opacity={s1 * prog(t, T.raum + 2.0, 0.6)} />
      <Lead x={X} y={520} size={38} width={720} p={s1 * prog(t, T.einfach, 0.6)} color={TEXT.secondary}>
        5 ist einfach, 3 kommt doppelt vor.
      </Lead>
      <Lead x={X} y={600} size={42} width={720} p={s1 * prog(t, T.doppeltQ, 0.6)}>
        Was heißt <Marker p={prog(t, T.doppeltQ + 0.5, 0.6)}>doppelt?</Marker>
      </Lead>

      <Tex tex={String.raw`B\begin{pmatrix} 1 \\ 2 \\ 1 \end{pmatrix} = \begin{pmatrix} 5 \\ 10 \\ 5 \end{pmatrix} = \cK{5}\begin{pmatrix} 1 \\ 2 \\ 1 \end{pmatrix}`} x={X} y={290} size={46} opacity={s2 * prog(t, T.streckt, 0.6)} />
      <Tex tex={String.raw`B\,e_1 = \begin{pmatrix} 4 \\ 2 \\ 1 \end{pmatrix}`} x={X} y={520} size={46} opacity={s2 * prog(t, T.ausser + 1.2, 0.6)} />
      <Lead x={X} y={640} size={38} width={720} p={s2 * prog(t, T.ausser + 2.2, 0.6)} color={TEXT.secondary}>
        Kein Vielfaches von e₁: Der Pfeil kippt weg.
      </Lead>

      <Tex tex={String.raw`B\begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix} = \cM{3}\begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}`} x={X} y={270} size={44} opacity={s3 * prog(t, T.ebene, 0.6)} />
      <Tex tex={String.raw`B\begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix} = \cM{3}\begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix}`} x={X} y={470} size={44} opacity={s3 * prog(t, T.ebene + 1.0, 0.6)} />
      <Lead x={X} y={600} size={38} width={760} p={s3 * prog(t, T.jeder, 0.6)} color={TEXT.secondary}>
        Die ganze Ebene x + z = 0 wird verdreifacht.
      </Lead>
      <Tex tex={String.raw`\dim \cM{E_3} = 2`} x={X} y={730} size={50} opacity={s3 * prog(t, T.eigenraum, 0.6)} />
      <Tex tex={String.raw`\mu_a(3) = 2, \quad \mu_g(3) = 2`} x={X} y={830} size={46} opacity={s3 * prog(t, T.man + 0.6, 0.6)} />

      <Tex tex={String.raw`C = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}, \quad \chi_C(\lambda) = (1 - \lambda)^2`} x={X} y={260} size={44} opacity={s4 * prog(t, T.scherung, 0.6)} />
      <Lead x={X} y={380} size={38} width={760} p={s4 * prog(t, T.nur, 0.6)} color={TEXT.secondary}>
        Nur die x-Achse bleibt liegen.
      </Lead>
      <Tex tex={String.raw`\mu_a(1) = 2, \quad \mu_g(1) = \cK{1}`} x={X} y={500} size={46} opacity={s4 * prog(t, T.jede + 1.0, 0.6)} />
      <Tex tex={String.raw`I:\ \ \chi_I(\lambda) = (1 - \lambda)^2`} x={X} y={640} size={44} opacity={s4 * prog(t, T.einheit, 0.6)} />
      <Tex tex={String.raw`\text{jede Richtung bleibt:}\ \ \mu_g(1) = 2`} x={X} y={730} size={40} opacity={s4 * prog(t, T.einheit + 1.4, 0.6)} />

      <Tex
        tex={String.raw`\begin{array}{lcc} & \mu_a & \mu_g \\[4pt] B,\ \lambda = 3 & 2 & 2 \\ C,\ \lambda = 1 & 2 & \cK{1} \\ I,\ \lambda = 1 & 2 & 2 \end{array}`}
        x={X}
        y={300}
        size={44}
        opacity={s5 * prog(t, T.alg, 0.6)}
      />
      <Tex tex={String.raw`\mu_a\text{: wie oft im Polynom}`} x={X} y={490} size={40} opacity={s5 * prog(t, T.alg + 0.8, 0.6)} />
      <Tex tex={String.raw`\mu_g = \dim E_\lambda\text{: bleibende Richtungen}`} x={X} y={560} size={40} opacity={s5 * prog(t, T.geo, 0.6)} />
      <Takeaway x={X} y={660} width={740} size={40} p={clamp((t - T.klein) / 1.2) * (1 - prog(t, OUTRO, 0.4))}>
        Die geometrische Vielfachheit ist <Marker p={prog(t, T.klein + 0.8, 0.7)}>höchstens so groß</Marker> wie die algebraische.
      </Takeaway>

      <TitleLayer t={t} T={T} origin={[1330, 610]} step={112} kicker="Eigenwerte · Kapitel 6" title="Doppelt heißt nicht immer zwei" size={110} lead={<>Algebraische und <Marker p={prog(t, T.mark, 0.7)}>geometrische Vielfachheit.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[W3.ox, W3.oy]} step={W3.u / 2} title="Die Scherung im Detail" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.streckt + 2.4} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.jeder + 2.6} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.gesetz} src="sfx/whoosh.wav" vol={0.08} />
      <Sfx at={T.klein + 0.8} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
