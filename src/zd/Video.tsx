// Klausurvideo „4×4-Determinante“: det A = 5 mit sechs Zeilenoperationen, ohne Unterdeterminanten.
// Weg: Laplace und Sarrus helfen nicht → Z_i ← Z_i + c·Z_j lässt die Determinante gleich → erste Zeile abziehen → erste Zeile leeren → Dreiecksmatrix → Diagonale.
// Eine Matrix bleibt die ganze Zeit auf der Bühne, jede Zahl behält ihren Platz in Zeile und Spalte.
// Farben: Blau = Zeile, die abgezogen wird, Gelb = Zeile, die sich ändert, Türkis = Nullen, Grün = Diagonale und Ergebnis.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import 'katex/dist/katex.min.css';
import {C} from '../theme';
import {F, useTexFonts} from '../fonts';
import {bump, clamp, easeInOutCubic, lerp} from '../math';
import {Backdrop, Grain, useSec} from '../ui';
import {A as SA, E as SE, MUSIC, T, TOTAL, VOICE, VOICE_PIECES} from './timeline';
import {hide, layoutState, MState, Node, rgba, show, useTexReady} from './kit';
import {ease} from './common';
import {AppPill, Cta, GridBg, LogoCta, Subtitles} from './shell';
import {a, Assemble, BL, checkMorphs, CX, Fly, GN, Heading, Label, Num, RD, Sfx, Sound, Svg, TQ, WH, YE} from './fx';
import {A, det, minor, OPS, STEPS} from './matrix';
import {TX} from './text';

const ctaOut = (t: number) => ease(t, T.cta - 0.5, 0.35);
const I4 = [0, 1, 2, 3];
const R = (i: number | string) => `${TX.row}_{${i}}`;

/* ---------- Lage der Matrix ---------- */

type Pos = {cx: number; cy: number; dx: number; dy: number; s: number; b: number}; // b: Abstand der Striche
const HOOK: Pos = {cx: 405, cy: 682, dx: 142, dy: 118, s: 88, b: 0.72};
const MAIN: Pos = {cx: 545, cy: 582, dx: 148, dy: 98, s: 72, b: 1.08};
const RES: Pos = {cx: 402, cy: 652, dx: 130, dy: 112, s: 82, b: 0.72};
const PK: [number, number, Pos][] = [[-1, 0.1, HOOK], [T.prop - 0.25, 0.8, MAIN], [T.again, 0.85, RES]];
const posAt = (t: number): Pos => {
  let p = PK[0][2];
  for (let k = 1; k < PK.length; k++) {
    const e = easeInOutCubic(clamp((t - PK[k][0]) / PK[k][1]));
    const q = PK[k][2];
    p = {cx: lerp(p.cx, q.cx, e), cy: lerp(p.cy, q.cy, e), dx: lerp(p.dx, q.dx, e), dy: lerp(p.dy, q.dy, e), s: lerp(p.s, q.s, e), b: lerp(p.b, q.b, e)};
  }
  return p;
};
const cell = (p: Pos, i: number, j: number) => ({x: p.cx + (j - 1.5) * p.dx, y: p.cy + (i - 1.5) * p.dy});

/* ---------- Zeilenoperationen ---------- */

const RUN = OPS.map((o, k) => ({...o, at: k < 3 ? T.ops1[k] : T.ops2[k - 3], d: k < 3 ? T.dur1[k] : T.dur2[k - 3]}));
type Run = (typeof RUN)[number];
// Phasen einer Operation, als Anteil ihrer Dauer
const GO = 0.1; // Kopien lösen sich
const HERE = 0.36; // stehen in der Rechnung
const RESULT = 0.46; // Ergebnis erscheint
const BACK = 0.68; // Ergebnis wandert zurück
const LAND = 0.92;
const land = (r: Run) => r.at + LAND * r.d;
const stepAt = (t: number) => (t > T.again ? 0 : RUN.filter((r) => t >= land(r)).length);
const CALC_Y = 890;
const SUM_Y = 966;
const calcX = (j: number, src: number) => ({l: cell(MAIN, 0, j).x - (src < 0 ? 61 : 38), m: cell(MAIN, 0, j).x - (src < 0 ? 33 : 0), r: cell(MAIN, 0, j).x + (src < 0 ? 27 : 38)});
const CS = 42;

const Calc: React.FC<{r: Run; k: number}> = ({r, k}) => {
  const t = useSec();
  const q = (t - r.at) / r.d;
  if (q <= 0 || q >= 1.12) return null;
  const at = (x: number) => r.at + x * r.d;
  const M = STEPS[k];
  const N = STEPS[k + 1];
  const o = hide(t, at(BACK), 0.12 * r.d);
  return (
    <>
      {I4.map((j) => {
        const v = M[r.dst][j];
        const w = M[r.src][j];
        const x = calcX(j, w);
        const d0 = at(GO) + j * 0.03 * r.d;
        const e = easeInOutCubic(clamp((t - d0) / ((HERE - GO) * r.d)));
        const f0 = cell(MAIN, r.dst, j);
        const f1 = cell(MAIN, r.src, j);
        const go = clamp((t - d0) / 0.12) * o;
        const res = show(t, at(RESULT) + j * 0.03 * r.d, 0.3) * (t < at(BACK) ? 1 : 0);
        const cx = cell(MAIN, 0, j).x;
        const vs = 58;
        const neg = N[r.dst][j] < 0 ? 16 : 0;
        return (
          <React.Fragment key={j}>
            <Num x={lerp(f0.x, x.l, e)} y={lerp(f0.y, CALC_Y, e)} tex={`${v}`} size={MAIN.s} k={lerp(1, CS / MAIN.s, e)} color={YE} o={go} glow={0.5 * Math.sin(Math.PI * e)} />
            <Num x={x.m} y={CALC_Y} tex="-" size={CS} color={RD} o={show(t, at(HERE - 0.06), 0.25) * o} />
            <Num x={lerp(f1.x, x.r, e)} y={lerp(f1.y, CALC_Y, e)} tex={w < 0 ? `(${w})` : `${w}`} size={MAIN.s} k={lerp(1, CS / MAIN.s, e)} color={BL} o={go} glow={0.5 * Math.sin(Math.PI * e)} />
            <Num x={cx - 30 - neg} y={SUM_Y} tex="=" size={CS} o={show(t, at(RESULT), 0.25) * o} />
            <Num x={cx + 22 + neg / 4} y={SUM_Y} tex={`${N[r.dst][j]}`} size={vs} color={N[r.dst][j] === 0 ? TQ : WH} o={res} glow={bump(t, at(RESULT) + 0.05, 0.6)} />
            <Fly tex={`${N[r.dst][j]}`} color={N[r.dst][j] === 0 ? TQ : WH} from={{x: cx + 22 + neg / 4, y: SUM_Y, s: vs}} to={{x: f0.x, y: f0.y, s: MAIN.s}} at={at(BACK) + j * 0.02 * r.d} dur={(LAND - BACK - 0.03) * r.d} fade />
          </React.Fragment>
        );
      })}
    </>
  );
};
const opTex = (r: Run) => `\\textcolor{${YE}}{${R(r.dst + 1)}} \\;\\leftarrow\\; \\textcolor{${YE}}{${R(r.dst + 1)}} - \\textcolor{${BL}}{${R(r.src + 1)}}`;
const OpLine: React.FC = () => {
  const t = useSec();
  return (
    <>
      {RUN.map((r, k) => {
        const nx = RUN[k + 1];
        const end = k === 2 || k === 5 ? r.at + r.d + 0.5 : nx.at - 0.05;
        const o = show(t, r.at - (k === 0 || k === 3 ? 0.45 : 0.02), 0.25) * hide(t, end, 0.15);
        return <Num key={k} x={545} y={1080} tex={opTex(r)} size={58} o={o} />;
      })}
      {[0, 3].map((k) => {
        const o = show(t, RUN[k].at - 0.2, 0.4) * hide(t, RUN[k + 2].at + RUN[k + 2].d + 0.5, 0.3);
        return <Pill key={k} x={545} y={1172} o={o} text={TX.same} g={[0, 1, 2].reduce((s, i) => Math.max(s, bump(t, land(RUN[k + i]), 0.6)), 0)} />;
      })}
    </>
  );
};
const Pill: React.FC<{x: number; y: number; o: number; text: string; g?: number}> = ({x, y, o, text, g = 0}) =>
  o <= 0.01 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', opacity: o, padding: '12px 30px', borderRadius: 40, border: `2px solid ${rgba(GN, 0.4 + 0.5 * g)}`, background: rgba(GN, 0.08 + 0.1 * g), boxShadow: `0 0 ${30 * g}px ${rgba(GN, 0.4 * g)}`, fontFamily: F.display, fontWeight: 700, fontSize: 36, letterSpacing: '-.01em', color: GN, whiteSpace: 'nowrap'}}>
      ✓ {text}
    </div>
  );

/* ---------- Die Matrix ---------- */

const UPPER = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
const Matrix: React.FC = () => {
  const t = useSec();
  const out = 1 - ctaOut(t);
  if (out <= 0.01) return null;
  const p = posAt(t);
  const k = stepAt(t);
  const M = STEPS[k];
  const sw = t < T.again ? 1 : ease(t, T.again + 0.05, 0.5); // Dreiecksmatrix → Ausgangsmatrix
  const calc = RUN.findIndex((r) => t >= r.at - 0.1 && t < r.at + r.d + 0.05);
  const r = calc >= 0 ? RUN[calc] : null;
  const bars = p.dx * 1.5 + p.s * p.b;
  const h = p.dy * 2 + p.s * 0.02;
  const dimProp = 1 - 0.62 * show(t, T.prop + 0.3, 0.5) * hide(t, T.work, 0.5); // Eigenschaft im Vordergrund
  const triOn = ease(t, T.tri - 0.5, 0.6) * (1 - ease(t, T.diag - 0.4, 0.5));
  const dimOff = ease(t, T.diag - 0.2, 0.6) * (1 - ease(t, T.again, 0.4));
  const ones = bump(t, T.ones - 0.2, 1.6);
  const diagHook = bump(t, 0.05, 1.8);
  const rowLab = show(t, T.prop + 0.1, 0.5) * hide(t, T.diag - 0.4, 0.4);
  const band = (i: number, c: string, o: number) => (o <= 0.01 ? null : <div key={`b${i}${c}`} style={{position: 'absolute', left: p.cx - bars + 14, top: cell(p, i, 0).y - p.dy * 0.46, width: 2 * bars - 28, height: p.dy * 0.92, borderRadius: 18, border: `2px solid ${rgba(c, 0.6)}`, boxSizing: 'border-box', background: rgba(c, 0.15), opacity: o}} />);
  const bandO = (q: Run) => show(t, q.at - 0.1, 0.25) * hide(t, q.at + q.d - 0.1, 0.2);
  const path = I4.map((i) => cell(p, i, i));
  const run = ease(t, T.diag, 0.95);
  const lineO = clamp((t - T.diag) * 6) * (1 - ease(t, T.again - 0.1, 0.4));
  const len = Math.hypot(path[3].x - path[0].x, path[3].y - path[0].y);
  return (
    <div style={{opacity: out}}>
      <div style={{opacity: dimProp}}>
        {RUN.map((q) => [band(q.src, BL, bandO(q)), band(q.dst, YE, bandO(q))])}
        {triOn > 0.01 ? (
          <Svg o={triOn}>
            <path d={`M ${cell(p, 0, 0.18).x} ${cell(p, -0.44, 0).y} L ${cell(p, 0, 3.36).x} ${cell(p, -0.44, 0).y} L ${cell(p, 0, 3.36).x} ${cell(p, 2.74, 0).y} Z`} fill={rgba(TQ, 0.16)} stroke={TQ} strokeOpacity={0.8} strokeWidth={3} strokeLinejoin="round" style={{filter: `drop-shadow(0 0 14px ${rgba(TQ, 0.5)})`}} />
          </Svg>
        ) : null}
        <Svg o={lineO}>
          <line x1={path[0].x} y1={path[0].y} x2={path[3].x} y2={path[3].y} stroke={GN} strokeOpacity={0.28} strokeWidth={p.s * 1.05} strokeLinecap="round" strokeDasharray={`${len * run} ${len * 2}`} />
          <line x1={path[0].x} y1={path[0].y} x2={path[3].x} y2={path[3].y} stroke={GN} strokeWidth={3} strokeOpacity={0.7} strokeLinecap="round" strokeDasharray={`${len * run} ${len * 2}`} style={{filter: `drop-shadow(0 0 12px ${GN})`}} />
        </Svg>
        {[-1, 1].map((s) => <div key={s} style={{position: 'absolute', left: p.cx + s * bars - 3, top: p.cy - h, width: 6, height: 2 * h, borderRadius: 3, background: WH}} />)}
        {I4.map((i) => <Num key={`l${i}`} x={p.cx - bars - 46} y={cell(p, i, 0).y} tex={R(i + 1)} size={42} color={r && r.src === i ? BL : r && r.dst === i ? YE : C.vec} o={rowLab * 0.95} glow={i > 0 ? bump(t, T.rows[i - 1] - 0.05, 0.7) : 0} />)}
        {I4.flatMap((i) =>
          I4.map((j) => {
            const v = M[i][j];
            const c = cell(p, i, j);
            // Zielzeile: alter Wert verblasst, während das Ergebnis zurückfliegt
            const leaving = r && r.dst === i && t < land(r) ? 1 - 0.72 * ease(t, r.at + GO * r.d, 0.25) - 0.28 * ease(t, r.at + (BACK + 0.08) * r.d, 0.15) : 1;
            const isDiag = i === j;
            const zero = v === 0;
            let col = WH;
            if (isDiag && t < T.prop - 0.3) col = YE;
            else if (zero && t < T.again) col = TQ;
            if (isDiag && dimOff > 0.02) col = GN;
            let g = 0;
            if (isDiag) g = Math.max(g, 0.7 * diagHook, bump(t, T.diag + i * 0.28, 0.7));
            if (zero && i > 0) g = Math.max(g, bump(t, T.zeros - 0.1 + (i + j - 1) * 0.06, 1.0));
            if (i === 0 && j > 0 && v === 1) { g = Math.max(g, ones); if (ones > 0.05) col = YE; }
            if (r && land(r) > 0 && r.dst === i) g = Math.max(g, bump(t, land(r), 0.5));
            const off = isDiag ? 1 : 1 - 0.78 * dimOff;
            const flip = t < T.again ? 1 : Math.abs(2 * sw - 1); // Rückkehr zur Ausgangsmatrix: Wert wechselt im unsichtbaren Moment
            const shown = t >= T.again && sw < 0.5 ? STEPS[6][i][j] : v;
            return <Num key={`${i}${j}`} x={c.x} y={c.y} tex={`${shown}`} size={p.s} color={col} o={leaving * off * (v === STEPS[6][i][j] && t >= T.again ? 1 : flip)} glow={g} />;
          }),
        )}
      </div>
    </div>
  );
};

/* ---------- Hook: Laplace und Sarrus ---------- */

const small = (m: number[][]) => `\\begin{vmatrix}${m.map((r) => r.join('&')).join('\\\\')}\\end{vmatrix}`;
const LAP: Node[] = I4.flatMap((j): Node[] => [
  ...(j ? [a(`s${j}`, j % 2 ? '-' : '+')] : []),
  a(`c${j}`, `${A[0][j]}\\,`, BL),
  a(`d${j}`, small(minor(A, j))),
]);
const LAP_Y = 1124;
const LAP_S = 29;
const Hook: React.FC = () => {
  const t = useSec();
  if (t > T.prop + 0.6) return null;
  const at: Record<string, number> = {};
  I4.forEach((j) => { const x = T.laplace + 0.1 + j * 0.38; at[`s${j}`] = x; at[`c${j}`] = x; at[`d${j}`] = x + 0.12; });
  const src = Object.fromEntries(I4.map((j) => [`c${j}`, {...cell(HOOK, 0, j), s: HOOK.s}]));
  const gone = ease(t, T.back, 0.45);
  const sar = show(t, T.sarrus - 0.35, 0.45) * hide(t, T.prop - 0.2, 0.35);
  const no = ease(t, T.not, 0.4);
  const q = 1 - ease(t, T.prop - 0.3, 0.3);
  const D = {x: 262, y: 1104, d: 62};
  return (
    <>
      <Num x={776} y={HOOK.cy} tex="=" size={84} o={q} />
      <Num x={876} y={HOOK.cy} tex="?" size={112} color={GN} o={q} glow={bump(t, T.det, 1.2)} />
      <div style={{opacity: 1 - gone, transform: `translateY(${40 * gone}px) scale(${1 - 0.12 * gone})`, transformOrigin: `${CX}px ${LAP_Y}px`}}>
        <Label y={LAP_Y - 116} o={show(t, T.laplace, 0.4)} size={40} color={C.vec} weight={600}>{TX.laplace}</Label>
        <Assemble nodes={LAP} y={LAP_Y} size={LAP_S} at={at} src={src} />
      </div>
      {sar > 0.01 ? (
        <div style={{opacity: sar}}>
          {/* 3×3-Schema mit den Diagonalen der Regel */}
          <Svg>
            {[[0, 0, 2, 2], [0, 1, 1, 2], [1, 0, 2, 1]].map(([i0, j0, i1, j1], k) => {
              const p = ease(t, T.sarrus - 0.1 + k * 0.12, 0.45);
              const X = (j: number) => D.x + (j - 1) * D.d;
              const Y = (i: number) => D.y + (i - 1) * D.d;
              return p > 0 ? <line key={k} x1={X(j0)} y1={Y(i0)} x2={lerp(X(j0), X(j1), p)} y2={lerp(Y(i0), Y(i1), p)} stroke={BL} strokeWidth={5} strokeOpacity={0.6} strokeLinecap="round" /> : null;
            })}
            {[0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => <circle key={`${i}${j}`} cx={D.x + (j - 1) * D.d} cy={D.y + (i - 1) * D.d} r={13} fill={WH} />))}
            {[-1, 1].map((s) => <line key={s} x1={D.x + s * 100} x2={D.x + s * 100} y1={D.y - 92} y2={D.y + 92} stroke={WH} strokeWidth={5} strokeLinecap="round" />)}
          </Svg>
          <div style={{position: 'absolute', left: 408, top: D.y - 66, fontFamily: F.display, fontWeight: 700, fontSize: 50, letterSpacing: '-.02em', color: WH, whiteSpace: 'nowrap'}}>
            {TX.sarrus}
            <div style={{position: 'absolute', left: 0, top: 30, height: 6, width: `${100 * no}%`, borderRadius: 3, background: RD, boxShadow: `0 0 12px ${RD}`}} />
          </div>
          <div style={{position: 'absolute', left: 408, top: D.y + 10, fontFamily: F.display, fontWeight: 600, fontSize: 40, letterSpacing: '-.01em', color: RD, opacity: no, whiteSpace: 'nowrap'}}>{TX.only}</div>
        </div>
      ) : null}
    </>
  );
};

/* ---------- Die Eigenschaft ---------- */

const PROP: Node[] = [a('i', R('i'), YE), a('ar', '\\;\\leftarrow\\;'), a('i2', R('i'), YE), a('p', '+'), a('c', 'c\\cdot', WH, {pad: 0}), a('j', R('j'), BL), a('n', '\\quad (i\\neq j)', C.vec)];
const PROP_Y = 872;
const PROP_S = 62;
const YJ = 990;
const YI = 1088;
const TW = 118;
const tileX = (k: number) => 408 + k * (TW + 14);
const Tiles: React.FC<{y: number; c: string; o: number; fill?: number; g?: number}> = ({y, c, o, fill = 0.16, g = 0}) => (
  <>{I4.map((k) => <div key={k} style={{position: 'absolute', left: tileX(k) - TW / 2, top: y - 32, width: TW, height: 64, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${rgba(c, 0.85)}`, background: rgba(c, fill), boxShadow: g > 0.02 ? `0 0 ${36 * g}px ${rgba(c, 0.6 * g)}` : 'none', opacity: o}} />)}</>
);
const Property: React.FC = () => {
  const t = useSec();
  const o = show(t, T.prop + 0.35, 0.5) * hide(t, T.work, 0.4);
  if (o <= 0.01) return null;
  const rows = show(t, T.propW - 0.35, 0.45);
  const cp = show(t, T.mult - 0.1, 0.3); // Kopie, mit c multipliziert
  const mv = easeInOutCubic(clamp((t - (T.other - 0.45)) / 0.85));
  const hit = T.other + 0.35;
  const g = bump(t, hit, 0.9);
  const y = lerp(YJ, YI, mv);
  const done = ease(t, hit, 0.35);
  return (
    <div style={{opacity: o}}>
      <div style={{position: 'absolute', left: 105, top: 806, width: 830, height: 442, boxSizing: 'border-box', borderRadius: 30, border: '2px solid rgba(166,173,211,.32)', background: 'rgba(20,22,52,.8)', boxShadow: '0 30px 90px rgba(0,0,0,.35)'}} />
      <Assemble nodes={PROP} y={PROP_Y} size={PROP_S} at={{i: T.prop + 0.6, ar: T.prop + 0.8, i2: T.prop + 0.95, p: T.prop + 1.2, c: T.prop + 1.3, j: T.prop + 1.45, n: T.propW}} glow={{c: T.mult, j: T.mult + 0.2, i: hit}} />
      <Num x={236} y={YJ} tex={R('j')} size={50} color={BL} o={rows} />
      <Num x={226} y={YI} tex={R('i')} size={50} color={YE} o={rows * (1 - done)} />
      <Num x={226} y={YI} tex={`\\textcolor{${YE}}{${R('i')}} {+} c\\,\\textcolor{${BL}}{${R('j')}}`} size={38} o={done} />
      <Tiles y={YJ} c={BL} o={rows} />
      <Tiles y={YI} c={YE} o={rows} g={g} />
      {done < 1 ? <Tiles y={y} c={BL} o={cp * (1 - done)} fill={0.4} /> : null}
      {/* die angekommene Kopie bleibt als blauer Anteil in der Zielzeile */}
      {I4.map((k) => <div key={k} style={{position: 'absolute', left: tileX(k) - TW / 2 + 8, top: YI + 8, width: TW - 16, height: 16, borderRadius: 6, background: rgba(BL, 0.85), opacity: done}} />)}
      <Num x={tileX(3) + TW / 2 + 34} y={y} tex="\cdot c" size={44} color={BL} o={cp * (1 - done)} />
      <Pill x={CX} y={1186} o={show(t, T.same - 0.05, 0.4)} text={TX.same} g={bump(t, T.same, 1.2)} />
    </div>
  );
};

/* ---------- Dreieck, Diagonale, Ergebnis ---------- */

const EXPR: Node[] = [a('d', '\\det(A)'), a('e', '='), a('x0', '5', GN), a('t1', '\\cdot'), a('x1', '1', GN), a('t2', '\\cdot'), a('x2', '1', GN), a('t3', '\\cdot'), a('x3', '1', GN), a('e2', '='), a('r', '5', GN)];
const EX_Y = 930;
const EX_S = 70;
const Diagonal: React.FC = () => {
  const t = useSec();
  const tri = show(t, T.tri - 0.1, 0.5) * hide(t, T.diag - 0.35, 0.35);
  const o = hide(t, T.again - 0.05, 0.35);
  const m = T.mul;
  const src = Object.fromEntries(I4.map((i) => [`x${i}`, {...cell(MAIN, i, i), s: MAIN.s}]));
  return (
    <>
      <Label x={545} y={885} o={tri} size={54} color={TQ} weight={800}>{TX.tri}</Label>
      {t > m - 1 && o > 0.01 ? (
        <Assemble
          nodes={EXPR} y={EX_Y} size={EX_S} o={o} dur={0.75}
          at={{d: m - 0.35, e: m - 0.25, x0: m, x1: m + 0.14, x2: m + 0.28, x3: m + 0.42, t1: m + 0.75, t2: m + 0.85, t3: m + 0.95, e2: T.eq, r: T.eq + 0.2}}
          src={src} glow={{x0: T.f[0], x1: T.f[1], x2: T.f[2], x3: T.f[3], r: T.eq + 0.25}}
        />
      ) : null}
    </>
  );
};
const Result: React.FC = () => {
  const t = useSec();
  const o = 1 - ctaOut(t);
  if (t < T.again || o <= 0.01) return null;
  const g = bump(t, T.box, 1.2);
  const b = show(t, T.box, 0.5);
  const rx = 852;
  const f = layoutState({at: 0, nodes: EXPR}, CX, EX_Y, EX_S).atoms.r;
  const e = easeInOutCubic(clamp((t - T.again) / 0.85));
  const r0 = T.box + 1.15;
  return (
    <div style={{opacity: o}}>
      <div style={{position: 'absolute', left: 104, top: RES.cy - 262, width: 832, height: 524, boxSizing: 'border-box', borderRadius: 36, border: `3px solid ${rgba(GN, 0.65 + 0.35 * g)}`, background: 'rgba(12,34,30,.42)', boxShadow: `0 0 ${24 + 60 * g}px ${rgba(GN, 0.2 + 0.35 * g)}`, opacity: b}} />
      <Num x={744} y={RES.cy} tex="=" size={88} o={show(t, T.again + 0.5, 0.4)} />
      <Num x={lerp(f.x, rx, e)} y={lerp(f.y, RES.cy, e)} tex="5" size={132} k={lerp(EX_S / 132, 1, e)} color={GN} glow={Math.max(g, 0.5 * Math.sin(Math.PI * e))} />
      {TX.rules.map((s, k) => {
        const q = show(t, r0 + k * 0.75, 0.45);
        return (
          <div key={k} style={{position: 'absolute', left: 150, top: 968 + k * 88, height: 64, display: 'flex', alignItems: 'center', gap: 24, opacity: q, transform: `translateX(${(1 - q) * -24}px)`, whiteSpace: 'nowrap'}}>
            <div style={{width: 58, height: 58, borderRadius: 29, boxSizing: 'border-box', border: `3px solid ${GN}`, background: rgba(GN, 0.12), color: GN, fontFamily: F.display, fontWeight: 800, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{k + 1}</div>
            <div style={{fontFamily: F.display, fontWeight: 700, fontSize: 42, letterSpacing: '-.02em', color: WH}}>{s}</div>
          </div>
        );
      })}
    </div>
  );
};

/* ---------- Ton ---------- */

const SFX: Sfx[] = [
  [0.02, 'click', 0.2],
  ...I4.map((j): Sfx => [T.laplace + 0.1 + j * 0.38, 'tick', 0.13]),
  [T.back + 0.05, 'whoosh', 0.14],
  [T.not, 'tick', 0.16],
  [T.prop - 0.2, 'whoosh', 0.13],
  [T.prop + 0.6, 'tick', 0.1],
  [T.other - 0.3, 'whoosh', 0.14],
  [T.other + 0.35, 'click', 0.18],
  [T.same, 'lock', 0.22],
  ...RUN.flatMap((r): Sfx[] => [
    [r.at + GO * r.d, 'whoosh', 0.13],
    [r.at + RESULT * r.d, 'tick', 0.15],
    [land(r) - 0.02, 'click', 0.18],
  ]),
  [T.zeros - 0.05, 'accent_small', 0.15],
  [T.ones - 0.1, 'tick', 0.14],
  [T.tri - 0.3, 'accent', 0.12],
  [T.diag + 0.1, 'whoosh', 0.14],
  ...I4.map((i): Sfx => [T.mul + 0.65 + i * 0.14, 'tick', 0.12]),
  [T.eq + 0.2, 'lock', 0.22],
  [T.again + 0.1, 'whoosh', 0.13],
  [T.box, 'lock_hi', 0.3],
  ...[0, 1, 2].map((k): Sfx => [T.box + 1.15 + k * 0.75, 'tick', 0.12]),
  [T.cta - 0.1, 'swell', 0.26],
];

/* ---------- Komposition ---------- */

export type ZDProps = {music: boolean; voice: boolean; check?: boolean};
const checkAll = () => {
  const st = (n: Node[]): MState[] => [{at: 0, nodes: n}];
  const errs = checkMorphs([['Laplace', st(LAP), LAP_Y, LAP_S], ['Eigenschaft', st(PROP), PROP_Y, PROP_S], ['Produkt', st(EXPR), EX_Y, EX_S]]);
  RUN.forEach((r, k) => { if (k && r.at < RUN[k - 1].at + RUN[k - 1].d) errs.push(`Operation ${k + 1} beginnt zu früh`); });
  const e3 = RUN[2].at + RUN[2].d;
  const e6 = RUN[5].at + RUN[5].d;
  if (e3 > T.zeros) errs.push(`Nullen zu früh (${e3.toFixed(2)} > ${T.zeros.toFixed(2)})`);
  if (e6 > T.tri - 0.5) errs.push(`Dreieck zu früh (${e6.toFixed(2)} > ${T.tri.toFixed(2)})`);
  if (T.mul + 1.4 > T.f[0]) errs.push('Produkt steht zu spät');
  if (T.box + 1.15 + 2 * 0.75 + 1.8 > T.cta) errs.push('Schritte zu kurz lesbar');
  if (det(A) !== 5) errs.push('Determinante');
  if (SA(4) < SE(3) || TOTAL < T.cta + 3) errs.push('Zeitplan');
  UPPER.forEach(([i, j]) => { if (STEPS[6][i][j] !== 0) errs.push('Dreieck'); });
  if (errs.length) throw new Error('PRUEFUNG: ' + errs.join(' ; '));
};

export const VideoZD: React.FC<ZDProps> = ({music, voice, check}) => {
  useTexFonts();
  const ready = useTexReady();
  const t = useSec();
  if (ready && check) checkAll();
  const fl = bump(t, T.box, 0.45) * 0.8;
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Backdrop gx={540} gy={820} strength={0.85} />
      <GridBg />
      <Heading small={T.prop - 0.3} out={T.cta - 0.5} />
      {ready ? (
        <>
          <Result />
          <Matrix />
          <Hook />
          <Property />
          {RUN.map((r, k) => <Calc key={k} r={r} k={k} />)}
          <OpLine />
          <Diagonal />
        </>
      ) : null}
      <Cta />
      <AppPill />
      <LogoCta />
      <Subtitles />
      {fl > 0 ? <AbsoluteFill style={{background: C.txt, opacity: 0.07 * fl}} /> : null}
      <Grain />
      <Sound sfx={SFX} music={music ? MUSIC : null} voice={voice ? VOICE : null} pieces={VOICE_PIECES} />
    </AbsoluteFill>
  );
};
