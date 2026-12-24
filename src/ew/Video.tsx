// Klausurvideo „Eigenwerte ohne charakteristisches Polynom“ (Mathe 1): A = (4 1 1; 1 3 2; 1 2 3).
// Eine Bühne: Matrix oben, darunter immer nur eine Rechnung, ganz unten die Merkzeile mit den gefundenen Ergebnissen.
// Weg: gleiche Zeilensummen → λ₁ = 6, Spur → λ₂ + λ₃ = 4, Determinante (Sarrus) → λ₂ · λ₃ = 3, also 1 und 3.
// Zahlen, Produkte und die Felder der Sarrus-Linien kommen aus eigen.ts.
// Farben: Blau = λ₁, Gelb = λ₂, Türkis = λ₃, Grün/Rot = absteigende/aufsteigende Diagonalen, sonst Weiß.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import 'katex/dist/katex.min.css';
import {C, H, W} from '../theme';
import {F, useTexFonts} from '../fonts';
import {bump, clamp, easeInOutCubic, easeOutCubic, lerp, sec, springOS} from '../math';
import {Backdrop, Grain, Tex, useSec} from '../ui';
import {A as SA, E as SE, MUSIC, T, W as SW, VOICE, VOICE_PIECES} from './timeline';
import {Atom, atomAt, frac, hide, layoutState, mix, MState, Morph, Node, rgba, Row, shadow, show, stateIndex, useTexReady} from './kit';
import {ease} from './common';
import {AppPill, Cta, GridBg, LogoCta, Subtitles} from './shell';
import {A as MAT, DET, Diag, DOWN, EXT, LAMBDA, ROWSUM, TRACE, UP} from './eigen';

/* ---------- Farben, Maße ---------- */

const BL = '#55ADFF';
const YE = C.eig;
const TQ = '#2FF3EE';
const GN = '#7BEA9C';
const RD = '#FF7373';
const WH = C.txt;
const col = (c: string, s: string) => `\\textcolor{${c}}{${s}}`;
const L1 = '\\lambda_1';
const L2 = '\\lambda_2';
const L3 = '\\lambda_3';

const CX = 520;
const RY = 880; // Rechnung
const MEMO_Y = 1180; // Merkzeile
const MEMO_S = 46;

type P2 = {x: number; y: number};
const a = (id: string, tex: string, color: string = WH, extra: Partial<Atom> = {}): Atom => ({id, tex, color, ...extra});
const ctaOut = (t: number) => ease(t, T.cta - 0.5, 0.35);
const abs = (nodes: Node[], y: number, s: number, cy0: number, size0: number, cx = CX): Row => ({nodes, dy: y - cy0, scale: s / size0, cx});

const Centered: React.FC<{y: number; o: number; children: React.ReactNode; x?: number}> = ({y, o, children, x = CX}) =>
  o <= 0.01 ? null : <div style={{position: 'absolute', left: x - 460, width: 920, top: y, transform: `translateY(-50%) translateY(${(1 - o) * 12}px)`, opacity: o, textAlign: 'center', whiteSpace: 'nowrap'}}>{children}</div>;
const Svg: React.FC<{children: React.ReactNode; o?: number}> = ({children, o = 1}) =>
  o <= 0.01 ? null : (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: o, overflow: 'visible'}}>
      {children}
    </svg>
  );
const Num: React.FC<{x: number; y: number; tex: string; size: number; color?: string; o?: number; glow?: number; k?: number}> = ({x, y, tex, size, color = WH, o = 1, glow = 0, k = 1}) =>
  o <= 0.01 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${k * (1 + 0.08 * glow)})`, opacity: o, whiteSpace: 'nowrap', textShadow: glow > 0.02 ? `0 0 ${12 + 26 * glow}px ${color}, ${shadow}` : shadow}}>
      <Tex tex={tex} size={size} style={{color}} />
    </div>
  );

/* ---------- Matrix: Zahlen liegen auf einem festen Gitter, daran hängen alle Bänder und Linien ---------- */

const DX = 118;
const DY = 104;
const DIGIT = 80;
type MS = {at: number; dur?: number; mx: number; my: number; s: number; name: number; det: number; ext: number};
// mx/my = Mitte der mittleren Spalte/Zeile, name = „A =“ sichtbar, det = Klammern werden zu Strichen, ext = Spalten angehängt
const MST: MS[] = [
  {at: -1, mx: 590, my: 602, s: 1.12, name: 1, det: 0, ext: 0},
  {at: T.zeilen + 0.2, dur: 0.8, mx: 400, my: 540, s: 1.15, name: 0, det: 0, ext: 0},
  {at: T.mult - 0.3, dur: 0.8, mx: 255, my: 510, s: 0.86, name: 0, det: 0, ext: 0},
  {at: T.wie - 0.1, dur: 0.8, mx: 585, my: 542, s: 1.08, name: 1, det: 0, ext: 0},
  {at: T.regel - 0.1, dur: 0.7, mx: 395, my: 536, s: 1.12, name: 0, det: 1, ext: 0},
  {at: T.regel + 0.65, dur: 0.9, mx: 395, my: 536, s: 1.12, name: 0, det: 1, ext: 1},
  {at: T.back - 0.1, dur: 0.8, mx: 585, my: 542, s: 1.08, name: 1, det: 0, ext: 0},
  {at: T.dran - 0.1, dur: 0.8, mx: 570, my: 480, s: 0.8, name: 1, det: 0, ext: 0},
  {at: T.alle - 0.1, dur: 0.7, mx: 570, my: 505, s: 0.92, name: 1, det: 0, ext: 0},
];
const mst = (t: number) => {
  let k = 0;
  MST.forEach((s, i) => {
    if (t >= s.at) k = i;
  });
  const b = MST[k];
  const p = MST[Math.max(0, k - 1)];
  const e = k === 0 ? 1 : easeInOutCubic(clamp((t - b.at) / (b.dur ?? 0.8)));
  const f = (n: 'mx' | 'my' | 's' | 'name' | 'det' | 'ext') => lerp(p[n], b[n], e);
  return {mx: f('mx'), my: f('my'), s: f('s'), name: f('name'), det: f('det'), ext: f('ext')};
};
// Mitte des Feldes [Zeile, Spalte] (Spalten 3, 4 = Kopien von 0, 1, gleiten an ihren Platz)
const cell = (t: number, i: number, j: number): P2 & {s: number} => {
  const m = mst(t);
  const jj = j < 3 ? j : lerp(j - 3, j, m.ext);
  return {x: m.mx + (jj - 1) * DX * m.s, y: m.my + (i - 1) * DY * m.s, s: DIGIT * m.s};
};

// Klammer: gewölbt (bend 1) oder gerader Determinantenstrich (bend 0)
const paren = (x: number, y: number, h: number, dir: number, bend: number) => {
  const b = 30 * bend;
  const w = 7;
  const y0 = y - h / 2;
  const y1 = y + h / 2;
  return <path d={`M ${x} ${y0} Q ${x + dir * b * 1.15} ${y} ${x} ${y1} l ${-dir * (3 - 1.5 * bend)} 0 Q ${x + dir * (b * 1.15 - w * 2 * bend) - dir * (3 - 3 * bend)} ${y} ${x - dir * (3 - 1.5 * bend)} ${y0} Z`} fill={WH} stroke={WH} strokeWidth={2.2} strokeLinejoin="round" />;
};

// Sarrus: Startzeit jeder Linie
const D_STEP = [1.5, 1.35];
const gAt = (k: number) => T.gruen + k * D_STEP[0];
const rAt = (k: number) => T.rot + k * D_STEP[1];
const DIAGS: {d: Diag; at: number; c: string; k: number; up: boolean}[] = [...DOWN.map((d, k) => ({d, at: gAt(k), c: GN, k, up: false})), ...UP.map((d, k) => ({d, at: rAt(k), c: RD, k, up: true}))];
const D_END = DIAGS[5].at + 1.35; // letzte Diagonale fertig, alle leuchten zusammen

const cellLook = (t: number, i: number, j: number) => {
  let g = 0;
  let c = WH;
  let o = 1;
  // Lichtstreifen im Hook
  if (j < 3) g = Math.max(g, bump(t, T.ab + 0.1 + i * 0.3 + j * 0.1, 0.5) * 0.8);
  // Zeile, die gerade addiert wird
  if (j < 3)
    ROWS.forEach((r, k) => {
      if (k === i) g = Math.max(g, bump(t, r.n[j] - 0.4, 0.6));
      else if (t > r.from && t < r.to) o = Math.min(o, 1 - 0.5 * ease(t, r.from, 0.3) * (1 - ease(t, r.to - 0.3, 0.3)));
    });
  // Diagonale der Spur
  if (i === j) g = Math.max(g, 0.9 * ease(t, T.spur + 0.15 * i, 0.3) * (1 - ease(t, SA(18) - 0.1, 0.3)), 0.9 * ease(t, T.haupt - 0.1 + 0.18 * i, 0.3) * (1 - ease(t, SE(19) + 0.1, 0.4)));
  // Sarrus
  if (t > T.gruen - 0.3 && t < T.back) {
    DIAGS.forEach((q) => {
      const on = ease(t, q.at, 0.2) * (1 - ease(t, q.at + 1.05, 0.25));
      const idx = q.d.cells.findIndex(([r, s]) => r === i && s === j);
      if (idx >= 0) {
        const gg = on * ease(t, q.at + 0.12 + 0.15 * idx, 0.15);
        g = Math.max(g, gg);
        if (gg > 0) c = mix(c, q.c, gg);
      } else o = Math.min(o, 1 - 0.55 * on);
    });
  }
  if (j > 2) o *= 0.72 + 0.28 * g;
  return {g, c, o};
};

const Matrix: React.FC = () => {
  const t = useSec();
  const m = mst(t);
  const o = 1 - ctaOut(t);
  if (o <= 0.01) return null;
  const px = (DX + 62) * m.s;
  const h = (2 * DY + 88) * m.s;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <Svg>
        {paren(m.mx - px, m.my, h, -1, 1 - m.det)}
        {paren(m.mx + px, m.my, h, 1, 1 - m.det)}
      </Svg>
      <Num x={m.mx - px - 122 * m.s} y={m.my} tex="A=" size={76 * m.s} o={clamp(m.name * 2 - 1)} />
      {EXT.map((r, i) =>
        r.map((v, j) => {
          if (j > 2 && m.ext < 0.01) return null;
          const p = cell(t, i, j);
          const l = cellLook(t, i, j);
          return <Num key={`${i}${j}`} x={p.x} y={p.y} tex={`${v}`} size={p.s} color={l.c} glow={l.g} o={l.o * (j > 2 ? clamp(m.ext * 2.5) : 1)} />;
        }),
      )}
    </div>
  );
};

/* ---------- Hook: der klassische Weg ---------- */

const HD = {x: 455, y: 1045, dx: 150, dy: 82, s: 58, p: 57}; // Determinante
const LAMB = (i: number, j: number) => (i === j ? `${MAT[i][j]}-\\lambda` : `${MAT[i][j]}`);
// Polynom: jedes Feld der Determinante fließt in eines der Glieder
const POLY: Node[] = [a('l3', '-\\lambda^3'), a('p1', '+'), a('l2', '10\\lambda^2'), a('m1', '-'), a('l1', '27\\lambda'), a('p2', '+'), a('l0', '18'), a('eq', '='), a('z', '0')];
const INTO = [['l3', 'l0', 'l1'], ['l0', 'l2', 'l1'], ['l1', 'l0', 'l3']];
const Hook: React.FC = () => {
  const t = useSec();
  const small = ease(t, T.zeilen + 0.1, 0.7);
  const end = 1 - ctaOut(t);
  const out = ease(t, T.ab - 0.15, 0.5);
  const dim = 1 - 0.6 * ease(t, T.schau - 0.1, 0.5);
  const e = easeInOutCubic(clamp((t - T.poly) / 0.8));
  const dIn = (k: number) => show(t, T.mat + k * 0.05, 0.4);
  const P = layoutState({at: 0, nodes: POLY}, CX, HD.y, HD.p).atoms;
  const w = HD.dx + 118;
  const barsO = show(t, T.mat - 0.1, 0.4) * (1 - e);
  return (
    <>
      <div style={{position: 'absolute', left: 0, width: 1040, top: 302, textAlign: 'center', fontFamily: F.mono, fontWeight: 600, fontSize: 34, letterSpacing: '.1em', color: WH, opacity: 1 - ease(t, T.zeilen, 0.4)}}>LINEAR ALGEBRA EXAM PROBLEM</div>
      <div style={{position: 'absolute', left: 0, width: 1040, top: lerp(350, 304, small), textAlign: 'center', fontFamily: F.display, fontWeight: 700, fontSize: 50, letterSpacing: '-.02em', color: C.vec, opacity: end, transform: `scale(${lerp(1, 0.74, small)})`, transformOrigin: '520px 0'}}>Find the eigenvalues</div>
      {out < 1 && t < T.zeilen ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1040, height: H, opacity: dim * (1 - out), transform: `translateY(${-90 * out}px) scale(${1 - 0.3 * out})`, transformOrigin: '520px 900px'}}>
          <Num x={CX} y={868} tex="\det(A-\lambda I) = 0" size={62} o={show(t, T.det, 0.5)} />
          <Svg>
            <g opacity={barsO} stroke={WH} strokeWidth={4} strokeLinecap="round">
              <line x1={HD.x - w} x2={HD.x - w} y1={HD.y - 122} y2={HD.y + 122} />
              <line x1={HD.x + w} x2={HD.x + w} y1={HD.y - 122} y2={HD.y + 122} />
            </g>
          </Svg>
          <Num x={HD.x + w + 82} y={HD.y} tex="= 0" size={62} o={barsO} />
          {[0, 1, 2].flatMap((i) =>
            [0, 1, 2].map((j) => {
              const q = P[INTO[i][j]];
              return <Num key={`${i}${j}`} x={lerp(HD.x + (j - 1) * HD.dx * 1.08, q.x, e)} y={lerp(HD.y + (i - 1) * HD.dy, q.y, e)} tex={LAMB(i, j)} size={HD.s} o={dIn(i * 3 + j) * clamp(1.3 - e * 2.6)} />;
            }),
          )}
          {Object.entries(P).map(([id, q]) => (
            <Num key={id} x={q.x} y={q.y} tex={q.a.tex} size={HD.p} o={clamp(e * 2.4 - 0.7)} glow={id === 'l3' ? bump(t, T.dritten + 0.1, 1.1) : 0} />
          ))}
        </div>
      ) : null}
      {[0, 1, 2].map((i) => {
        const p = (t - (T.ab + 0.1 + i * 0.3)) / 0.75;
        if (p <= 0 || p >= 1) return null;
        const y = cell(t, i, 0).y;
        const x0 = cell(t, i, 0).x - 90;
        const x1 = cell(t, i, 2).x + 90;
        const x = lerp(x0, x1, easeInOutCubic(p));
        return <div key={i} style={{position: 'absolute', left: x0, top: y - 50, width: x1 - x0, height: 100, borderRadius: 24, opacity: Math.sin(Math.PI * p), maskImage: 'linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent)', background: `radial-gradient(150px 60px at ${x - x0}px 50%, rgba(255,255,255,.42), rgba(255,255,255,0))`}} />;
      })}
    </>
  );
};

/* ---------- Teile, die einzeln erscheinen oder aus der Matrix heranfliegen ---------- */

type Src = P2 & {s: number};
// Setzt eine Formelzeile Atom für Atom zusammen: `at` = Erscheinen (bzw. Abflug), `src` = Herkunft
const Assemble: React.FC<{nodes: Node[]; y: number; size: number; cx?: number; at: Record<string, number>; src?: Record<string, Src>; o?: number; arc?: number; dur?: number; glow?: Record<string, number>}> = ({nodes, y, size, cx = CX, at, src = {}, o = 1, arc = 0, dur = 0.5, glow = {}}) => {
  const t = useSec();
  if (o <= 0.01) return null;
  const L = layoutState({at: 0, nodes}, cx, y, size).atoms;
  return (
    <>
      {Object.entries(L).map(([id, q]) => {
        const t0 = at[id];
        if (t0 === undefined || t < t0) return null;
        const c = q.a.color ?? WH;
        const s = src[id];
        const g = glow[id] ? bump(t, glow[id], 0.7) : 0;
        if (!s) return <Num key={id} x={q.x} y={q.y + (1 - show(t, t0, 0.35)) * 12} tex={q.a.tex} size={size} color={c} o={show(t, t0, 0.35) * o} glow={g} />;
        const e = easeInOutCubic(clamp((t - t0) / dur));
        return <Num key={id} x={lerp(s.x, q.x, e)} y={lerp(s.y, q.y, e) - Math.sin(Math.PI * e) * arc} tex={q.a.tex} size={size} color={c} k={lerp(s.s / size, 1, e)} o={clamp((t - t0) / 0.12) * o} glow={Math.max(g, Math.sin(Math.PI * e) * 0.6)} />;
      })}
    </>
  );
};
const Fly: React.FC<{tex: string; color: string; from: Src; to: Src; at: number; dur?: number; arc?: number; arcX?: number; color0?: string}> = ({tex, color, color0, from, to, at, dur = 0.7, arc = 0, arcX = 0}) => {
  const t = useSec();
  const q = (t - at) / dur;
  if (q <= 0 || q >= 1.15) return null;
  const e = easeInOutCubic(clamp(q));
  const s = Math.sin(Math.PI * e);
  const size = Math.max(from.s, to.s);
  return <Num x={lerp(from.x, to.x, e) + s * arcX} y={lerp(from.y, to.y, e) - s * arc} tex={tex} size={size} color={color0 ? mix(color0, color, e) : color} k={lerp(from.s, to.s, e) / size} o={q > 1 ? clamp((1.15 - q) / 0.15) : 1} glow={s * 0.8} />;
};

/* ---------- Szene 2: Zeilensummen ---------- */

const RS = 92;
// Wortzeiten: n = die drei Zahlen, p = die beiden Plus, e = „=“, r = „sechs“
const ROWS = [
  {n: [SW(4, 'Four'), SW(4, 'one'), SW(4, 'one', 1)], p: [SW(4, 'plus'), SW(4, 'plus', 1)], e: SW(4, 'equals'), r: SW(4, 'six'), from: T.r1 - 0.45, end: SE(4)},
  {n: [SW(5, 'One'), SW(5, 'three'), SW(5, 'two')], p: [SW(5, 'plus'), SW(5, 'plus', 1)], e: SW(5, 'equals'), r: SW(5, 'six'), from: T.r2 - 0.4, end: SE(5)},
  {n: [SA(6) + 0.27, SA(6) + 0.44, SA(6) + 0.61], p: [SA(6) + 0.42, SA(6) + 0.59], e: SW(6, 'up'), r: SW(6, 'six'), from: T.r3 - 0.4, end: SE(6)},
].map((r, i, all) => ({...r, to: all[i + 1] ? all[i + 1].from : r.end + 1.0}));
const rowNodes = (i: number): Node[] => [a('n0', `${MAT[i][0]}`), a('p0', '+'), a('n1', `${MAT[i][1]}`), a('p1', '+'), a('n2', `${MAT[i][2]}`), a('e', '='), a('r', `${ROWSUM[i]}`)];
const SIDE_X = 800;
const T_SIDE = T.mult - 0.5; // Ende der Szene mit den Summen neben der Matrix
const LAM_S = 118;
const RowSums: React.FC = () => {
  const t = useSec();
  if (t < T.r1 - 0.6 || t > T.mult) return null;
  const S = MST[1];
  const tt = S.at + 2; // Matrix liegt still
  const lam = layoutState(LAM[0], CX, RY, LAM_S).atoms.six;
  const m = T.summe;
  const all = Math.max(bump(t, T.trick - 0.1, 0.9), bump(t, T.gleich - 0.1, 1.2));
  const oSide = hide(t, m + 0.1, 0.35);
  return (
    <>
      {ROWS.map((r, i) => {
        const y = cell(tt, i, 0).y;
        const x0 = cell(tt, i, 0).x - 68;
        const x1 = cell(tt, i, 2).x + 68;
        const e = ease(t, r.from, 0.45);
        const o = e * (1 - 0.75 * ease(t, r.end + 0.55, 0.4)) + 0.6 * all;
        const calc = layoutState({at: 0, nodes: rowNodes(i)}, CX, RY, RS).atoms;
        const src: Record<string, Src> = {n0: cell(tt, i, 0), n1: cell(tt, i, 1), n2: cell(tt, i, 2)};
        const fly = r.end + 0.12;
        const arrived = t > fly + 0.6;
        const arrow = ease(t, fly + 0.1, 0.45);
        const merge = easeInOutCubic(clamp((t - m) / 0.65));
        return (
          <React.Fragment key={i}>
            {o * oSide > 0.01 ? <div style={{position: 'absolute', left: x0, top: y - 50, width: (x1 - x0) * e, height: 100, boxSizing: 'border-box', borderRadius: 24, border: `3px solid ${rgba(BL, 0.75)}`, background: rgba(BL, 0.16), boxShadow: `0 0 26px ${rgba(BL, 0.3)}`, opacity: clamp(o) * oSide}} /> : null}
            <Svg o={arrow * oSide}>
              <g stroke={C.vec} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none">
                <line x1={650} y1={y} x2={650 + 88 * arrow} y2={y} />
                <path d={`M ${650 + 88 * arrow - 16} ${y - 13} l 16 13 l -16 13`} />
              </g>
            </Svg>
            <Assemble
              nodes={rowNodes(i)}
              y={RY}
              size={RS}
              at={{n0: r.n[0] - 0.42, p0: r.p[0], n1: r.n[1] - 0.42, p1: r.p[1], n2: r.n[2] - 0.42, e: r.e, ...(t < fly ? {r: r.r} : {})}}
              src={src}
              glow={{r: r.r}}
              o={hide(t, fly + 0.05, 0.35)}
            />
            {!arrived ? <Fly tex="6" color={WH} from={{x: calc.r.x, y: calc.r.y, s: RS}} to={{x: SIDE_X, y, s: 92}} at={fly} dur={0.6} arc={-10} arcX={60} /> : null}
            {arrived && t < m + 1.0 ? <Num x={lerp(SIDE_X, lam.x, merge)} y={lerp(y, lam.y, merge)} tex="6" size={LAM_S} k={lerp(92 / LAM_S, 1, merge)} color={mix(WH, BL, merge)} glow={Math.max(all, Math.sin(Math.PI * merge))} o={hide(t, m + 0.75, 0.2)} /> : null}
          </React.Fragment>
        );
      })}
    </>
  );
};

/* ---------- λ₁ = 6: entsteht, wandert in die Merkzeile, landet im Endergebnis ---------- */

const lam1 = (o: number, arcX = 0): Node[] => [a('l', L1, BL, {o, arcX}), a('e', '=', WH, {o, arcX}), a('six', '6', BL, {arcX})];
const FIN_Y = 755;
const FIN_X = [240, 515, 790];
const FIN_S = 64;
const LAM: MState[] = [
  {at: T.summe + 0.45, dur: 0.05, nodes: lam1(0)},
  {at: T.eigen - 0.15, dur: 0.5, nodes: lam1(1)},
  {at: T.warum - 0.1, dur: 0.75, nodes: [], rows: [abs(lam1(1), MEMO_Y, MEMO_S, RY, LAM_S, CX)]},
  // rückt zur Seite, solange λ₂ + λ₃ = 4 daneben steht
  {at: T.legS, dur: 0.7, nodes: [], rows: [abs(lam1(1), MEMO_Y, MEMO_S, RY, LAM_S, 347)]},
  {at: T.dran + 0.6, dur: 0.7, nodes: [], rows: [abs(lam1(1), MEMO_Y, MEMO_S, RY, LAM_S, CX)]},
  {at: T.alle - 0.3, dur: 0.8, nodes: [], rows: [abs(lam1(1, -110), FIN_Y, FIN_S, RY, LAM_S, FIN_X[0])]},
];
const Lam1: React.FC = () => {
  const t = useSec();
  const o = 1 - ctaOut(t);
  if (t < LAM[0].at || o <= 0.01) return null;
  return <Morph t={t} states={LAM} cx={CX} cy={RY} size={LAM_S} o={o} />;
};

// Rahmen, der eine Formel begleitet (Lage aus zwei Morph-Zuständen gemischt)
const rowBox = (st: MState, cy: number, size: number) => {
  const L = layoutState(st, CX, cy, size);
  const v = Object.values(L.atoms).filter((q) => (q.a.o ?? 1) > 0.01);
  const x0 = Math.min(...v.map((q) => q.x - q.w / 2));
  const x1 = Math.max(...v.map((q) => q.x + q.w / 2));
  const f = (v[0]?.k ?? 1) * size;
  return {x: (x0 + x1) / 2, y: v[0].y, w: x1 - x0 + f * 0.75, h: f * 1.6};
};
const Frame: React.FC<{states: MState[]; cy: number; size: number; at: number; out: number; color: string; memo?: number}> = ({states, cy, size, at, out, color, memo}) => {
  const t = useSec();
  const o = show(t, at, 0.45) * hide(t, out, 0.4);
  if (o <= 0.01) return null;
  const k = stateIndex(states, t);
  if (k < 0) return null;
  const q = rowBox(states[k], cy, size);
  const p = k > 0 ? rowBox(states[k - 1], cy, size) : q;
  const e = easeInOutCubic(clamp((t - states[k].at) / (states[k].dur ?? 0.6)));
  const b = {x: lerp(p.x, q.x, e), y: lerp(p.y, q.y, e), w: lerp(p.w, q.w, e), h: lerp(p.h, q.h, e)};
  const calm = memo ? ease(t, memo, 0.7) : 0; // in der Merkzeile zurückhaltend
  const g = bump(t, at, 1.1);
  return <div style={{position: 'absolute', left: b.x - b.w / 2, top: b.y - b.h / 2, width: b.w, height: b.h, boxSizing: 'border-box', borderRadius: lerp(28, 20, calm), border: `3px solid ${rgba(color, lerp(0.95, 0.5, calm))}`, background: `rgba(16,20,50,.55)`, boxShadow: `0 0 ${24 + 50 * g}px ${rgba(color, 0.25 + 0.3 * g - 0.15 * calm)}`, opacity: o, transform: `scale(${0.95 + 0.05 * o})`}} />;
};
const NOTE: React.CSSProperties = {fontFamily: F.body, fontWeight: 500, fontSize: 36, color: C.vec};

/* ---------- Szene 3: A · (1,1,1) = 6 · (1,1,1) ---------- */

const VS = 0.86;
const VX = {dot: 459, v: 545, eq: 647, res: 748, six: 713, dot2: 756, v2: 838};
const Vec: React.FC<{x: number; y: number; items: {tex: string; o?: number; g?: number; c?: string}[]; o: number}> = ({x, y, items, o}) =>
  o <= 0.01 ? null : (
    <>
      <Svg o={o}>
        {paren(x - 37, y, 296 * VS, -1, 0.7)}
        {paren(x + 37, y, 296 * VS, 1, 0.7)}
      </Svg>
      {items.map((it, i) => (
        <Num key={i} x={x} y={y + (i - 1) * DY * VS} tex={it.tex} size={DIGIT * VS} o={o * (it.o ?? 1)} glow={it.g} color={it.c} />
      ))}
    </>
  );
const mAt = (i: number) => T.einsen + 0.15 + i * 0.95; // Zeile mal Vektor
const WhyVec: React.FC = () => {
  const t = useSec();
  if (t < T.mult - 0.3 || t > T.wie + 0.5) return null;
  const o = hide(t, T.wie - 0.25, 0.4);
  const y = MST[2].my;
  const inV = ease(t, T.vektor - 0.2, 0.6);
  const e = easeInOutCubic(clamp((t - T.sechs + 0.35) / 0.8)); // Sechs wird ausgeklammert
  const row = (i: number) => ease(t, mAt(i), 0.25) * (1 - ease(t, mAt(i) + 0.8, 0.2));
  const resX = lerp(VX.res, VX.v2, e);
  const same = bump(t, T.sechs + 0.9, 1.2);
  const ones = bump(t, T.einsen - 0.05, 0.8);
  // Zuordnung: Rechnung oben, Definition unten
  const MAP: {x: number; tex: string; at: number; c: string}[] = [
    {x: MST[2].mx, tex: 'A', at: T.def - 0.1, c: WH},
    {x: VX.v, tex: 'v', at: T.def + 0.2, c: WH},
    {x: VX.eq, tex: '=', at: T.def + 0.4, c: WH},
    {x: VX.six, tex: '\\lambda', at: T.defL - 0.1, c: BL},
    {x: VX.v2, tex: 'v', at: T.def + 0.4, c: WH},
  ];
  const DY0 = 860;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity: o}}>
      {[0, 1, 2].map((i) => {
        const g = row(i);
        const yy = y + (i - 1) * DY * VS;
        return g > 0.01 ? (
          <div key={i} style={{position: 'absolute', left: MST[2].mx - DX * VS - 52, top: yy - 41, width: 2 * DX * VS + 104, height: 82, boxSizing: 'border-box', borderRadius: 22, border: `3px solid ${rgba(BL, 0.75)}`, background: rgba(BL, 0.16), opacity: g}} />
        ) : null;
      })}
      <Num x={VX.dot + 60 * (1 - inV)} y={y} tex="\cdot" size={80} o={inV} />
      <Vec x={VX.v + 90 * (1 - inV)} y={y} items={[0, 1, 2].map((i) => ({tex: '1', g: Math.max(ones, row(0), row(1), row(2), same) * 0.8}))} o={inV} />
      <Num x={VX.eq} y={y} tex="=" size={70} o={show(t, mAt(0) + 0.1, 0.4)} />
      <Vec x={resX} y={y} items={[0, 1, 2].map((i) => ({tex: e > 0 ? '1' : '6', o: e > 0 ? clamp(e * 2.5 - 1) : show(t, mAt(i) + 0.45, 0.3), g: e > 0 ? same * 0.8 : bump(t, mAt(i) + 0.45, 0.5)}))} o={show(t, mAt(0) + 0.15, 0.4)} />
      {e > 0 && e < 1
        ? [0, 1, 2].map((i) => <Num key={i} x={lerp(VX.res, VX.six, e)} y={lerp(y + (i - 1) * DY * VS, y, e)} tex="6" size={DIGIT * VS} color={mix(WH, BL, e)} glow={Math.sin(Math.PI * e) * 0.6} />)
        : null}
      {e >= 1 ? <Num x={VX.six} y={y} tex="6" size={DIGIT * VS} color={BL} glow={Math.max(bump(t, T.sechs + 0.4, 0.9), bump(t, T.defL, 1.4))} /> : null}
      <Num x={VX.dot2} y={y} tex="\cdot" size={80} o={clamp(e * 3 - 2)} />
      {[0, 1, 2].map((i) => {
        const q = show(t, mAt(i) + 0.1, 0.3) * hide(t, i < 2 ? mAt(i + 1) - 0.1 : T.sechs + 0.5, 0.2);
        return <Num key={i} x={CX} y={760} tex={`${MAT[i].map((v) => `${v}\\cdot 1`).join(' + ')} = 6`} size={60} o={q} />;
      })}
      <Svg>
        {MAP.map((m, i) => {
          const p = ease(t, m.at - 0.05, 0.45);
          return p > 0.01 && m.tex !== '=' ? <line key={i} x1={m.x} x2={m.x} y1={i === 3 ? y + 60 : y + 172} y2={lerp(i === 3 ? y + 60 : y + 172, DY0 - 66, p)} stroke={m.c === BL ? BL : C.vec} strokeWidth={3.5} strokeDasharray="3 12" strokeLinecap="round" opacity={0.9} /> : null;
        })}
      </Svg>
      {MAP.map((m, i) => (
        <Num key={i} x={m.x} y={DY0} tex={m.tex} size={m.tex === '=' ? 64 : 90} color={m.c} o={show(t, m.at + 0.15, 0.4)} glow={m.tex === 'v' ? bump(t, T.defV, 1.1) : m.tex === '\\lambda' ? bump(t, T.defL, 1.4) : 0} />
      ))}
    </div>
  );
};

/* ---------- Szene 4: Spur ---------- */

const QS = 72;
const YS = 850; // allgemeine Gleichung
const YT = 985; // Nebenrechnung Spur
const TS = 60;
const eqS = (r: Node[], one: Node[], delay = 0): Node[] => [...one, a('l2', L2, YE), a('s2', '+'), a('l3', L3, TQ), a('e', '=', WH, {delay}), ...r];
const l1n = [a('l1', L1, BL), a('s1', '+')];
const T_TEN = SE(19) + 0.2;
const BIG = {s: 112, y1: 738, y2: 908};
// q: eigene ids im Rätsel, damit die Gleichung dort neu erscheint und nicht quer durch λ₂ · λ₃ = 3 fliegt
const sumEq = (x: string, y: string, o = 1, extra: Partial<Atom> = {}, q = ''): Node[] => [a(`${q}l2`, x, YE, {o, ...extra}), a(`${q}s2`, '+'), a(`${q}l3`, y, TQ, {o, ...extra}), a(`${q}e`, '='), a(`${q}r`, '4')];
const prodEq = (x: string, y: string, o = 1, extra: Partial<Atom> = {}): Node[] => [a('l2', x, YE, {o, ...extra}), a('s2', '\\cdot', WH, {pad: 0.16}), a('l3', y, TQ, {o, ...extra}), a('e', '='), a('r', '3')];
const QP = {pad: 0.3};
const SQ = 0.9; // lange Zeilen etwas kleiner (Safe Area)
const SUMQ: MState[] = [
  {at: T.sum - 0.1, scale: SQ, nodes: [a('l1', L1, BL), a('s1', '+'), a('l2', L2, YE), a('s2', '+'), a('l3', L3, TQ)]},
  {at: T.spur - 0.25, dur: 0.5, scale: SQ, nodes: eqS([a('r', '\\mathrm{tr}(A)', WH, {delay: 0.3})], l1n, 0.3)},
  {at: T_TEN, dur: 0.6, scale: SQ, nodes: eqS([a('r', `${TRACE}`)], l1n)},
  {at: T.kennen, dur: 0.6, scale: SQ, nodes: eqS([a('r', `${TRACE}`)], [a('l1', '6', BL), a('s1', '+')])},
  {at: T.minus, dur: 0.5, scale: 0.87, nodes: [a('l1', '6', BL), a('s1', '+'), a('l2', L2, YE), a('s2', '+'), a('l3', L3, TQ), a('m1', '-', BL, {delay: 0.3}), a('x1', '6', BL, {delay: 0.3}), a('e', '='), a('r', `${TRACE}`), a('m2', '-', BL, {delay: 0.3}), a('x2', '6', BL, {delay: 0.3})]},
  {at: T.zus4 - 0.35, dur: 0.6, into: {m2: 'r', x2: 'r'}, nodes: sumEq(L2, L3)},
  {at: T.legS, dur: 0.75, nodes: [], rows: [abs(sumEq(L2, L3), MEMO_Y, MEMO_S, YS, QS, 632)]},
  {at: T.dran + 0.25, dur: 0.6, nodes: [], rows: [abs(sumEq(L2, L3, 1, {}, 'q'), BIG.y1, BIG.s, YS, QS)]},
  {at: T.welche, dur: 0.6, nodes: [], rows: [abs(sumEq('?', '?', 0, QP, 'q'), BIG.y1, BIG.s, YS, QS)]},
];
const SPUR: Node[] = [a('sp', '\\mathrm{tr}(A)'), a('e', '='), a('n0', `${MAT[0][0]}`), a('p0', '+'), a('n1', `${MAT[1][1]}`), a('p1', '+'), a('n2', `${MAT[2][2]}`), a('e2', '='), a('r', `${TRACE}`)];
const Trace: React.FC = () => {
  const t = useSec();
  if (t < T.wie || t > T.prod) return null;
  const tt = MST[3].at + 2;
  const q = (k: number) => show(t, T.beiden + 0.35 * k, 0.45) * hide(t, SE(16) + 0.15, 0.35);
  const o = hide(t, T_TEN + 0.1, 0.4);
  const L = layoutState({at: 0, nodes: SPUR}, CX, YT, TS).atoms;
  const line = Math.max(ease(t, T.spur - 0.05, 0.6) * (1 - ease(t, SA(18) - 0.15, 0.3)), ease(t, T.haupt - 0.15, 0.7) * (1 - ease(t, T_TEN, 0.5)));
  const grow = t < SA(18) ? ease(t, T.spur - 0.05, 0.6) : ease(t, T.haupt - 0.15, 0.7);
  const p0 = cell(tt, 0, 0);
  const p1 = cell(tt, 2, 2);
  const ex = 0.12;
  const A0 = {x: lerp(p0.x, p1.x, -ex), y: lerp(p0.y, p1.y, -ex)};
  const A1 = {x: lerp(p0.x, p1.x, 1 + ex), y: lerp(p0.y, p1.y, 1 + ex)};
  const six = layoutState(LAM[2], CX, RY, LAM_S).atoms.six;
  const l1 = layoutState(SUMQ[3], CX, YS, QS).atoms.l1;
  const ten = layoutState(SUMQ[2], CX, YS, QS).atoms.r;
  return (
    <>
      <Num x={330} y={RY} tex={`${L2} = \\;?`} size={92} color={YE} o={q(0)} />
      <Num x={710} y={RY} tex={`${L3} = \\;?`} size={92} color={TQ} o={q(1)} />
      <Svg o={line}>
        <line x1={A0.x} y1={A0.y} x2={lerp(A0.x, A1.x, grow)} y2={lerp(A0.y, A1.y, grow)} stroke={WH} strokeWidth={74} strokeOpacity={0.13} strokeLinecap="round" />
        <line x1={A0.x} y1={A0.y} x2={lerp(A0.x, A1.x, grow)} y2={lerp(A0.y, A1.y, grow)} stroke={WH} strokeWidth={5} strokeOpacity={0.55} strokeLinecap="round" style={{filter: 'drop-shadow(0 0 10px #fff)'}} />
      </Svg>
      <Assemble
        nodes={SPUR}
        y={YT}
        size={TS}
        at={{sp: SA(18) + 0.1, e: SA(18) + 0.3, n0: SW(19, 'Four') - 0.42, p0: SW(19, 'plus'), n1: SW(19, 'three') - 0.42, p1: SW(19, 'plus', 1), n2: SW(19, 'three', 1) - 0.42, e2: SW(19, 'equals'), ...(t < T_TEN ? {r: T.zehn} : {})}}
        src={{n0: p0, n1: cell(tt, 1, 1), n2: p1}}
        glow={{r: T.zehn}}
        o={o}
      />
      <Fly tex={`${TRACE}`} color={WH} from={{x: L.r.x, y: L.r.y, s: TS}} to={{x: ten.x, y: ten.y, s: QS * SQ}} at={T_TEN} dur={0.6} />
      <Fly tex="6" color={BL} from={{x: six.x, y: six.y, s: MEMO_S}} to={{x: l1.x, y: l1.y, s: QS * SQ}} at={T.kennen - 0.25} dur={0.75} arcX={-60} />
      <Num x={CX} y={YT} tex={`\\bigl|\\; -${col(BL, '6')} \\text{ on both sides}`} size={44} color={C.vec} o={show(t, T.minus + 0.1, 0.4) * hide(t, T.zus4 - 0.2, 0.3)} />
    </>
  );
};

/* ---------- Szene 5: Determinante mit Sarrus ---------- */

const PS = 58;
const PY = [832, 906, 980];
const PX = [285, 755];
const DSY = 1060;
const DSS = 49;
const T_EXT = MST[5].at + 1.2;
const prodNodes = (d: Diag, c: string): Node[] => [a('f0', `${d.f[0]}`, c), a('d0', '\\cdot', c, {pad: 0.16}), a('f1', `${d.f[1]}`, c), a('d1', '\\cdot', c, {pad: 0.16}), a('f2', `${d.f[2]}`, c), a('e', '=', c), a('r', `${d.p}`, c)];
const DSUM: Node[] = [a('det', '\\det(A)'), a('e', '='), ...DIAGS.flatMap((q, i): Node[] => [...(i > 0 ? [a(`o${i}`, q.up ? '-' : '+', q.up ? RD : GN, {pad: 0.17})] : []), a(`v${i}`, `${q.d.p}`, q.c)])];
const vAt = (i: number) => T.sumD + 0.15 + i * 0.2;
const DSUMM: MState[] = [
  {at: 0, nodes: DSUM},
  {at: T.acht - 0.35, dur: 0.6, into: Object.fromEntries(DIAGS.flatMap((_, i) => (i ? [[`o${i}`, 'v0'], [`v${i}`, 'v0']] : []))), scale: 1.35, nodes: [a('det', '\\det(A)'), a('e', '='), a('v0', `${DET}`, WH, {glow: 1})]},
];
const T_DONE = T.back;
const Sarrus: React.FC = () => {
  const t = useSec();
  if (t < T.regel - 0.2 || t > T_DONE + 1.2) return null;
  const tt = T_EXT + 1;
  const o = hide(t, T_DONE - 0.1, 0.4);
  const allOn = ease(t, D_END, 0.35) * (1 - ease(t, T.acht - 0.3, 0.5));
  const head = (k: number, at0: number) => show(t, at0 - 0.15, 0.4) * o * hide(t, T.acht + 0.1, 0.35) + 0 * k;
  return (
    <>
      <Svg o={o}>
        {[...DIAGS].map((q, i) => {
          if (t < q.at) return null;
          const c0 = cell(tt, ...q.d.cells[0]);
          const c1 = cell(tt, ...q.d.cells[2]);
          const ex = 0.12;
          const x0 = lerp(c0.x, c1.x, -ex);
          const y0 = lerp(c0.y, c1.y, -ex);
          const p = ease(t, q.at, 0.6);
          const x1 = lerp(x0, lerp(c0.x, c1.x, 1 + ex), p);
          const y1 = lerp(y0, lerp(c0.y, c1.y, 1 + ex), p);
          const act = 1 - ease(t, q.at + 1.15, 0.3);
          const k = Math.max(act, 0.24 + 0.6 * allOn);
          return (
            <g key={i} opacity={k}>
              <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={q.c} strokeWidth={66} strokeOpacity={0.17 * act} strokeLinecap="round" />
              <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={q.c} strokeWidth={6} strokeOpacity={0.8} strokeLinecap="round" style={{filter: `drop-shadow(0 0 ${4 + 8 * act}px ${q.c})`}} />
              {p < 1 ? <circle cx={x1} cy={y1} r={10} fill={q.c} style={{filter: `drop-shadow(0 0 14px ${q.c})`}} /> : null}
            </g>
          );
        })}
      </Svg>
      {[0, 1].map((k) => (
        <Centered key={k} x={PX[k]} y={757} o={head(k, k ? T.rot : T.gruen)}>
          <span style={{fontFamily: F.display, fontWeight: 700, fontSize: 36, color: k ? RD : GN, textShadow: shadow}}>{k ? '−  subtract' : '+  add'}</span>
        </Centered>
      ))}
      {DIAGS.map((q, i) => {
        const nodes = prodNodes(q.d, q.c);
        const s = (n: number) => cell(tt, ...q.d.cells[n]);
        const f = q.at + 0.42;
        return (
          <Assemble
            key={i}
            nodes={nodes}
            cx={PX[q.up ? 1 : 0]}
            y={PY[q.k]}
            size={PS}
            at={{f0: f, d0: f + 0.42, f1: f + 0.07, d1: f + 0.48, f2: f + 0.14, e: f + 0.56, r: f + 0.64}}
            src={{f0: s(0), f1: s(1), f2: s(2)}}
            glow={{r: f + 0.64}}
            o={hide(t, T.acht + 0.1, 0.35) * o}
          />
        );
      })}
      {t < T.acht - 0.35 ? (
        <Assemble
          nodes={DSUM}
          y={DSY}
          size={DSS}
          at={{det: T.sumD - 0.1, e: T.sumD, ...Object.fromEntries(DIAGS.flatMap((_, i) => [[`v${i}`, vAt(i)], [`o${i}`, vAt(i) + 0.25]]))}}
          src={Object.fromEntries(DIAGS.map((q, i) => { const L = layoutState({at: 0, nodes: prodNodes(q.d, q.c)}, PX[q.up ? 1 : 0], PY[q.k], PS).atoms.r; return [`v${i}`, {x: L.x, y: L.y, s: PS}]; }))}
        />
      ) : (
        <Morph t={t} states={DSUMM} cx={CX} cy={DSY} size={DSS} o={hide(t, T_DONE + 0.15, 0.3)} />
      )}
    </>
  );
};

const T_P6 = T.back + 0.95;
const p3 = (r: Node[], one: Atom, delay = 0): Node[] => [one, a('s1', '\\cdot', WH, {pad: 0.16}), a('l2', L2, YE), a('s2', '\\cdot', WH, {pad: 0.16}), a('l3', L3, TQ), a('e', '=', WH, {delay}), ...r];
const PRODQ: MState[] = [
  {at: T.prod - 0.1, nodes: [a('l1', L1, BL), a('s1', '\\cdot', WH, {pad: 0.16}), a('l2', L2, YE), a('s2', '\\cdot', WH, {pad: 0.16}), a('l3', L3, TQ)]},
  {at: T.detA - 0.25, dur: 0.5, scale: 0.95, nodes: p3([a('r', '\\det(A)', WH, {delay: 0.3})], a('l1', L1, BL), 0.3)},
  {at: T.back + 0.1, dur: 0.6, nodes: p3([a('r', `${DET}`)], a('l1', L1, BL))},
  {at: T_P6, dur: 0.6, nodes: p3([a('r', `${DET}`)], a('l1', '6', BL))},
  {at: T_P6 + 0.85, dur: 0.55, nodes: [frac('fl', [a('l1', '6', BL), a('s1', '\\cdot', WH, {pad: 0.16}), a('l2', L2, YE), a('s2', '\\cdot', WH, {pad: 0.16}), a('l3', L3, TQ)], [a('d1', '6', BL)]), a('e', '='), frac('fr', [a('r', `${DET}`)], [a('d2', '6', BL)])]},
  {at: T.legP - 0.65, dur: 0.6, into: {d2: 'r'}, nodes: prodEq(L2, L3)},
  {at: T.dran, dur: 0.8, nodes: [], rows: [abs(prodEq(L2, L3), BIG.y2, BIG.s, RY, 84)]},
  {at: T.welche, dur: 0.6, nodes: [], rows: [abs(prodEq('?', '?', 0, QP), BIG.y2, BIG.s, RY, 84)]},
];
const ProdEq: React.FC = () => {
  const t = useSec();
  if (t < T.prod - 0.1 || t > T.alle + 1) return null;
  const o = t < T.gruen ? hide(t, T.regel - 0.1, 0.35) : show(t, T.back + 0.05, 0.4) * hide(t, T.alle - 0.35, 0.35);
  const six = layoutState(LAM[3], CX, RY, LAM_S).atoms.six;
  const l1 = layoutState(PRODQ[3], CX, RY, 84).atoms.l1;
  const r = layoutState(PRODQ[2], CX, RY, 84).atoms.r;
  const d = layoutState(DSUMM[1], CX, DSY, DSS).atoms.v0;
  return (
    <>
      <Frame states={PRODQ} cy={RY} size={84} at={T.legP} out={T.dran - 0.05} color={WH} />
      <Morph t={t} states={PRODQ} cx={CX} cy={RY} size={84} o={o} />
      <Fly tex={`${DET}`} color={WH} from={{x: d.x, y: d.y, s: DSS * 1.35}} to={{x: r.x, y: r.y, s: 84}} at={T.back} dur={0.7} />
      <Fly tex="6" color={BL} from={{x: six.x, y: six.y, s: MEMO_S}} to={{x: l1.x, y: l1.y, s: 84}} at={T_P6 - 0.25} dur={0.7} arcX={-50} />
    </>
  );
};

/* ---------- Szene 6: Mitraten ---------- */

const Tile: React.FC<{x: number; y: number; c: string; v: number}> = ({x, y, c, v}) => {
  const t = useSec();
  const o = show(t, T.welche + 0.3, 0.45) * hide(t, T.alle - 0.35, 0.35);
  if (o <= 0.01) return null;
  const f = clamp((t - T.auf) / 0.65);
  const e = easeInOutCubic(f);
  const open = e > 0.5;
  const sx = Math.abs(Math.cos(Math.PI * e));
  const g = bump(t, T.auf + 0.3, 1.1);
  const breathe = t < T.auf ? 0.5 + 0.5 * Math.sin((t - T.welche) * 4) : 0;
  return (
    <div style={{position: 'absolute', left: x - 58, top: y - 68, width: 116, height: 136, opacity: o, transform: `scale(${sx * (1 + 0.1 * g)}, ${1 + 0.1 * g})`}}>
      <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', borderRadius: 26, border: `4px solid ${c}`, background: rgba(c, open ? 0.24 : 0.12), boxShadow: `0 0 ${18 + 14 * breathe + 46 * g}px ${rgba(c, 0.35 + 0.3 * g)}`}} />
      <Num x={58} y={68} tex={open ? `${v}` : '?'} size={104} color={c} />
    </div>
  );
};
const Quiz: React.FC = () => {
  const t = useSec();
  if (t < T.welche || t > T.alle + 0.5) return null;
  const s0 = layoutState(SUMQ[8], CX, YS, QS).atoms;
  const s = {l2: s0.ql2, l3: s0.ql3, r: s0.qr};
  const p = layoutState(PRODQ[7], CX, RY, 84).atoms;
  const run = clamp((t - T.pause) / (SA(29) - T.pause));
  const bar = show(t, T.pause - 0.15, 0.3) * hide(t, T.auf - 0.1, 0.25);
  const gl = (at: number) => bump(t, at - 0.1, 1.0);
  return (
    <>
      {[{y: BIG.y1, g: gl(T.add4)}, {y: BIG.y2, g: gl(T.mal3)}].map((q, i) => (q.g > 0.01 ? <div key={i} style={{position: 'absolute', left: 130, width: 780, top: q.y - 88, height: 176, borderRadius: 34, background: 'rgba(255,255,255,.07)', opacity: q.g}} /> : null))}
      {[s, p].map((L, i) => (
        <React.Fragment key={i}>
          <Tile x={L.l2.x} y={L.l2.y} c={YE} v={LAMBDA[1]} />
          <Tile x={L.l3.x} y={L.l3.y} c={TQ} v={LAMBDA[2]} />
          {(() => {
            const k = springOS(clamp((t - T.haken - i * 0.25) / 0.5));
            const o = clamp(k * 1.5) * hide(t, T.alle - 0.35, 0.35);
            return k > 0 ? (
              <Svg o={o}>
                <g transform={`translate(${L.r.x + 110} ${L.r.y}) scale(${0.6 + 0.4 * k})`}>
                  <circle r={36} fill="rgba(123,234,156,.18)" stroke={GN} strokeWidth={3.5} />
                  <path d="M -15 1 l 10 11 l 20 -23" fill="none" stroke={GN} strokeWidth={6.5} strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </Svg>
            ) : null;
          })()}
        </React.Fragment>
      ))}
      {bar > 0.01 ? (
        <div style={{position: 'absolute', left: 270, width: 500, top: 1040, height: 12, borderRadius: 6, background: 'rgba(166,173,211,.22)', opacity: bar, overflow: 'hidden'}}>
          <div style={{width: `${run * 100}%`, height: '100%', borderRadius: 6, background: `linear-gradient(90deg, ${YE}, ${TQ})`}} />
        </div>
      ) : null}
    </>
  );
};

/* ---------- Szene 7: Ergebnis und Zusammenfassung ---------- */

const RULES: {l: string; r: string; tex: string}[] = [
  {l: 'Equal row sums', r: 'eigenvalue', tex: `4{+}1{+}1 \\,=\\, 1{+}3{+}2 \\,=\\, 1{+}2{+}3 \\,=\\, ${col(BL, '6')}`},
  {l: 'Trace', r: 'sum of the eigenvalues', tex: `4+3+3 \\,=\\, 10 \\,=\\, ${col(BL, '6')}+${col(YE, '1')}+${col(TQ, '3')}`},
  {l: 'Determinant', r: 'product of the eigenvalues', tex: `\\det(A) \\,=\\, 18 \\,=\\, ${col(BL, '6')}\\cdot${col(YE, '1')}\\cdot${col(TQ, '3')}`},
];
const Final: React.FC = () => {
  const t = useSec();
  const o = 1 - ctaOut(t);
  if (t < T.fertig - 0.1 || o <= 0.01) return null;
  const s0 = layoutState(SUMQ[8], CX, YS, QS).atoms;
  const s = {l2: s0.ql2, l3: s0.ql3, r: s0.qr};
  const eq = (id: string, l: string, v: number, c: string): Node[] => [a(`${id}l`, l, c), a(`${id}e`, '='), a(`${id}v`, `${v}`, c)];
  const f = T.alle + 1.15;
  const box = show(t, f, 0.5);
  const g = bump(t, f, 1.2);
  const at = T.alle - 0.35;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity: o}}>
      {box > 0.01 ? <div style={{position: 'absolute', left: 95, width: 850 - 10, top: FIN_Y - 66, height: 132, boxSizing: 'border-box', borderRadius: 30, border: `3px solid ${rgba(GN, 0.65 + 0.35 * g)}`, background: 'rgba(12,34,30,.42)', boxShadow: `0 0 ${24 + 60 * g}px ${rgba(GN, 0.2 + 0.35 * g)}`, opacity: box}} /> : null}
      <Assemble nodes={eq('b', L2, LAMBDA[1], YE)} cx={FIN_X[1]} y={FIN_Y} size={FIN_S} at={{bv: at + 0.3, bl: at + 0.75, be: at + 0.75}} src={{bv: {x: s.l2.x, y: BIG.y1, s: 104}}} dur={0.6} />
      <Assemble nodes={eq('c', L3, LAMBDA[2], TQ)} cx={FIN_X[2]} y={FIN_Y} size={FIN_S} at={{cv: at + 0.3, cl: at + 1.05, ce: at + 1.05}} src={{cv: {x: s.l3.x, y: BIG.y1, s: 104}}} dur={0.6} />
      {RULES.map((r, i) => {
        const p = show(t, T.ohne + 0.1 + i * 0.7, 0.5);
        const y = 906 + i * 136;
        return p > 0.01 ? (
          <div key={i} style={{position: 'absolute', left: 95, width: 840, top: y, transform: `translateY(-50%) translateY(${(1 - p) * 18}px)`, opacity: p, display: 'flex', alignItems: 'center', gap: 24, boxSizing: 'border-box', height: 122, padding: '0 28px', borderRadius: 26, border: '2px solid rgba(166,173,211,.32)', background: 'rgba(20,22,52,.72)'}}>
            <div style={{width: 58, height: 58, flex: 'none', borderRadius: 29, background: 'rgba(166,173,211,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.display, fontWeight: 800, fontSize: 34, color: WH}}>{i + 1}</div>
            <div style={{whiteSpace: 'nowrap'}}>
              <div style={{fontFamily: F.display, fontWeight: 700, fontSize: 36, letterSpacing: '-.015em', color: WH}}>
                {r.l} <span style={{color: C.vec, margin: '0 6px'}}>→</span> {r.r}
              </div>
              <div style={{marginTop: 6}}>
                <Tex tex={r.tex} size={36} style={{color: C.vec}} />
              </div>
            </div>
          </div>
        ) : null;
      })}
    </div>
  );
};

/* ---------- Blitz, Ton ---------- */

const Flash: React.FC = () => {
  const t = useSec();
  const fl = Math.max(bump(t, T.summe + 0.6, 0.45) * 0.8, bump(t, T.acht, 0.4) * 0.4, bump(t, T.auf + 0.3, 0.45) * 0.8, bump(t, T.alle + 1.15, 0.4) * 0.5);
  return fl > 0 ? <AbsoluteFill style={{background: C.txt, opacity: 0.07 * fl}} /> : null;
};

type S3 = [number, string, number];
const SFX: S3[] = [
  [0.02, 'click', 0.22],
  [T.det, 'tick', 0.1],
  [T.mat, 'tick', 0.1],
  [T.poly + 0.2, 'whoosh', 0.14],
  [T.ab - 0.05, 'collapse', 0.14],
  ...[0, 1, 2].map((i): S3 => [T.ab + 0.2 + i * 0.3, 'tick', 0.12]),
  ...ROWS.map((r): S3 => [r.from + 0.05, 'whoosh', 0.14]),
  ...ROWS.flatMap((r) => r.n.map((x): S3 => [x, 'tick', 0.12])),
  ...ROWS.map((r): S3 => [r.r, 'click', 0.2]),
  [T.summe + 0.05, 'whoosh', 0.18],
  [T.summe + 0.6, 'lock_hi', 0.32],
  [T.eigen, 'accent', 0.16],
  [T.vektor - 0.1, 'whoosh', 0.12],
  ...[0, 1, 2].map((i): S3 => [mAt(i) + 0.45, 'tick', 0.14]),
  [T.sechs + 0.35, 'click', 0.22],
  [T.defL, 'accent_small', 0.16],
  [T.haupt - 0.1, 'whoosh', 0.14],
  [SW(19, 'Four'), 'tick', 0.14],
  [SW(19, 'three'), 'tick', 0.14],
  [SW(19, 'three', 1), 'tick', 0.14],
  [T.zehn, 'click', 0.2],
  [T.kennen + 0.45, 'tick', 0.16],
  [T.zus4, 'lock', 0.24],
  [T.legS + 0.1, 'whoosh', 0.12],
  [MST[5].at + 0.1, 'whoosh', 0.18],
  ...DIAGS.map((q): S3 => [q.at, 'whoosh', 0.17]),
  ...DIAGS.map((q): S3 => [q.at + 1.05, 'tick', 0.16]),
  [T.acht, 'lock', 0.28],
  [T_P6 + 0.4, 'tick', 0.16],
  [T.legP, 'lock', 0.24],
  [T.dran + 0.1, 'whoosh', 0.14],
  [T.welche + 0.3, 'click', 0.18],
  [T.auf + 0.05, 'whoosh', 0.18],
  [T.auf + 0.33, 'lock_hi', 0.34],
  [T.haken, 'tick', 0.18],
  [T.haken + 0.25, 'accent_small', 0.2],
  [T.alle + 1.15, 'lock_hi', 0.26],
  ...[0, 1, 2].map((i): S3 => [T.ohne + 0.15 + i * 0.7, 'tick', 0.14]),
  [T.cta - 0.1, 'swell', 0.28],
];

/* ---------- Komposition ---------- */

export type EWProps = {music: boolean; voice: boolean; check?: boolean};

// Prüfung: alle Zustände auf Breite und Ränder, Zeitfolge der Zustände, Matrix in der Safe Area
const checkAll = () => {
  const errs: string[] = [];
  const all: [string, MState[], number, number][] = [
    ['λ₁', LAM, RY, LAM_S],
    ['Summe', SUMQ, YS, QS],
    ['Produkt', PRODQ, RY, 84],
    ['det', DSUMM, DSY, DSS],
    ['Spur', [{at: 0, nodes: SPUR}], YT, TS],
    ['Polynom', [{at: 0, nodes: POLY}], HD.y, HD.p],
  ];
  all.forEach(([name, sts, cy, size]) =>
    sts.forEach((st, i) => {
      const L = layoutState(st, CX, cy, size);
      const v = Object.values(L.atoms);
      const right = Math.max(...v.map((q) => q.x + q.w / 2));
      const left = Math.min(...v.map((q) => q.x - q.w / 2));
      if (right > 936 || left < 90 || L.width > 846) errs.push(`${name} ${i} (t=${st.at.toFixed(2)}): Rand ${Math.round(left)}–${Math.round(right)}`);
      const p = sts[i - 1];
      if (p && st.at < p.at + (p.dur ?? 0.6) * 0.95) errs.push(`${name} ${i}: Übergang bei t=${st.at.toFixed(2)} beginnt vor dem Ende des vorigen`);
    }),
  );
  DIAGS.forEach((q, i) => {
    const L = layoutState({at: 0, nodes: prodNodes(q.d, q.c)}, PX[q.up ? 1 : 0], PY[q.k], PS);
    if (L.width > 400) errs.push(`Produkt ${i} zu breit`);
    // Linie läuft exakt durch die Mitte des mittleren Feldes
    const [c0, c1, c2] = q.d.cells.map(([r, s]) => cell(T_EXT + 1, r, s));
    if (Math.hypot((c0.x + c2.x) / 2 - c1.x, (c0.y + c2.y) / 2 - c1.y) > 0.01) errs.push(`Diagonale ${i} nicht gerade`);
    const nx = DIAGS[i + 1];
    if (nx && nx.at < q.at + 1.25) errs.push(`Diagonale ${i + 1} beginnt zu früh`);
  });
  if (D_END > T.sumD + 0.05) errs.push(`Summe beginnt vor dem Ende der Diagonalen (${D_END.toFixed(2)} > ${T.sumD.toFixed(2)})`);
  if (mAt(2) + 0.8 > T.sechs - 0.3) errs.push(`Zeile mal Vektor endet zu spät (${(mAt(2) + 0.8).toFixed(2)} > ${(T.sechs - 0.35).toFixed(2)})`);
  MST.forEach((m, i) => {
    const l = m.mx - (DX + 62) * m.s - (m.name ? 150 * m.s : 40);
    const r = m.mx + (DX * (m.ext ? 3 : 1) + 62) * m.s + 30;
    if (l < 60 || r > 940 || m.my - (DY + 60) * m.s < 330 || (i && m.at < MST[i - 1].at + (MST[i - 1].dur ?? 0))) errs.push(`Matrix ${i}: ${Math.round(l)}–${Math.round(r)}`);
  });
  if (errs.length) throw new Error('PRUEFUNG: ' + errs.join(' ; '));
};

const Stage: React.FC = () => {
  const t = useSec();
  const note = show(t, T.eigen + 0.75, 0.45) * hide(t, T.warum - 0.15, 0.3);
  return (
    <>
      <Hook />
      <RowSums />
      <Sarrus />
      <Trace />
      <WhyVec />
      <Matrix />
      <Frame states={LAM} cy={RY} size={LAM_S} at={T.eigen + 0.15} out={T.alle - 0.35} color={BL} memo={T.warum - 0.1} />
      <Final />
      <Lam1 />
      <Centered y={1045} o={note}>
        <div style={NOTE}>Only works if all row sums are equal.</div>
      </Centered>
      <Frame states={SUMQ} cy={YS} size={QS} at={T.zus4 + 0.35} out={T.dran - 0.05} color={WH} memo={T.legS} />
      {t > T.sum - 0.2 && t < T.alle + 0.5 ? <Morph t={t} states={SUMQ} cx={CX} cy={YS} size={QS} o={hide(t, T.alle - 0.35, 0.35)} /> : null}
      <ProdEq />
      <Quiz />
    </>
  );
};

export const VideoEW: React.FC<EWProps> = ({music, voice, check}) => {
  useTexFonts();
  const ready = useTexReady();
  if (ready && check) checkAll();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Backdrop gx={540} gy={820} strength={0.85} />
      <GridBg />
      {ready ? <Stage /> : null}
      <Cta />
      <AppPill />
      <LogoCta />
      <Subtitles />
      <Flash />
      <Grain />
      {SFX.map(([t0, name, vol], i) => (
        <Sequence key={`sfx-${i}`} from={sec(Math.max(0, t0))} durationInFrames={sec(3.5)} layout="none">
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol * (voice ? 0.55 : 0.8)} />
        </Sequence>
      ))}
      {music ? <Audio src={staticFile(MUSIC)} volume={voice ? 0.22 : 0.5} /> : null}
      {voice
        ? VOICE_PIECES.map((p, k) => (
            <Sequence key={`v${k}`} from={sec(p.start)} durationInFrames={sec(p.a1 - p.a0)} layout="none">
              <Audio src={staticFile(VOICE)} trimBefore={sec(p.a0)} trimAfter={sec(p.a1)} />
            </Sequence>
          ))
        : null}
    </AbsoluteFill>
  );
};
