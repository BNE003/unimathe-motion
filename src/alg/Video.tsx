// Lösungsvideo zu ana-extrema-nebenbedingungen, Aufgabe „Am nächsten, am weitesten“ (8 P)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Points, Ring, Sfx, TaskOutro, TaskTitle, VoiceTrack} from '../aufgabe/kit';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {FONT, useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {KeyStyle, Tex} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {FAR, NEAR, P2} from './math';
import {at, drawScene, ORIGIN, sA} from './scene';
import {CLIPS, OUTRO, T, TOTAL, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const R = String.raw;
const Y = MATH.yellow.base;
const Q = R`x^2 + xy + y^2`;
const FF = R`x^2 + y^2`;
const L = R`\cL{\lambda}`;
const P1 = R`\cM{(1,\,1)}`;
const P2_ = R`\cM{(-1,\,-1)}`;
const P3 = R`\cK{(\sqrt3,\,-\sqrt3)}`;
const P4 = R`\cK{(-\sqrt3,\,\sqrt3)}`;

export const VideoALG: React.FC = () => {
  useTexFonts();
  const t = useT();
  const on = (a: number, d = 0.5): KeyStyle => ({opacity: prog(t, a, d)});
  const hot = (a: number, out: number, c: string = Y): KeyStyle | undefined => (t >= a && t < out ? {ink: c} : undefined);

  const s0 = life(t, T.reveal + 0.4, T.a - 0.2, 0.6, 0.4);
  const a1 = life(t, T.a, T.nutz - 0.1, 0.6, 0.4);
  const a2 = life(t, T.nutz + 0.3, T.b - 0.2, 0.6, 0.4);
  const b1 = life(t, T.b, T.vor - 0.1, 0.6, 0.4);
  const b2 = life(t, T.vor + 0.3, T.kreuz - 0.1, 0.6, 0.4);
  const b3 = life(t, T.kreuz + 0.2, T.ein - 0.1, 0.6, 0.4);
  const b4 = life(t, T.ein + 0.3, T.vgl - 0.1, 0.6, 0.4);
  const b5 = life(t, T.vgl + 0.3, T.merk - 0.2, 0.6, 0.4);
  const A = sA(t);

  const kick = (a: number, out: number, s: string) => <Kicker x={X} y={104} p={life(t, a, out, 0.6, 0.4)}>{s}</Kicker>;
  const F = (tex: string, y: number, o: number, keys?: Record<string, KeyStyle | undefined>, size = 56, rings?: Record<string, {p: number; color?: string}>) => (
    <Tex tex={tex} x={X} y={y} size={size} opacity={o} keys={keys} rings={rings} />
  );
  const say = (y: number, p: number, children: React.ReactNode, color: string = TEXT.secondary, w = 1000) => (
    <Lead x={X} y={y} size={40} width={w} p={p} color={color}>{children}</Lead>
  );
  const part = (y: number, i: number, l: string, s: string, pts: string) => (
    <div key={l} style={{position: 'absolute', left: X, top: y, width: 930, display: 'flex', gap: 26, fontFamily: FONT.body, fontSize: 42, fontWeight: 600, color: TEXT.primary, opacity: s0 * prog(t, T.teile - 0.6 + 0.3 * i, 0.4)}}>
      <span style={{color: Y, width: 44}}>{l}</span>
      <span style={{flex: 1}}>{s}</span>
      <span style={{color: TEXT.secondary}}>{pts}</span>
    </div>
  );
  const tag = (tex: string, p: P2, k: number, o: number, dx = 0, dy = 0, size = 40) => {
    const c = at(p, k);
    return o > 0.005 && <Tex tex={tex} x={c[0] + dx} y={c[1] + dy} align={0.5} size={size} opacity={A * o} />;
  };
  const cand1 = life(t, T.f1e + 1, T.vgl + 0.2, 0.4, 0.4);
  const cand2 = life(t, T.f2e + 1.2, T.vgl + 0.2, 0.4, 0.4);

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1440, 440]} />
      <Canvas3D t={t} draw={drawScene} />
      <Points t={t} total={8} got={[[T.gez, 1], [T.komp + 1, 2], [T.nichtE + 1, 1], [T.g3 + 1, 1], [T.xy + 0.8, 1], [T.vier, 1], [T.gr + 1, 1]]} o={life(t, T.a, T.merk, 0.6, 0.5)} />

      {kick(T.reveal + 0.6, T.a - 0.2, 'Die Aufgabe')}
      {kick(T.a, T.nutz - 0.1, 'a) Die Ungleichung')}
      {kick(T.nutz + 0.3, T.b - 0.2, 'a) E ist kompakt')}
      {kick(T.b, T.vor - 0.1, 'b) Die Idee')}
      {kick(T.vor + 0.3, T.kreuz - 0.1, 'b) Gleichungen aufstellen')}
      {kick(T.kreuz + 0.2, T.ein - 0.1, 'b) Über Kreuz')}
      {kick(T.ein + 0.3, T.vgl - 0.1, 'b) Kandidaten')}
      {kick(T.vgl + 0.3, T.merk - 0.2, 'b) Werte vergleichen')}
      {kick(T.merk, OUTRO, 'Für die Klausur')}

      {/* Aufgabe */}
      {F(R`\cS{E}:\;\; ${Q} = 3`, 300, s0, undefined, 72)}
      {part(440, 0, 'a)', 'E ist kompakt. Zeige zuerst:', '3 P')}
      <Tex tex={R`${Q} \ge \tfrac12 (${FF})`} x={166} y={550} size={54} opacity={s0 * prog(t, T.teile - 0.4, 0.4)} />
      {part(660, 1, 'b)', 'Kleinster und größter Abstand zum Ursprung, mit Lagrange', '5 P')}

      {/* a) Ungleichung */}
      {F(R`\cN{\text{Ziel:}}\;\; ${Q} \;\ge\; \tfrac12 (${FF})`, 250, a1 * prog(t, T.ungl, 0.5), undefined, 54)}
      {F(R`${Q} - \tfrac12 (${FF})`, 400, a1 * prog(t, T.ab, 0.5), undefined, 58)}
      {F(R`= \tfrac12 (x^2 + 2xy + y^2)`, 510, a1 * prog(t, T.halb, 0.5), undefined, 58)}
      {F(R`= \tfrac12 (x + y)^2 \k{r}{\;\ge\; 0}`, 620, a1 * prog(t, T.bin, 0.5), {r: on(T.nie)}, 58)}
      {say(710, a1 * prog(t, T.gez, 0.5), <>Also gilt die <Marker p={prog(t, T.gez + 0.4, 0.7)}>Ungleichung</Marker></>, TEXT.primary)}

      {/* a) kompakt */}
      {F(R`\cS{3} = ${Q} \;\ge\; \tfrac12 (${FF})`, 250, a2 * prog(t, T.drei, 0.5), undefined, 56)}
      {F(R`\Rightarrow\;\; ${FF} \;\le\; \cY{6}`, 360, a2 * prog(t, T.sechs, 0.5), undefined, 58)}
      {say(430, a2 * prog(t, T.kreis, 0.5), <>E liegt in einem Kreis<span style={{opacity: prog(t, T.besch, 0.4)}}>: <span style={{color: TEXT.primary}}>beschränkt</span></span></>)}
      {F(R`g(x,y) = ${Q} - 3 = 0`, 575, a2 * prog(t, T.null, 0.5), undefined, 56)}
      {say(640, a2 * prog(t, T.null + 1.4, 0.5), <>g ist stetig: <span style={{color: TEXT.primary}}>abgeschlossen</span></>)}
      {say(740, a2 * prog(t, T.komp, 0.5), <>E ist <Marker p={prog(t, T.komp + 1, 0.7)}>kompakt</Marker><span style={{opacity: prog(t, T.leer, 0.4)}}> und nicht leer</span></>, TEXT.primary)}
      {say(830, a2 * prog(t, T.stet, 0.5), 'Minimum und Maximum existieren')}
      {tag(R`(1,\,1)`, NEAR[0], 1, life(t, T.leer, T.b, 0.4, 0.4), 72, -26)}

      {/* b) Idee */}
      {F(R`\text{Abstand: }\; \sqrt{${FF}}`, 260, b1, undefined, 58)}
      {F(R`\cY{f(x,y) = ${FF}}`, 390, b1 * prog(t, T.fq, 0.5), undefined, 60)}
      {say(460, b1 * prog(t, T.stellen, 0.5), 'Kleinster und größter Wert an denselben Stellen')}
      {F(R`\cY{\nabla f} \,\parallel\, \cS{\nabla g}`, 620, b1 * prog(t, T.grad + 0.6, 0.5), undefined, 64)}
      {F(R`\k{r}{\cY{\nabla f} = ${L}\, \cS{\nabla g}}`, 750, b1 * prog(t, T.idee, 0.5), undefined, 64, {r: {p: prog(t, T.idee + 0.6, 0.6)}})}
      {tag(R`\cY{\nabla f}`, NEAR[0], 1, life(t, T.grad + 0.6, T.vor, 0.4, 0.4), -10, -76)}
      {tag(R`\cS{\nabla g}`, NEAR[0], 1, life(t, T.grad + 0.6, T.vor, 0.4, 0.4), 88, 4)}

      {/* b) Gleichungen */}
      {F(R`\cS{\nabla g} = \begin{pmatrix}2x+y\\x+2y\end{pmatrix} \k{r}{= \begin{pmatrix}0\\0\end{pmatrix}}`, 260, b2 * prog(t, T.vor + 0.4, 0.5), {r: on(T.gu + 0.6)}, 54)}
      {F(R`y = -2x \;\Rightarrow\; x - 4x = 0 \;\Rightarrow\; \cL{x = y = 0}`, 400, b2 * prog(t, T.gu + 1.2, 0.5), undefined, 50)}
      {say(450, b2 * prog(t, T.nichtE, 0.5), <>Der Ursprung liegt nicht auf E: 0 ≠ 3</>, TEXT.primary)}
      {F(R`\cY{2x} = ${L}\,\cS{(2x + y)}`, 600, b2 * prog(t, T.g1, 0.5), undefined, 58)}
      {F(R`\cY{2y} = ${L}\,\cS{(x + 2y)}`, 690, b2 * prog(t, T.g2, 0.5), undefined, 58)}
      {F(R`${Q} = 3`, 780, b2 * prog(t, T.g3, 0.5), undefined, 58)}
      {F(R`${L} \text{ loswerden, ohne zu teilen?}`, 890, b2 * prog(t, T.frage, 0.5), undefined, 50)}
      <Ring x={870} y={850} p={(t - T.frageE - 0.2) / 3} o={b2 * prog(t, T.frageE, 0.4)} />
      {tag(R`\cL{\nabla g = 0}`, [0, 0], 1, life(t, T.gu + 1.2, T.gl, 0.4, 0.4), -104, 44)}

      {/* b) über Kreuz */}
      {F(R`2x = ${L}\,(2x + y) \k{r}{\qquad \cN{|} \cdot \cY{(x + 2y)}}`, 250, b3, {r: on(T.k1)}, 56)}
      {F(R`2y = ${L}\,(x + 2y) \k{r}{\qquad \cN{|} \cdot \cY{(2x + y)}}`, 345, b3, {r: on(T.k2)}, 56)}
      {F(R`\text{rechts beide Male: }\; ${L}\,(2x + y)(x + 2y)`, 465, b3 * prog(t, T.rechts, 0.5), undefined, 48)}
      {F(R`2x\,(x + 2y) = 2y\,(2x + y)`, 575, b3 * prog(t, T.links, 0.5), undefined, 58)}
      {F(R`2x^2 + \k{a}{4xy} = \k{b}{4xy} + 2y^2`, 670, b3 * prog(t, T.links + 1.6, 0.5), {a: hot(T.weg, 1e9, MATH.mist.base), b: hot(T.weg, 1e9, MATH.mist.base)}, 58)}
      {F(R`x^2 = y^2`, 765, b3 * prog(t, T.xy, 0.5), undefined, 58)}
      {F(R`\cM{y = x} \k{r}{\quad\text{oder}\quad \cK{y = -x}}`, 875, b3 * prog(t, T.yx, 0.5), {r: on(T.ymx)}, 60)}
      {tag(R`\cM{y = x}`, [2.5, 2.5], 1, life(t, T.yx + 0.6, T.vgl, 0.4, 0.4), -50, -34)}
      {tag(R`\cK{y = -x}`, [-2.5, 2.5], 1, life(t, T.ymx + 0.6, T.vgl, 0.4, 0.4), 20, -34)}

      {/* b) Kandidaten */}
      {F(R`\cN{\text{in }\, ${Q} = 3 \,\text{ einsetzen}}`, 215, b4, undefined, 48)}
      {F(R`\cM{y = x:}\;\; 3x^2 = 3 \k{r}{\;\Rightarrow\; x = \pm 1}`, 330, b4 * prog(t, T.f1, 0.5), {r: on(T.f1e)}, 58)}
      {F(R`${P1}, \;\; ${P2_}`, 430, b4 * prog(t, T.f1e + 1, 0.5), undefined, 58)}
      {F(R`\cK{y = -x:}\;\; x^2 = 3 \k{r}{\;\Rightarrow\; x = \pm\sqrt3}`, 570, b4 * prog(t, T.f2, 0.5), {r: on(T.f2e)}, 58)}
      {F(R`${P3}, \;\; ${P4}`, 670, b4 * prog(t, T.f2e + 1.2, 0.5), undefined, 58)}
      {F(R`\cM{y = x:}\;\; ${L} = \tfrac23 \k{r}{\qquad \cK{y = -x:}\;\; ${L} = 2}`, 820, b4 * prog(t, T.lam, 0.5), {r: on(T.lam2)}, 54)}
      {tag(P1, NEAR[0], 1, cand1, 88, 10, 36)}
      {tag(P2_, NEAR[1], 1, cand1, -112, -10, 36)}
      {tag(P3, FAR[0], 1, cand2, -110, 74, 36)}
      {tag(P4, FAR[1], 1, cand2, 110, -74, 36)}

      {/* b) Vergleich */}
      {F(R`f\bigl(\cM{\pm(1,\,1)}\bigr) = 1 + 1 = \cM{2}`, 250, b5 * prog(t, T.w2, 0.5), undefined, 58)}
      {F(R`f\bigl(\cK{\pm(\sqrt3,\,-\sqrt3)}\bigr) = 3 + 3 = \cK{6}`, 360, b5 * prog(t, T.w6, 0.5), undefined, 58)}
      {say(430, b5 * prog(t, T.quad, 0.5), <>Das sind die <Marker p={life(t, T.quad + 0.6, T.kl, 0.7)}>Quadrate</Marker> der Abstände<span style={{opacity: prog(t, T.wur, 0.4)}}>: Wurzel ziehen</span></>, TEXT.primary)}
      {F(R`\text{kleinster Abstand: }\; \k{r}{\cM{\sqrt2}}`, 590, b5 * prog(t, T.kl, 0.5), undefined, 58, {r: {p: prog(t, T.kl + 1.4, 0.5), color: MATH.mint.base}})}
      {F(R`\text{in }\, ${P1} \text{ und } ${P2_}`, 680, b5 * prog(t, T.kl + 0.6, 0.5), undefined, 50)}
      {F(R`\text{größter Abstand: }\; \k{r}{\cK{\sqrt6}}`, 800, b5 * prog(t, T.gr, 0.5), undefined, 58, {r: {p: prog(t, T.gr + 1, 0.5), color: MATH.coral.base}})}
      {F(R`\text{in }\, ${P3} \text{ und } ${P4}`, 890, b5 * prog(t, T.gr + 0.6, 0.5), undefined, 50)}
      {tag(R`\cM{\sqrt2}`, NEAR[0], 0.55, prog(t, T.kl + 0.5, 0.4), 34, 30, 46)}
      {tag(R`\cK{\sqrt6}`, FAR[0], 0.5, prog(t, T.gr + 0.5, 0.4), 40, -26, 46)}

      {/* Beschriftung */}
      {tag(R`\cS{E}`, [-1.75, 0], 1, life(t, T.reveal + 2.2, T.yx, 0.5, 0.4), -62, -30, 46)}
      {tag(R`\cY{${FF} = 6}`, [0, -2.449], 1, life(t, T.kreis + 0.6, T.b, 0.5, 0.4), 0, 38, 38)}

      {/* Merke */}
      <Takeaway x={X} y={330} width={900} size={54} label="Erstens" p={clamp((t - T.m1) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Mit dem Quadrat rechnen, am Ende <Marker p={prog(t, T.m1e + 0.5, 0.7)}>Wurzel ziehen.</Marker></Takeaway>
      <Takeaway x={X} y={610} width={900} size={54} label="Zweitens" p={clamp((t - T.m2) / 1.4) * (1 - prog(t, OUTRO, 0.4))}><Marker p={prog(t, T.m2 + 1, 0.7)}>Über Kreuz</Marker> multiplizieren statt zu teilen.</Takeaway>

      {t < T.reveal + 1.5 && <TaskTitle t={t} origin={ORIGIN} reveal={T.reveal} topic="Extrema mit Nebenbedingungen" title="Am nächsten, am weitesten" lead="8 Punkte, Schritt für Schritt gelöst" />}
      {t >= OUTRO && <TaskOutro t={t} at={OUTRO} origin={ORIGIN}>Jetzt du, ohne Hilfe</TaskOutro>}
      {VOICE_READY && <VoiceTrack src={VOICE} clips={CLIPS} />}
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      {[T.gez, T.komp + 1, T.nichtE + 1, T.g3 + 1, T.xy + 0.8, T.vier, T.gr + 1].map((s) => <Sfx key={s} at={s} src="sfx/lock.wav" vol={0.1} />)}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
export {TOTAL};
