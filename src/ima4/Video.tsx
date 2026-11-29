// MA-V4 „Rückwärts durch die Abbildung“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {add, col, mul, P2, px, sc, Win} from '../ima/kit2d';
import {Lab, OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {A, B, BOFF, BQ, PRE, SOL} from './math';
import {BIG, bPos, drawScene, INSET, MA, MQ, phaseA, phaseQ, s7, SMALL_A, SMALL_Q} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;

const F = {
  A: String.raw`A = \begin{pmatrix} \cS{2} & \cK{1} \\ \cS{1} & \cK{3} \end{pmatrix}`,
  ax: String.raw`A\,x = \cM{b} = \cM{(5,\,7)}`,
  grid: String.raw`\cM{b} = 1{,}6\,\cS{a_1} + 1{,}8\,\cK{a_2}`,
  inv: String.raw`A^{-1} = \tfrac15 \begin{pmatrix} 3 & -1 \\ -1 & 2 \end{pmatrix}`,
  sol: String.raw`x = A^{-1}\cM{b} = (1{,}6;\ 1{,}8)`,
  Q: String.raw`Q = \begin{pmatrix} \cS{1} & \cK{2} \\ \cS{2} & \cK{4} \end{pmatrix}`,
  none: String.raw`Q\,x = (5,\,7):\ \ \text{keine Lösung}`,
  many: String.raw`Q\,x = \cM{(2,\,4)}:\ \ x = (2,\,0) + t\,(-2,\,1)`,
  noInv: String.raw`Q \text{ hat keine Inverse}`,
  rank: String.raw`\operatorname{rang} Q = 1`,
};

export const VideoIMA4: React.FC = () => {
  useTexFonts();
  const t = useT();
  const at = (w: Win, p: P2) => px(w, p);
  const tex = (s: string, p: P2, op: number, size = 40, dx = 0, dy = 0, align = 0.5) =>
    op > 0.005 && <Tex tex={s} x={p[0] + dx} y={p[1] + dy} align={align} valign={0.5} size={size} opacity={op} />;
  const pa = phaseA(t);
  const pq = phaseQ(t);
  const p7 = s7(t);
  const MAt = MA(t);
  const MQt = MQ(t);

  const s12 = life(t, T.zurueck, T.rueck, 0.6, 0.5);
  const s3 = life(t, T.rueck, T.nicht, 0.6, 0.5);
  const s45 = life(t, T.nicht, T.rueckQ, 0.6, 0.5);
  const s6 = life(t, T.rueckQ, T.beiA, 0.6, 0.5);

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1300, 520]} />
      <Canvas3D t={t} draw={drawScene} />

      {/* Beschriftungen im großen Gitter, A-Phase */}
      {tex(String.raw`\cS{e_1}`, at(BIG, col(MAt, 0)), pa * life(t, T.reveal + 0.8, T.verformt, 0.5, 0.4), 40, 20, 30)}
      {tex(String.raw`\cK{e_2}`, at(BIG, col(MAt, 1)), pa * life(t, T.reveal + 0.8, T.verformt, 0.5, 0.4), 40, -34, 0)}
      {tex(String.raw`\cS{a_1}`, at(BIG, col(MAt, 0)), pa * (life(t, T.e1, T.stufen, 0.5, 0.4) + life(t, T.rueck + 0.4, T.zieht, 0.5, 0.4)), 40, 28, 26)}
      {tex(String.raw`\cK{a_2}`, at(BIG, col(MAt, 1)), pa * (life(t, T.e2, T.stufen, 0.5, 0.4) + life(t, T.rueck + 0.4, T.zieht, 0.5, 0.4)), 40, -36, 0)}
      {tex(String.raw`\cM{b = (5,\,7)}`, at(BIG, B), pa * life(t, T.welcher + 0.3, T.zieht, 0.5, 0.4), 38, 26, -30, 0)}
      {tex(String.raw`\cS{1{,}6}`, at(BIG, sc(col(A, 0), 0.8)), life(t, T.stufen + 1.0, T.rueck + 0.4, 0.5, 0.5), 36, 10, 34)}
      {tex(String.raw`\cK{1{,}8}`, at(BIG, add(sc(col(A, 0), SOL[0]), sc(col(A, 1), 0.9))), life(t, T.zweite + 1.0, T.rueck + 0.4, 0.5, 0.5), 36, 34, 0)}
      {tex(String.raw`(1{,}6;\ 1{,}8)`, at(BIG, bPos(t)), pa * life(t, T.ankommt + 1.0, T.nicht, 0.5, 0.5), 38, 26, 30, 0)}
      <Lab x={INSET.ox + 20} y={INSET.clip![1] + 10} a={life(t, T.dieselben, T.rueck + 0.8, 0.6, 0.6) + life(t, T.ankommt + 0.9, T.inverse + 0.4, 0.5, 0.6)} align={0} size={24}>
        Schnittpunkt aus Kapitel 3
      </Lab>

      {/* Q-Phase */}
      {tex(String.raw`\cS{(1,\,2)}`, at(BIG, [1, 2]), pq * life(t, T.qSp + 0.8, T.auf + 0.4, 0.5, 0.4), 36, 56, 14)}
      {tex(String.raw`\cK{(2,\,4)}`, at(BIG, [2, 4]), pq * life(t, T.qSp + 1.4, T.neben, 0.5, 0.4), 36, -60, -10)}
      {tex(String.raw`\cN{(5,\,7)}`, at(BIG, BOFF), life(t, T.neben + 0.3, T.auf, 0.5, 0.5), 38, 26, -30, 0)}
      {tex(String.raw`\cM{(2,\,4)}`, at(BIG, BQ), pq * prog(t, T.auf + 0.3, 0.5), 38, 26, -10, 0)}
      {PRE.map((p, i) => (
        <React.Fragment key={i}>{tex(i ? String.raw`\cK{(0,\,1)}` : String.raw`\cS{(2,\,0)}`, at(BIG, mul(MQt, p)), life(t, T.punkte + i * 0.9, T.unendlich, 0.5, 0.4), 34, i ? -70 : 0, i ? 0 : 34)}</React.Fragment>
      ))}
      {PRE.map((p, i) => (
        <React.Fragment key={`b${i}`}>{tex(i ? String.raw`\cK{(0,\,1)}` : String.raw`\cS{(2,\,0)}`, at(BIG, p), life(t, T.woher + 0.6, T.beiA, 0.5, 0.5), 34, i ? -70 : 0, i ? 0 : 34)}</React.Fragment>
      ))}
      {tex('?', at(BIG, [1.3, 1.6]), life(t, T.woher + 1.6, T.beiA, 0.5, 0.5), 60)}

      {/* Kapitelzeile */}
      <Kicker x={X} y={110} p={s12}>Welcher Punkt landet bei b?</Kicker>
      <Kicker x={X} y={110} p={s3}>Die Inverse</Kicker>
      <Kicker x={X} y={110} p={s45 + s6}>Nicht umkehrbar</Kicker>
      <Kicker x={X} y={110} p={p7 * (1 - prog(t, OUTRO, 0.4))}>Invertierbar</Kicker>

      {/* S1–S3 */}
      <Tex tex={F.A} x={X} y={250} size={58} opacity={life(t, T.spaltenA, T.nicht, 0.6, 0.5)} />
      <Tex tex={F.ax} x={X} y={410} size={54} opacity={s12 * prog(t, T.frage, 0.6)} />
      <Tex tex={F.grid} x={X} y={510} size={54} opacity={s12 * prog(t, T.stufen + 0.4, 0.6)} />
      <Lead x={X} y={380} size={42} width={820} p={s3 * prog(t, T.inverse, 0.6)}>
        Die Inverse spielt die Verformung <Marker p={prog(t, T.inverse + 0.6, 0.7)}>rückwärts</Marker> ab.
      </Lead>
      <Tex tex={F.inv} x={X} y={590} size={56} opacity={s3 * prog(t, T.formel, 0.6)} />
      <Tex tex={F.sol} x={X} y={730} size={56} opacity={s3 * prog(t, T.also, 0.6)} />

      {/* S4–S6 */}
      <Tex tex={F.Q} x={X} y={250} size={58} opacity={(s45 + s6) * prog(t, T.qSp, 0.6)} />
      <Lead x={X} y={380} size={38} width={820} p={s45 * prog(t, T.doppelt, 0.6)} color={TEXT.secondary}>
        Die zweite Spalte ist das Doppelte der ersten.
      </Lead>
      <Tex tex={F.none} x={X} y={490} size={50} opacity={s45 * prog(t, T.keine, 0.6)} />
      <Tex tex={F.many} x={X} y={590} size={50} opacity={s45 * prog(t, T.gerade, 0.6)} />
      <Lead x={X} y={650} size={38} width={820} p={s45 * prog(t, T.unendlich, 0.6)} color={TEXT.secondary}>
        Unendlich viele Lösungen.
      </Lead>
      <Tex tex={F.noInv} x={X} y={420} size={54} opacity={s6 * prog(t, T.keineInv, 0.6)} />
      <Lead x={X} y={480} size={38} width={820} p={s6 * prog(t, T.grund, 0.6)} color={TEXT.secondary}>
        Spalten linear abhängig, ihr Spann ist nur eine Gerade.
      </Lead>
      <Tex tex={F.rank} x={X} y={610} size={54} opacity={s6 * prog(t, T.rang, 0.6)} />

      {/* S7 */}
      <Lab x={SMALL_A.ox + 140} y={440} a={p7} size={26} color={TEXT.primary}>
        A · Rang 2
      </Lab>
      <Lab x={SMALL_Q.ox + 120} y={440} a={p7} size={26} color={TEXT.primary}>
        Q · Rang 1
      </Lab>
      <Lead x={SMALL_A.ox - 110} y={915} size={30} width={420} p={p7 * prog(t, T.genau, 0.6)} color={TEXT.secondary}>
        eine Lösung für jedes b
      </Lead>
      <Lead x={SMALL_Q.ox - 100} y={915} size={30} width={420} p={p7 * prog(t, T.genau, 0.6)} color={TEXT.secondary}>
        keine oder unendlich viele
      </Lead>
      <Takeaway x={X} y={300} width={820} size={44} p={clamp((t - T.invertierbar) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Invertierbar heißt: Die Abbildung <Marker p={prog(t, T.invertierbar + 1.6, 0.7)}>verliert keine Information.</Marker> Dann hat Ax = b für jedes b genau eine
        Lösung.
      </Takeaway>

      <TitleLayer
        t={t}
        T={T}
        origin={[BIG.ox, BIG.oy]}
        step={BIG.u}
        kicker="Matrizen · Kapitel 7"
        title="Rückwärts durch die Abbildung"
        size={118}
        lead={
          <>
            Inverse, Lösbarkeit und Rang: <Marker p={prog(t, T.mark, 0.7)}>ein Bild.</Marker>
          </>
        }
      />
      <OutroLayer t={t} at={OUTRO} origin={[BIG.ox, BIG.oy]} step={BIG.u} title="Die Rechnung dazu" />

      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.ankommt + 0.8} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.quetscht + 2.2} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.invertierbar + 1.6} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
      {void INSET}
    </AbsoluteFill>
  );
};
