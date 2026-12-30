// Lösungsvideo zu la-basiswechsel, Aufgabe „Vom Raum in die Ebene“ (12 P)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Points, Ring, Sfx, TaskOutro, TaskTitle, VoiceTrack} from '../aufgabe/kit';
import {Cam, V3} from '../ds/canvas3d/camera';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {FONT, useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {KeyStyle, Tex} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {C, C1, C2, KV} from './math';
import {camB, camE, camK, camP, camR, drawScene, k3, lerp3, O, ORIGIN, Q1, Q2, sB, sD, sK, sP, W1, W2, W3, z0} from './scene';
import {CLIPS, OUTRO, T, TOTAL, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const R = String.raw;
const pm = (s: string) => R`\begin{pmatrix}` + s + R`\end{pmatrix}`;
const v = (...a: (string | number)[]) => pm(a.join(R`\\`));
const MB = R`M_C^B(f)`;
const MM = pm(R`3&0&-3\\0&1&3`);
const Y = MATH.yellow.base;

export const VideoABW: React.FC = () => {
  useTexFonts();
  const t = useT();
  const on = (at: number, d = 0.5): KeyStyle => ({opacity: prog(t, at, d)});
  const hot = (at: number, out: number, c: string = Y): KeyStyle | undefined => (t >= at && t < out ? {ink: c} : undefined);

  const s0 = life(t, T.reveal + 0.4, T.a - 0.2, 0.6, 0.4);
  const a1 = life(t, T.a, T.inv - 0.2, 0.6, 0.4);
  const a2 = life(t, T.inv + 0.2, T.mult - 0.1, 0.6, 0.4);
  const a3 = life(t, T.mult + 0.3, T.b - 0.2, 0.6, 0.4);
  const ref = life(t, T.a, T.mult - 0.1, 0.6, 0.4);
  const sb = life(t, T.b, T.c - 0.2, 0.6, 0.4);
  const c1 = life(t, T.c, T.nein - 0.1, 0.6, 0.4);
  const c2 = life(t, T.nein + 0.2, T.d - 0.1, 0.6, 0.4);
  const sd = life(t, T.d, T.merk - 0.2, 0.6, 0.4);
  const d1 = sd * life(t, T.d, T.dazu - 0.1, 0.6, 0.4);
  const d2 = sd * prog(t, T.dazu + 0.3, 0.6);

  const kick = (at: number, out: number, s: string) => <Kicker x={X} y={104} p={life(t, at, out, 0.6, 0.4)}>{s}</Kicker>;
  const tag = (tex: string, cam: Cam, at: V3, o: number, dx = 0, dy = 0, size = 42) => {
    const q = cam.p(at);
    return o > 0.005 && <Tex tex={tex} x={q[0] + dx} y={q[1] + dy} align={0.5} size={size} opacity={o} />;
  };
  const F = (tex: string, y: number, o: number, keys?: Record<string, KeyStyle | undefined>, size = 56, marks?: Record<string, number>) => (
    <Tex tex={tex} x={X} y={y} size={size} opacity={o} keys={keys} marks={marks} />
  );
  const F0 = (tex: string, y: number, o: number, keys?: Record<string, KeyStyle | undefined>, size = 56) => <Tex tex={tex} x={X} y={y} size={size} opacity={o} keys={keys} rings={{m: {p: prog(t, T.basisE + 0.6, 0.6)}}} />;
  const say = (y: number, p: number, children: React.ReactNode, color: string = TEXT.secondary, x = X, w = 1100) => (
    <Lead x={x} y={y} size={40} width={w} p={p} color={color}>{children}</Lead>
  );
  const part = (i: number, y: number, l: string, s: React.ReactNode, pts: string) => (
    <div key={l} style={{position: 'absolute', left: 1040, top: y, width: 784, display: 'flex', gap: 26, fontFamily: FONT.body, fontSize: 40, fontWeight: 600, color: TEXT.primary, opacity: s0 * prog(t, T.teile - 0.9 + 0.3 * i, 0.5)}}>
      <span style={{color: Y, width: 44}}>{l}</span>
      <span style={{flex: 1}}>{s}</span>
      <span style={{color: TEXT.secondary}}>{pts}</span>
    </div>
  );
  const FX = R`f(x,y,z) = ${v('x+2y-z', '2x+y+z')}`;
  const BB = R`\cS{b_1 = ${v(1, 1, 0)}\;\; b_2 = ${v(0, 1, 1)}\;\; b_3 = ${v(1, 0, 1)}}`;
  const CC = R`\cM{c_1 = ${v(1, 1)}\;\; c_2 = ${v(1, 2)}}`;
  const row = (at: number, out: number, tex: string, y: number, res: number) => F(tex, y, a3 * life(t, at, out, 0.4, 0.25), {r: on(res, 0.3)}, 54);
  const cs = prog(t, T.fak + 0.9, 1);

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1440, 440]} />
      <Canvas3D t={t} draw={drawScene} />
      <Points t={t} total={12} got={[[T.genau, 4], [T.bvE + 0.6, 2], [T.basisE + 0.8, 3], [T.fertig, 3]]} o={life(t, T.a, T.merk, 0.6, 0.5)} />

      {kick(T.reveal + 0.6, T.a - 0.2, 'Die Aufgabe')}
      {kick(T.a, T.b - 0.2, 'a) Abbildungsmatrix')}
      {kick(T.b, T.c - 0.2, 'b) In Koordinaten abbilden')}
      {kick(T.c, T.d - 0.1, 'c) Basis des Kerns')}
      {kick(T.d + 0.2, T.merk - 0.2, 'd) Passende Basen')}
      {kick(T.merk, OUTRO, 'Für die Klausur')}

      {/* Aufgabe */}
      {F(FX, 300, s0, undefined, 58)}
      {F(BB, 530, s0 * prog(t, T.bB - 0.2, 0.6), undefined, 50)}
      {F(CC, 750, s0 * prog(t, T.cC - 0.2, 0.6), undefined, 50)}
      {part(0, 270, 'a)', 'Abbildungsmatrix von B nach C', '4 P')}
      {part(1, 360, 'b)', 'Bild zu Koordinaten (1, 3, 1)', '2 P')}
      {part(2, 450, 'c)', 'Basis des Kerns', '3 P')}
      {part(3, 540, 'd)', 'Neue Basen, sodass gilt:', '3 P')}
      <Tex tex={R`M_{C'}^{B'}(f) = ${pm(R`1&0&0\\0&1&0`)}`} x={1110} y={690} size={50} opacity={s0 * prog(t, T.teile, 0.5)} />

      {/* rechts: die Angaben */}
      <Tex tex={FX} x={1824} y={270} align={1} size={44} opacity={ref} />
      <Tex tex={BB} x={1824} y={440} align={1} size={40} opacity={ref} />
      <Tex tex={CC} x={1824} y={600} align={1} size={40} opacity={ref} />

      {/* a) Bilder */}
      {say(180, a1 * prog(t, T.weg, 0.5), <>B abbilden<span style={{opacity: prog(t, T.drueck, 0.4)}}>, in C ausdrücken</span><span style={{opacity: prog(t, T.spalten, 0.4)}}>, als Spalten notieren</span></>, TEXT.primary)}
      {F(R`f(\cS{b_1}) = \k{m}{${pm(R`1+2\\ \k{u}{2+1}`)}} \k{e}{=} \cL{${pm(R`\k{r}{3}\\ \k{s}{3}`)}}`, 350, a1 * prog(t, T.b1, 0.5), {m: on(T.r1, 0.4), e: on(T.r1, 0.4), u: on(T.r2, 0.4), s: on(T.r2 + 1, 0.4), r: on(T.r1 + 0.9, 0.4)})}
      {F(R`f(\cS{b_2}) = \k{m}{${v('2-1', '1+1')} = \cL{${v(1, 2)}}}`, 530, a1 * prog(t, T.b2, 0.5), {m: on(T.b2e, 0.4)})}
      {F(R`f(\cS{b_3}) = \k{m}{${v('1-1', '2+1')} = \cL{${v(0, 3)}}}`, 710, a1 * prog(t, T.b3, 0.5), {m: on(T.b3e, 0.4)})}
      {say(830, a1 * life(t, T.viele, T.koord - 0.1, 0.5, 0.3), <>Noch <span style={{color: MATH.coral.base}}>nicht</span> die Spalten der Matrix</>, TEXT.primary)}
      {say(830, a1 * prog(t, T.koord + 0.2, 0.5), <>Gesucht: <Marker p={prog(t, T.koord + 1, 0.7)}>Koordinaten bezüglich C</Marker></>, TEXT.primary)}

      {/* a) Inverse */}
      {say(200, a2, 'Drei Vektoren umrechnen: inverse Matrix', TEXT.primary)}
      {F(R`S_C = \cM{${pm(R`1&1\\1&2`)}}`, 370, a2 * prog(t, T.S, 0.6), undefined, 60)}
      {F(R`\det S_C = 1 \cdot 2 - 1 \cdot 1 \k{r}{\;= 1}`, 530, a2 * prog(t, T.det, 0.6), {r: on(T.detE, 0.4)}, 60)}
      {F(R`S_C^{-1} = ${pm(R`\k{p}{2}&\k{q}{-1}\\\k{q2}{-1}&\k{p2}{1}`)}`, 700, a2 * prog(t, T.tausch, 0.6), {p: {...on(T.tausch + 0.4), ...hot(T.tausch, T.dreh)}, p2: {...on(T.tausch + 0.4), ...hot(T.tausch, T.dreh)}, q: {...on(T.dreh), ...hot(T.dreh, T.mult)}, q2: {...on(T.dreh), ...hot(T.dreh, T.mult)}}, 60)}

      {/* a) Produkt */}
      {F(R`${MB} = \underbrace{${pm(R`\k{a}{2}&\k{a}{-1}\\\k{b}{-1}&\k{b}{1}`)}}_{\cN{S_C^{-1}}}\, \cL{\underbrace{${pm(R`\k{x}{3}&\k{y}{1}&\k{z}{0}\\\k{x}{3}&\k{y}{2}&\k{z}{3}`)}}_{\cN{f(b_1),\,f(b_2),\,f(b_3)}}} \k{e}{= ${pm(R`\k{r1}{3}&\k{r2}{0}&\k{r3}{-3}\\\k{s1}{0}&\k{s2}{1}&\k{s3}{3}`)}}`, 310, a3, {
        a: hot(T.o1, T.o3e + 0.8), b: hot(T.u1, T.u3e + 0.6),
        x: t < T.u1 ? hot(T.o1, T.o2) : hot(T.u1, T.u2), y: t < T.u1 ? hot(T.o2, T.o3) : hot(T.u2, T.u3), z: t < T.u1 ? hot(T.o3, T.o3e + 0.8) : hot(T.u3, T.u3e + 0.6),
        e: on(T.o1, 0.4), r1: on(T.o1e, 0.3), r2: on(T.o2e, 0.3), r3: {...on(T.o3e, 0.3), ...hot(T.probe, T.b, MATH.mint.base)}, s1: on(T.u1e, 0.3), s2: on(T.u2e, 0.3), s3: {...on(T.u3e, 0.3), ...hot(T.probe, T.b, MATH.mint.base)},
      })}
      {row(T.o1, T.o2 - 0.1, R`2 \cdot 3 - 1 \cdot 3 = \k{r}{3}`, 500, T.o1e)}
      {row(T.o2, T.o3 - 0.1, R`2 \cdot 1 - 1 \cdot 2 = \k{r}{0}`, 500, T.o2e)}
      {row(T.o3, T.u1 - 0.1, R`2 \cdot 0 - 1 \cdot 3 = \k{r}{-3}`, 500, T.o3e)}
      {row(T.u1, T.u2 - 0.1, R`-1 \cdot 3 + 1 \cdot 3 = \k{r}{0}`, 500, T.u1e)}
      {row(T.u2, T.u3 - 0.1, R`-1 \cdot 1 + 1 \cdot 2 = \k{r}{1}`, 500, T.u2e)}
      {row(T.u3, T.probe - 0.1, R`-1 \cdot 0 + 1 \cdot 3 = \k{r}{3}`, 500, T.u3e)}
      {say(480, a3 * prog(t, T.probe, 0.5), 'Probe für die dritte Spalte')}
      {F(R`\cM{-3c_1} \k{p}{\cM{\,+\,3c_2}} \k{r}{\;= \cL{${v(0, 3)}}} \k{g}{\;= f(\cS{b_3})}`, 640, a3 * prog(t, T.p1, 0.5), {p: on(T.p2), r: on(T.p3), g: on(T.genau)}, 60)}
      {tag(R`\cM{c_1}`, camP, z0(C[0]), sP(t) * prog(t, T.probe + 1, 0.4), 34, 6)}
      {tag(R`\cM{c_2}`, camP, z0(C[1]), sP(t) * prog(t, T.probe + 1.4, 0.4), 36, -6)}
      {tag(R`\cM{-3c_1}`, camP, lerp3(O, Q1, 0.62), sP(t) * prog(t, T.p1 + 0.6, 0.4), 78, 22)}
      {tag(R`\cM{3c_2}`, camP, lerp3(Q1, Q2, 0.55), sP(t) * prog(t, T.p2 + 0.6, 0.4), -58, -14)}
      {tag(R`\cL{f(b_3)}`, camP, Q2, sP(t) * prog(t, T.genau, 0.4), 76, 4)}

      {/* b) */}
      {F(R`[f(v)]_C = ${MM}\k{l}{${v(1, 3, 1)}} \k{e}{= ${pm(R`\k{r}{0}\\\k{s}{6}`)}}`, 310, sb * prog(t, T.b + 0.6, 0.6), {l: on(T.bm + 0.8), e: on(T.bo), r: on(T.boE, 0.4), s: on(T.buE, 0.4)}, 60)}
      {F(R`3 \cdot 1 + 0 \cdot 3 - 3 \cdot 1 = 3 - 3 \k{r}{\;= 0}`, 490, sb * prog(t, T.bo, 0.5), {r: on(T.boE, 0.4)}, 54)}
      {F(R`0 \cdot 1 + 1 \cdot 3 + 3 \cdot 1 = 3 + 3 \k{r}{\;= 6}`, 580, sb * prog(t, T.bu, 0.5), {r: on(T.buE, 0.4)}, 54)}
      {say(640, sb * prog(t, T.bk, 0.5), 'Nur die Koordinaten bezüglich C')}
      {F(R`f(v) = 0\,\cM{c_1} + 6\,\cM{c_2} \k{r}{\;= \cL{${v(6, 12)}}}`, 810, sb * prog(t, T.bv, 0.5), {r: on(T.bvE)}, 60)}
      {tag(R`\cM{c_2}`, camB, z0(C[1], 0.5), sB(t) * prog(t, T.bv + 1, 0.4), 46, 8)}
      {tag(R`\cL{f(v) = (6,\,12)}`, camB, z0(C[1], 6), sB(t) * prog(t, T.bvE, 0.4), -60, -46)}

      {/* c) Koordinaten */}
      {say(200, c1 * life(t, T.ges, T.setz - 0.1, 0.5, 0.3), <>Gesucht: alle v mit f(v) = 0</>, TEXT.primary)}
      {F(R`${pm(R`\k{o}{3}&\k{o}{0}&\k{o}{-3}\\\k{u}{0}&\k{u}{1}&\k{u}{3}`)}\cY{${v(R`\lambda_1`, R`\lambda_2`, R`\lambda_3`)}} = ${v(0, 0)}`, 285, c1 * prog(t, T.setz, 0.6), {o: hot(T.z1, T.z2, MATH.sky.base), u: hot(T.z2, T.frei, MATH.sky.base)}, 60)}
      {F(R`3\cY{\lambda_1} - 3\cY{\lambda_3} = 0 \k{r}{\;\Rightarrow\; \cY{\lambda_1} = \cY{\lambda_3}}`, 460, c1 * prog(t, T.z1, 0.5), {r: on(T.z1e)})}
      {F(R`\cY{\lambda_2} + 3\cY{\lambda_3} = 0 \k{r}{\;\Rightarrow\; \cY{\lambda_2} = -3\cY{\lambda_3}}`, 555, c1 * prog(t, T.z2, 0.5), {r: on(T.z2e)})}
      {say(610, c1 * prog(t, T.frei, 0.5), <>Eine Zahl ist frei<span style={{opacity: prog(t, T.ger, 0.4)}}>: Der Kern ist eine <span style={{color: MATH.coral.base}}>Gerade</span></span></>)}
      {F(R`\cY{\lambda_3 = 1:} \k{r}{\quad \cY{${v(1, -3, 1)}}}`, 815, c1 * prog(t, T.mit, 0.5), {r: on(T.mitE)}, 58)}
      {say(787, c1 * prog(t, T.frage, 0.5), 'Schon der Kernvektor?', TEXT.primary, 680, 500)}
      <Ring x={1130} y={773} p={(t - T.frageE - 0.2) / 3} o={c1 * prog(t, T.frageE, 0.4)} />

      {/* c) zurückübersetzen */}
      {F(R`[\cK{k}]_{\cS{B}} = \cY{${v(1, -3, 1)}}`, 300, c2, undefined, 58)}
      {say(262, c2 * prog(t, T.nein + 0.6, 0.5), <>nur Koordinaten<br />bezüglich B</>, TEXT.secondary, 560, 420)}
      {F(R`\cK{k} = \k{a}{\cY{1}\,\cS{b_1}} \k{b}{- \cY{3}\,\cS{b_2}} \k{c}{+ \cY{1}\,\cS{b_3}}`, 470, c2 * prog(t, T.zur, 0.5), {a: on(T.k1, 0.4), b: on(T.k2, 0.4), c: on(T.k3, 0.4)}, 60)}
      {F(R`\phantom{k} = ${v(2, -2, -2)} \k{r}{= 2\,\cK{${v(1, -1, -1)}}}`, 640, c2 * prog(t, T.kE, 0.5), {r: on(T.fak)}, 58)}
      {F0(R`\text{Basis des Kerns: }\; \k{m}{(1,\,-1,\,-1)}`, 840, c2 * prog(t, T.basis, 0.5), {m: on(T.basisE - 0.2, 0.3)}, 58)}
      {tag(R`\cS{b_1}`, camK(t), lerp3(O, W1, 0.6), sK(t) * prog(t, T.k1 + 0.5, 0.4), -4, -34)}
      {tag(R`\cS{-3b_2}`, camK(t), lerp3(W1, W2, 0.5), sK(t) * prog(t, T.k2 + 0.6, 0.4), 74, 0)}
      {tag(R`\cS{b_3}`, camK(t), lerp3(W2, W3, 0.5), sK(t) * prog(t, T.k3 + 0.5, 0.4), 10, 40)}
      {tag(cs < 0.5 ? R`\cK{(2,\,-2,\,-2)}` : R`\cK{(1,\,-1,\,-1)}`, camK(t), k3(KV, 2 - cs), sK(t) * prog(t, T.kE + 0.7, 0.4) * Math.abs(1 - 2 * cs), cs < 0.5 ? 165 : -165, 8)}

      {/* d) Matrix lesen */}
      {F(R`M_{C'}^{B'}(f) = ${pm(R`\k{a}{1}&\k{b}{0}&\k{c}{0}\\\k{a}{0}&\k{b}{1}&\k{c}{0}`)}`, 290, sd, {a: hot(T.s1, T.s2), b: hot(T.s2, T.s3), c: hot(T.s3, T.dazu, MATH.coral.base)}, 60)}
      {F(R`f(\cS{b_1'}) = \cM{c_1'}`, 460, d1 * prog(t, T.s1, 0.5), undefined, 60)}
      {F(R`f(\cS{b_2'}) = \cM{c_2'}`, 555, d1 * prog(t, T.s2, 0.5), undefined, 60)}
      {F(R`f(\cK{b_3'}) = 0`, 650, d1 * prog(t, T.s3, 0.5), undefined, 60)}
      {F(R`\cK{b_3'} \text{ im Kern: }\; \cK{b_3' = ${v(1, -1, -1)}}`, 830, d1 * prog(t, T.kern, 0.5), undefined, 58)}
      {say(380, d2, <>Zwei Vektoren ergänzen, dann abbilden</>)}
      {F(R`\cS{B'}:\;\; \k{a}{\cS{${v(1, 0, 0)}}}\k{b}{\;\; \cS{${v(0, 1, 0)}}}\k{c}{\;\; \cK{${v(1, -1, -1)}}}`, 575, d2, {a: on(T.e + 0.7), b: on(T.e2)}, 58)}
      {F(R`\cM{C'}:\;\; \k{a}{\cM{${v(1, 2)}}}\k{b}{\;\; \cM{${v(2, 1)}}}`, 800, d2 * prog(t, T.bild, 0.5), {a: on(T.c1), b: on(T.c2)}, 58)}
      {say(900, d2 * prog(t, T.viel, 0.5), <>Keine Vielfachen, also <Marker p={prog(t, T.fertig, 0.7)}>eine Basis</Marker></>, TEXT.primary)}
      <Tex tex={R`\cN{f}`} x={1205} y={600} align={0.5} size={48} opacity={sD(t) * prog(t, T.lies + 0.5, 0.5)} />
      <Tex tex={R`\cN{\mathbb{R}^3}`} x={1240} y={300} align={0.5} size={44} opacity={sD(t)} />
      <Tex tex={R`\cN{\mathbb{R}^2}`} x={1240} y={800} align={0.5} size={44} opacity={sD(t)} />
      {tag(R`\cK{b_3'}`, camR, KV, sD(t) * prog(t, T.kern + 0.9, 0.4), 44, 0)}
      {tag(R`\cS{e_1}`, camR, [1, 0, 0], sD(t) * prog(t, T.e + 1.2, 0.4), 28, 28)}
      {tag(R`\cS{e_2}`, camR, [0, 1, 0], sD(t) * prog(t, T.e2 + 0.5, 0.4), 34, -22)}
      {tag(R`\cM{c_1'}`, camE, z0(C1), sD(t) * prog(t, T.c1 + 0.5, 0.4), 38, -4)}
      {tag(R`\cM{c_2'}`, camE, z0(C2), sD(t) * prog(t, T.c2 + 0.5, 0.4), 40, 0)}
      {tag(R`\cK{f(b_3') = 0}`, camE, O, sD(t) * prog(t, T.kern + 1.6, 0.4), 130, 36, 38)}

      {/* Merke */}
      <Takeaway x={X} y={330} width={980} size={54} label="Erstens" p={clamp((t - T.m1) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Koordinaten am Ende <Marker p={prog(t, T.m1 + 2, 0.7)}>zurückübersetzen.</Marker></Takeaway>
      <Takeaway x={X} y={610} width={980} size={54} label="Zweitens" p={clamp((t - T.m2) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Beide Basen frei wählbar? <Marker p={prog(t, T.m2 + 2, 0.7)}>Beim Kern</Marker> anfangen.</Takeaway>

      {t < T.reveal + 1.5 && <TaskTitle t={t} origin={ORIGIN} reveal={T.reveal} topic="Basiswechsel" title="Vom Raum in die Ebene" lead="12 Punkte, Schritt für Schritt gelöst" />}
      {t >= OUTRO && <TaskOutro t={t} at={OUTRO} origin={ORIGIN}>Jetzt du, ohne Hilfe</TaskOutro>}
      {VOICE_READY && <VoiceTrack src={VOICE} clips={CLIPS} />}
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      {[T.genau, T.bvE + 0.6, T.basisE + 0.8, T.fertig].map((s) => <Sfx key={s} at={s} src="sfx/lock.wav" vol={0.1} />)}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
export {TOTAL};
