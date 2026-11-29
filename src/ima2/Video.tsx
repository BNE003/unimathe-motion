// MA-V2 „Zwei Abbildungen, eine Matrix“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {FONT, useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {FlyIn, Tex, useAnchors} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Chip, Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {col, mul, P2, px} from '../ima/kit2d';
import {Lab, OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {P0} from './math';
import {drawScene, Mt, W2} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;

const F = {
  D: String.raw`D = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}`,
  R: String.raw`R = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}`,
  chain: String.raw`x \;\mapsto\; Dx \;\mapsto\; R(Dx)`,
  RD: String.raw`R\,D = \begin{pmatrix} \k{a}{\cS{0}} & \k{c}{\cK{-1}} \\ \k{b}{\cS{2}} & \k{d}{\cK{0}} \end{pmatrix}`,
  schema: String.raw`A\,\big(\cS{b_1} \,\big|\, \cK{b_2}\big) = \big(A\cS{b_1} \,\big|\, A\cK{b_2}\big)`,
  lupe: String.raw`\begin{pmatrix} 0 & -1 \\ \k{r}{1} & \k{s}{0} \end{pmatrix}\begin{pmatrix} \k{u}{2} & 0 \\ \k{v}{0} & 1 \end{pmatrix}`,
  calc: String.raw`(RD)_{21} = 1 \cdot 2 + 0 \cdot 0 = \cM{2}`,
  neq: String.raw`RD = \begin{pmatrix} 0 & -1 \\ 2 & 0 \end{pmatrix} \neq \begin{pmatrix} 0 & -2 \\ 1 & 0 \end{pmatrix} = DR`,
  N: String.raw`N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}`,
  NN: String.raw`N \cdot N = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}, \quad N \neq 0`,
};

export const VideoIMA2: React.FC = () => {
  useTexFonts();
  const t = useT();
  const anchors = useAnchors();
  const M = Mt(t);
  const at = (p: P2) => px(W2, p);
  const tex = (s: string, p: P2, op: number, size = 40, dx = 0, dy = 0, align = 0.5) =>
    op > 0.005 && <Tex tex={s} x={p[0] + dx} y={p[1] + dy} align={align} valign={0.5} size={size} opacity={op} />;

  const s13 = life(t, T.dStreckt, T.allgemein, 0.6, 0.5);
  const s4 = life(t, T.allgemein, T.rechtsLinks, 0.6, 0.5);
  const s5 = life(t, T.rechtsLinks, T.nochEtwas, 0.6, 0.5);
  const s6 = life(t, T.nochEtwas, T.also, 0.6, 0.5);
  const s7 = life(t, T.also, OUTRO + 0.4, 0.6, 0.4);

  // Endlagen fliegen in die Matrix RD
  const fly1 = clamp((t - (T.spalten + 0.4)) / 1.1);
  const fly2 = clamp((t - (T.spalten + 1.6)) / 1.1);
  const endE1 = at([0, 2]);
  const endE2 = at([-1, 0]);
  const rdOp = life(t, T.spalten, T.rechtsLinks, 0.5, 0.5);
  const hl = life(t, T.untenLinks + 0.6, T.rechtsLinks, 0.5, 0.5);

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 560]} />
      <Canvas3D t={t} draw={drawScene} />

      {/* Beschriftungen im Gitter */}
      {tex(String.raw`\cS{e_1}`, at(col(M, 0)), life(t, T.reveal + 0.8, T.e1D, 0.5, 0.4), 40, 16, 32)}
      {tex(String.raw`\cK{e_2}`, at(col(M, 1)), life(t, T.reveal + 0.8, T.e1D, 0.5, 0.4), 40, -34, 0)}
      {tex(String.raw`\cS{(2,\,0)}`, at([2, 0]), life(t, T.e1D + 1.2, T.e1R + 0.4, 0.5, 0.4), 36, 0, 36)}
      {tex(String.raw`\cS{(0,\,2)}`, endE1, life(t, T.e1R + 2.0, T.probe, 0.5, 0.4) * (fly1 > 0 && fly1 < 1 ? 0.4 : 1), 36, 60, 0)}
      {tex(String.raw`\cK{(-1,\,0)}`, endE2, life(t, T.e2R + 0.8, T.probe, 0.5, 0.4) * (fly2 > 0 && fly2 < 1 ? 0.4 : 1), 36, -10, 38)}
      {tex(String.raw`(1,\,1)`, at(P0), life(t, T.probe + 0.6, T.dMacht, 0.5, 0.4), 34, 50, -24)}
      {tex(String.raw`(2,\,1)`, at([2, 1]), life(t, T.dMacht + 1.3, T.rDrehtIhn + 0.4, 0.5, 0.4), 34, 50, -24)}
      {tex(String.raw`\cM{(-1,\,2)}`, at([-1, 2]), life(t, T.rDrehtIhn + 1.8, T.allgemein, 0.5, 0.4), 34, -10, -40)}
      {tex(String.raw`e_2 \mapsto e_1`, at([0.5, 1.2]), life(t, T.nDef + 0.6, T.zweites, 0.5, 0.4), 34, 60, 0)}
      {tex(String.raw`e_1 \mapsto 0`, at([1, -0.3]), life(t, T.nDef + 2.0, T.zweites, 0.5, 0.4), 34, 40, 20)}
      <Lab x={W2.ox + 260} y={W2.oy - 3.2 * W2.u} a={life(t, T.dDanach + 1.4, T.nochEtwas, 0.5, 0.5)} size={26} color={MATH.lavender.base}>
        RD zum Vergleich
      </Lab>

      {/* Kapitelzeile */}
      <Kicker x={X} y={110} p={s13}>Erst D, dann R</Kicker>
      <Kicker x={X} y={110} p={s4}>Zeile mal Spalte</Kicker>
      <Kicker x={X} y={110} p={s5}>Reihenfolge</Kicker>
      <Kicker x={X} y={110} p={s6}>Zweimal zusammenklappen</Kicker>

      {/* S1–S3 */}
      <Tex tex={F.D} x={X} y={250} size={54} opacity={life(t, T.dStreckt, T.nochEtwas, 0.6, 0.5)} />
      <Tex tex={F.R} x={X + 400} y={250} size={54} opacity={life(t, T.rDreht, T.nochEtwas, 0.6, 0.5)} />
      <Tex tex={F.chain} x={X} y={400} size={54} opacity={life(t, T.frage, T.spalten, 0.6, 0.5)} />
      <Tex
        tex={F.RD}
        x={X}
        y={420}
        size={56}
        opacity={rdOp}
        onRects={anchors.reg('rd')}
        keys={{a: {opacity: fly1 >= 1 ? 1 : 0}, b: {opacity: fly1 >= 1 ? 1 : 0}, c: {opacity: fly2 >= 1 ? 1 : 0}, d: {opacity: fly2 >= 1 ? 1 : 0}}}
        rings={{b: {p: hl, color: MATH.mint.base}}}
      />
      <FlyIn tex={String.raw`\cS{0}`} from={[endE1[0] + 40, endE1[1]]} to={anchors.at('rd', 'a')} p={fly1} size={36} toSize={56} />
      <FlyIn tex={String.raw`\cS{2}`} from={[endE1[0] + 80, endE1[1]]} to={anchors.at('rd', 'b')} p={fly1} size={36} toSize={56} />
      <FlyIn tex={String.raw`\cK{-1}`} from={[endE2[0] - 20, endE2[1] + 38]} to={anchors.at('rd', 'c')} p={fly2} size={36} toSize={56} />
      <FlyIn tex={String.raw`\cK{0}`} from={[endE2[0] + 20, endE2[1] + 38]} to={anchors.at('rd', 'd')} p={fly2} size={36} toSize={56} />
      <Lead x={X} y={560} size={36} width={820} p={life(t, T.kap3, T.probe, 0.6, 0.5)} color={TEXT.secondary}>
        Spalten = Endlagen von <span style={{color: MATH.sky.base}}>e₁</span> und <span style={{color: MATH.coral.base}}>e₂</span>
      </Lead>
      <Lead x={X} y={560} size={36} width={820} p={life(t, T.probe, T.allgemein, 0.6, 0.5)} color={TEXT.secondary}>
        Probe: zwei Schritte oder ein Schritt, derselbe Punkt.
      </Lead>

      {/* S4 */}
      <Tex tex={F.schema} x={X} y={570} size={50} opacity={s4 * prog(t, T.jede, 0.6)} />
      <Tex
        tex={F.lupe}
        x={X}
        y={700}
        size={50}
        opacity={s4 * prog(t, T.untenLinks, 0.6)}
        keys={{r: {ink: hl > 0.5 ? MATH.mint.base : undefined}, s: {ink: hl > 0.5 ? MATH.mint.base : undefined}, u: {ink: hl > 0.5 ? MATH.mint.base : undefined}, v: {ink: hl > 0.5 ? MATH.mint.base : undefined}}}
        rings={{r: {p: hl, color: MATH.mint.base}, s: {p: hl, color: MATH.mint.base}, u: {p: hl, color: MATH.mint.base}, v: {p: hl, color: MATH.mint.base}}}
      />
      <Tex tex={F.calc} x={X} y={830} size={46} opacity={s4 * prog(t, T.untenLinks + 2.4, 0.6)} />
      <Lead x={X} y={890} size={40} width={860} p={s4 * prog(t, T.keine, 0.6)}>
        <Marker p={prog(t, T.keine + 0.4, 0.7)}>Zeile mal Spalte</Marker> folgt aus dem Nacheinander.
      </Lead>

      {/* S5 */}
      <Lead x={X} y={420} size={40} width={860} p={s5 * prog(t, T.rechtsLinks, 0.6)}>
        Von rechts nach links lesen: In <i>RD</i> wirkt zuerst <i>D</i>.
      </Lead>
      <Tex tex={F.neq} x={X} y={600} size={48} opacity={s5 * prog(t, T.anders, 0.6)} />

      {/* S6 */}
      <Tex tex={F.N} x={X} y={250} size={54} opacity={s6 * prog(t, T.nDef, 0.6)} />
      <Lead x={X} y={400} size={38} width={820} p={s6 * prog(t, T.erstes, 0.6)} color={TEXT.secondary}>
        Einmal: Die Ebene fällt auf die x-Achse.
      </Lead>
      <Lead x={X} y={460} size={38} width={820} p={s6 * prog(t, T.zweites, 0.6)} color={TEXT.secondary}>
        Zweimal: Die Achse fällt in den Nullpunkt.
      </Lead>
      <Tex tex={F.NN} x={X} y={600} size={52} opacity={s6 * prog(t, T.null, 0.6)} />

      {/* S7 */}
      <Takeaway x={X} y={230} width={840} size={44} p={clamp((t - T.also) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Matrizen multiplizieren heißt <Marker p={prog(t, T.also + 1.6, 0.7)}>Abbildungen nacheinander ausführen.</Marker>
      </Takeaway>
      {['Spalten von RD = Endlagen von e₁, e₂', 'Jeder Eintrag: Zeile mal Spalte', 'Von rechts nach links lesen'].map((txt, i) => {
        const p = life(t, T.daraus + i * 0.9, OUTRO, 0.6, 0.4);
        return (
          <div key={i} style={{position: 'absolute', left: X, top: 560 + i * 90, display: 'flex', alignItems: 'center', gap: 26, opacity: clamp(p * 2)}}>
            <Chip n={i + 1} p={p} size={54} />
            <span style={{fontFamily: FONT.body, fontWeight: 600, fontSize: 36, color: TEXT.primary}}>{txt}</span>
          </div>
        );
      })}

      <TitleLayer
        t={t}
        T={T}
        origin={[W2.ox, W2.oy]}
        step={W2.u}
        kicker="Matrizen · Kapitel 4"
        title="Zwei Abbildungen, eine Matrix"
        size={118}
        lead={
          <>
            Warum man Matrizen <Marker p={prog(t, T.mark, 0.7)}>genau so</Marker> multipliziert.
          </>
        }
      />
      <OutroLayer t={t} at={OUTRO} origin={[W2.ox, W2.oy]} step={W2.u} title="Zeile mal Spalte nachrechnen" />

      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.spalten + 1.5} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.spalten + 2.7} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.keine + 0.4} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
      {void mul}
    </AbsoluteFill>
  );
};
