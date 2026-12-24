// MA-V1 „Zwei Bilder einer Gleichung“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {bump, clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex, TexMorph} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {add, de, L2, P2, px, sc} from '../ima/kit2d';
import {Lab, OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {A1, A2, B, X0} from './math';
import {chain, dep, drawScene, LEFT, probe, RIGHT, rightA} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;

const F = {
  sys: String.raw`\k{a}{\cW{2x_1 + x_2 = 5}} \k{b}{\qquad \cL{x_1 + 3x_2 = 7}}`,
  rows: String.raw`\k{a}{\cW{2 \cdot 1 + 1 = 3}} \k{b}{\qquad \cL{1 + 3 \cdot 1 = 4}}`,
  ax: String.raw`A\,x = \cM{(3,\,4)} \;\neq\; \cM{(5,\,7)} = \cM{b}`,
  mat: String.raw`\begin{pmatrix} \cS{2} & \cK{1} \\ \cS{1} & \cK{3} \end{pmatrix}\begin{pmatrix} x_1 \\ x_2 \end{pmatrix}`,
  cols: String.raw`x_1 \cS{\begin{pmatrix} 2 \\ 1 \end{pmatrix}} + x_2 \cK{\begin{pmatrix} 1 \\ 3 \end{pmatrix}}`,
  goal: String.raw`x_1\,\cS{a_1} + x_2\,\cK{a_2} = \cM{b}`,
  hit: String.raw`1.6\,\cS{a_1} + 1.8\,\cK{a_2} = \cM{(5,\,7)}`,
  solv: String.raw`A x = \cM{b} \text{ solvable} \iff \cM{b} \in \operatorname{span}(\cS{a_1},\,\cK{a_2})`,
};

export const VideoIMA1: React.FC = () => {
  useTexFonts();
  const t = useT();
  const x = probe(t);
  const L = (p: P2) => px(LEFT, p);
  const R = (p: P2) => px(RIGHT, p);
  const tex = (s: string, at: P2, op: number, size = 40, dx = 0, dy = 0, align = 0.5) =>
    op > 0.005 && <Tex tex={s} x={at[0] + dx} y={at[1] + dy} align={align} valign={0.5} size={size} opacity={op} />;

  const s12 = life(t, T.sys, T.spalten, 0.6, 0.5);
  const s34 = life(t, T.spalten, T.links, 0.6, 0.5);
  const s5 = life(t, T.links, T.frage, 0.6, 0.5);
  const s6 = life(t, T.frage, T.zwei, 0.6, 0.5);
  const s7 = life(t, T.zwei, OUTRO + 0.4, 0.6, 0.4);
  const ra = rightA(t);
  const ch = chain(t);
  const live = life(t, T.zweimal, T.links + 0.4, 0.5, 0.5);

  // Gewichte an den Pfeilen (rechts) und Koordinaten am Punkt (links)
  const w = ch > 0 ? x : X0;
  const a1end = sc(A1, 1 + (w[0] - 1) * ch);
  const a2end = add(a1end, sc(A2, 1 + (w[1] - 1) * ch));
  const pulse = 1 + 0.25 * bump(t, T.schnittP, 1.8);

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[960, 520]} />
      <Canvas3D t={t} draw={drawScene} />

      {/* Kopfzeilen der Hälften */}
      <Lab x={560} y={365} a={prog(t, T.reveal + 0.6, 0.6) * (1 - s7)} align={0} size={26}>
        Row picture
      </Lab>
      <Lab x={1190} y={330} a={ra * (1 - s7)} align={0} size={26}>
        Column picture
      </Lab>
      <Lab x={520} y={365} a={s7 * prog(t, T.zeilenweise, 0.6)} align={0} size={28} color={TEXT.primary}>
        Rows: intersection
      </Lab>
      <Lab x={1190} y={330} a={s7 * prog(t, T.spaltenweise, 0.6)} align={0} size={28} color={TEXT.primary}>
        Columns: building plan
      </Lab>

      {/* Achsen und Marken */}
      {tex('x_1', L([4.3, 0]), prog(t, T.reveal + 0.6, 0.6), 38, 10, 34)}
      {tex('x_2', L([0, 3.8]), prog(t, T.reveal + 0.6, 0.6), 38, -38, 6)}
      {[1, 2, 3].map((k) => (
        <React.Fragment key={k}>
          {tex(String(k), L([k, 0]), 0.6 * prog(t, T.reveal + 0.6, 0.6), 30, 0, 30)}
          {tex(String(k), L([0, k]), 0.6 * prog(t, T.reveal + 0.6, 0.6), 30, -26, 0)}
        </React.Fragment>
      ))}
      {tex('5', R([5, 0]), ra * life(t, T.stimmt, T.links + 0.5, 0.5, 0.5), 30, 0, 30)}
      {tex('7', R([0, 7]), ra * life(t, T.weiter, T.links + 0.5, 0.5, 0.5), 30, -26, 0)}
      {tex(String.raw`\cW{\mathrm{I}}`, L([0.85, 3.3]), prog(t, T.lineI + 0.8, 0.6), 40, 30, 0)}
      {tex(String.raw`\cL{\mathrm{II}}`, L([0.4, 2.2]), prog(t, T.lineII + 0.8, 0.6), 40, 0, -34)}

      {/* Beschriftungen rechts */}
      {tex(String.raw`\cS{a_1}`, R(A1), ra * life(t, T.sp1 + 0.6, T.anhaengen, 0.5, 0.5), 40, 30, 22)}
      {tex(String.raw`\cK{a_2}`, R(A2), ra * life(t, T.sp2 + 0.6, T.anhaengen, 0.5, 0.5), 40, -34, 0)}
      {tex(String.raw`\cM{b = (5,\,7)}`, R(B), ra * life(t, T.spalten + 0.8, T.frage, 0.5, 0.5), 38, 110, -12)}
      {tex(String.raw`\cM{(3,\,4)}`, R([3, 4]), life(t, T.spitze + 0.3, T.zweimal, 0.5, 0.4), 38, 64, 8)}

      {/* Live-Gewichte und Koordinaten */}
      {live > 0 && (
        <>
          {tex(String.raw`\cS{${de(w[0])}}`, R(L2([0, 0], a1end, 0.55)), live, 36, 26, 26, 0)}
          {tex(String.raw`\cK{${de(w[1])}}`, R(L2(a1end, a2end, 0.5)), live, 36, -26, 0, 1)}
          {tex(String.raw`(${de(x[0])},\ ${de(x[1])})`, L(x), live * pulse, 36, 26, -32, 0)}
        </>
      )}

      {/* Kapitelzeile */}
      <Kicker x={X} y={110} p={s12}>Row picture</Kicker>
      <Kicker x={X} y={110} p={s34}>Column picture</Kicker>
      <Kicker x={X} y={110} p={s5}>The same numbers</Kicker>
      <Kicker x={X} y={110} p={s6}>When is it solvable?</Kicker>

      {/* S1/S2 */}
      <Tex tex={F.sys} x={X} y={195} size={52} opacity={s12} keys={{a: {opacity: prog(t, T.sys, 0.6)}, b: {opacity: prog(t, T.sys + 2.4, 0.6)}}} />
      <Tex
        tex={F.rows}
        x={X}
        y={280}
        size={46}
        opacity={life(t, T.z1, T.ax34, 0.5, 0.4)}
        keys={{a: {opacity: prog(t, T.z1 + 0.6, 0.6)}, b: {opacity: prog(t, T.z2 + 0.6, 0.6)}}}
      />
      <Tex tex={F.ax} x={X} y={280} size={46} opacity={life(t, T.ax34 + 0.3, T.spalten, 0.5, 0.5)} />

      {/* S3/S4 */}
      <TexMorph from={F.mat} to={F.cols} p={prog(t, T.komb, 1.6, (k) => k)} x={X} y={205} size={46} opacity={s34 * (1 - prog(t, T.gesucht, 0.5))} />
      <Tex tex={F.goal} x={X} y={200} size={52} opacity={s34 * prog(t, T.gesucht, 0.6) * (1 - prog(t, T.treffer + 1.0, 0.5))} />
      <Tex tex={F.hit} x={X} y={200} size={52} opacity={life(t, T.treffer + 1.0, T.links, 0.5, 0.5)} />
      <Lead x={X + 980} y={150} size={34} width={760} p={life(t, T.linkomb, T.gesucht, 0.6, 0.5)}>
        A linear combination of the columns
      </Lead>

      {/* S5 */}
      <Lead x={X} y={175} size={46} width={1700} p={s5 * prog(t, T.dieselben, 0.6)}>
        <Marker p={prog(t, T.dieselben + 0.3, 0.7)}>The same two numbers</Marker> solve both pictures.
      </Lead>
      <Lead x={X + 20} y={262} size={34} width={760} p={s5 * prog(t, T.zeilenbild, 0.6)} color={TEXT.secondary}>
        Coordinates of the intersection
      </Lead>
      <Lead x={1050} y={262} size={34} width={760} p={s5 * prog(t, T.spaltenbild, 0.6)} color={TEXT.secondary}>
        Weights of the columns
      </Lead>

      {/* S6 */}
      <Tex tex={F.solv} x={X} y={200} size={50} opacity={s6 * prog(t, T.bauen, 0.6)} />
      <Lead x={X} y={268} size={36} width={1500} p={s6 * life(t, T.ganze, T.dieselbeR, 0.6, 0.5)} color={TEXT.secondary}>
        Here <span style={{color: MATH.sky.base}}>a₁</span> and <span style={{color: MATH.coral.base}}>a₂</span> span the whole plane: every b can be reached.
      </Lead>
      <Lead x={X} y={268} size={36} width={1500} p={s6 * prog(t, T.dieselbeR, 0.6)} color={TEXT.secondary}>
        If both columns point in the same direction, only a line remains.
      </Lead>

      {/* S7 */}
      <Takeaway x={X} y={130} width={1720} size={40} p={clamp((t - T.zeilenweise) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Row by row, Ax = b is a system of equations; column by column, a{' '}
        <Marker p={prog(t, T.spaltenweise + 0.6, 0.7)}>building plan</Marker>.
      </Takeaway>

      <TitleLayer
        t={t}
        T={T}
        origin={[LEFT.ox, LEFT.oy]}
        step={LEFT.u}
        kicker="Matrices · Chapter 3"
        title="Two pictures of one equation"
        lead={
          <>
            Rows or columns: <Marker p={prog(t, T.mark, 0.7)}>the same solution.</Marker>
          </>
        }
      />
      <OutroLayer t={t} at={OUTRO} origin={[LEFT.ox, LEFT.oy]} step={LEFT.u} title="What happens to all x?" />

      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.treffer + 0.9} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.dieselben + 0.3} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
      {void dep}
    </AbsoluteFill>
  );
};
