// Klausurvideo „(1+i)^100 ohne Taschenrechner“ (komplexe Zahlen).
// Weg: 100 = 2 · 50 → (1+i)² = 2i → (2i)^50 = 2^50 · i^50 → Potenzen von i laufen im Viererkreis → 50 = 12 · 4 + 2 → −2^50.
// Oben steht durchgehend die Aufgabe mit dem aktuellen Stand, darunter immer nur eine Rechnung oder die Zahlenebene.
// Farben: Blau = i, Türkis = 1 und 2, Gelb = Exponenten, Rot = −1, Grün = Ergebnis.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import 'katex/dist/katex.min.css';
import {C} from '../theme';
import {F, useTexFonts} from '../fonts';
import {bump, clamp, easeInOutCubic, easeOutExpo, lerp} from '../math';
import {Backdrop, Grain, useSec} from '../ui';
import {MUSIC, T, VOICE, VOICE_PIECES} from './timeline';
import {hide, layoutState, MState, Morph, Node, rgba, shadow, show, useTexReady} from './kit';
import {ease} from './common';
import {AppPill, Cta, GridBg, LogoCta, Subtitles} from './shell';
import {a, abs, Assemble, BL, checkMorphs, col, CX, Fly, Frame, GN, Heading, Label, Num, RD, Sfx, Sound, StrikeAt, Svg, TQ, WH, YE} from './fx';
import {DECIMAL, POW_TEX, TURNS} from './power';
import {TX} from './text';

const ctaOut = (t: number) => ease(t, T.cta - 0.5, 0.35);
const ups = (id: string, s: string | number, color = YE, extra = {}) => a(id, `{}^{${s}}`, color, {pad: 0, ...extra});
const BASE = `(1+${col(BL, 'i')})`;

/* ---------- Aufgabe oben: aktueller Stand ---------- */

const TY = 440;
const TS = 66;
const lhs: Node[] = [a('b', BASE, WH, {pad: 0}), ups('n', 100)];
const big: Node[] = [a('b', BASE, WH, {pad: 0}), ups('n', 100, YE, {glow: 0.7})];
const inner = (g = 0): Node[] => [a('L', '\\bigl('), a('b2', BASE, WH, {pad: 0, glow: g}), ups('n2', 2, YE, {glow: g}), a('R', '\\bigr)', WH, {pad: 0}), ups('n5', 50)];
const eqX = () => layoutState(TASK[3], CX, TY, TS).atoms.e.x;
const L1Y = 590;
const L2Y = 735;
const line1: Node[] = [a('e1', '='), a('l1', '(', WH, {delay: 0.1}), a('two', '2', TQ, {delay: 0.75, pad: 0}), a('i1', 'i', BL, {delay: 0.75, pad: 0}), a('r1', ')', WH, {delay: 0.1, pad: 0}), ups('n6', 50, YE, {from: 'n5', delay: 0.1})];
const line1s: Node[] = [a('e1', '='), a('l1', '('), a('two', '2', TQ, {pad: 0}), a('i1', 'i', BL, {pad: 0}), a('r1', ')', WH, {pad: 0}), ups('n6', 50)];
const line2 = (g2: number, gi: number): Node[] => [a('e2', '='), a('t', '2', TQ, {from: 'two', pad: 0, glow: g2}), ups('nt', 50, YE, {from: 'n6', arc: 26, glow: g2}), a('d', '\\cdot', WH, {pad: 0.16}), a('j', 'i', BL, {from: 'i1', pad: 0, glow: gi}), ups('nj', 50, YE, {from: 'n6', arc: 26, glow: gi})];
const right = (last: Node[]): Node[] => [a('b', BASE, WH, {pad: 0}), ups('n', 100), a('e', '='), ...last];
const prod: Node[] = [a('t', '2', TQ, {pad: 0}), ups('nt', 50), a('d', '\\cdot', WH, {pad: 0.16}), a('j', 'i', BL, {pad: 0}), ups('nj', 50)];
const FIN_Y = 690;
const TASK: MState[] = [
  {at: -1, nodes: [], rows: [abs(big, 575, 168, TY, TS)]},
  {at: T.top, dur: 0.8, nodes: [], rows: [abs(lhs, TY, 92, TY, TS)]},
  {at: T.top + 1.25, dur: 0.75, nodes: right([a('b2', BASE, WH, {pad: 0, from: 'b'}), ups('n2', 2, YE, {from: 'n', arc: 20, glow: 0.5}), ups('nd', '\\cdot', YE, {from: 'n', delay: 0.05}), ups('n5', 50, YE, {from: 'n', arc: 20, glow: 0.5})])},
  {at: T.top + 2.45, dur: 0.7, nodes: right(inner())},
  {at: T.look + 0.1, dur: 0.4, nodes: right(inner(0.9))},
  {at: T.expand, dur: 0.5, nodes: right(inner())},
  {at: T.orig - 0.35, dur: 0.6, nodes: [], rows: [{nodes: right(inner()), dy: 0, cx: CX}, {nodes: line1, dy: L1Y - TY, align: ['e1', 0]}]},
  {at: T.rules, dur: 0.8, nodes: [], rows: [{nodes: right(inner()), dy: 0, cx: CX}, {nodes: line1s, dy: L1Y - TY, align: ['e1', 0]}, {nodes: line2(0, 0), dy: L2Y - TY, align: ['e2', 0]}]},
  {at: T.sepTwo + 0.0, dur: 0.3, nodes: [], rows: [{nodes: right(inner()), dy: 0, cx: CX}, {nodes: line1s, dy: L1Y - TY, align: ['e1', 0]}, {nodes: line2(0.9, 0), dy: L2Y - TY, align: ['e2', 0]}]},
  {at: T.sepI, dur: 0.3, nodes: [], rows: [{nodes: right(inner()), dy: 0, cx: CX}, {nodes: line1s, dy: L1Y - TY, align: ['e1', 0]}, {nodes: line2(0, 1), dy: L2Y - TY, align: ['e2', 0]}]},
  {at: T.plane - 0.1, dur: 0.8, nodes: right(prod)},
  {at: T.back + 0.15, dur: 0.8, nodes: [], rows: [abs(right(prod), FIN_Y, 74, TY, TS)]},
  {at: T.back + 1.05, dur: 0.6, into: {nj: 'mo'}, nodes: [], rows: [abs(right([a('t', '2', TQ, {pad: 0}), ups('nt', 50), a('d', '\\cdot', WH, {pad: 0.16}), a('mo', '(-1)', RD, {delay: 0.35})]), FIN_Y, 74, TY, TS)]},
  {at: T.single - 0.1, dur: 0.7, nodes: [], rows: [abs(right([a('neg', '-', RD, {pad: 0.03, glow: 0.6, delay: 0.62}), a('t', '2', TQ, {pad: 0}), ups('nt', 50)]), FIN_Y, 91, TY, TS)]},
];
let fixed = false;
// Gleichheitszeichen der Kette untereinander: erst berechnen, wenn die Breiten gemessen sind
const fixTask = () => {
  if (fixed) return;
  fixed = true;
  const x = eqX();
  TASK.forEach((s) => s.rows?.forEach((r) => { if (r.align) r.align = [r.align[0], x]; }));
};
const DONE_AT = TASK[TASK.length - 1].at + 0.75;

/* ---------- Hook: hundert Faktoren ---------- */

const G = {x0: 520 - 4.5 * 82, y0: 800, dx: 82, dy: 47, s: 23.5};
// zuerst als lesbare Kette, dann alle hundert Faktoren
const CHAIN = ['(1+i)', '\\cdot', '(1+i)', '\\cdot', '(1+i)', '\\cdot', '\\ldots', '\\cdot', '(1+i)'];
const CHAIN_N: Node[] = CHAIN.map((s, k) => a(`k${k}`, s.replace('i)', `${col(BL, 'i')})`), WH, {pad: 0.03}));
const GRID0 = 1.55;
const Hook: React.FC = () => {
  const t = useSec();
  if (t > T.coll + 1.2) return null;
  const back = (k: number) => easeInOutCubic(clamp((t - T.coll - 0.05 - (99 - k) * 0.003) / 0.6));
  const cap = show(t, GRID0 + 0.3, 0.4) * hide(t, T.coll - 0.1, 0.3);
  return (
    <>
      <Assemble nodes={CHAIN_N} y={850} size={48} at={Object.fromEntries(CHAIN_N.map((n, k) => [(n as {id: string}).id, 0.3 + k * 0.1]))} o={hide(t, GRID0 - 0.05, 0.3)} />
      {Array.from({length: 100}, (_, k) => {
        const i = Math.floor(k / 10);
        const j = k % 10;
        const at0 = GRID0 + k * 0.011;
        const p = easeOutExpo(clamp((t - at0) / 0.55));
        if (p <= 0) return null;
        const b = back(k);
        if (b >= 1) return null;
        const x = lerp(lerp(CX, G.x0 + j * G.dx, p), CX, b);
        const y = lerp(lerp(850, G.y0 + i * G.dy, p), 575, b);
        return <Num key={k} x={x} y={y} tex={`(1+${col(BL, 'i')})${k < 99 ? '\\cdot' : ''}`} size={G.s} color={i === 0 ? WH : C.vec} o={p * clamp((1 - b) * 2) * (0.95 - 0.045 * i)} />;
      })}
      <Label y={G.y0 - 66} o={cap} size={36} color={YE}>
        {TX.factors}
      </Label>
    </>
  );
};

/* ---------- (1+i)² ausrechnen ---------- */

const CY = 700;
const CS = 63;
const sq = (g = 0): Node[] => [a('lp', '(', WH, {pad: 0}), a('q1', '1', g ? TQ : WH, {pad: 0}), a('qp', '+', WH, {pad: 0.22}), a('qi', 'i', BL, {pad: 0}), a('rp', ')', WH, {pad: 0}), ups('q2', 2)];
const T_FLY = T.square - 1.0;
const d1 = 0.15;
const d2 = 0.65;
const d3 = 1.2;
const row1: Node[] = [
  ...sq(1), a('e', '='),
  a('o', '1', TQ, {from: 'q1', arc: 50, delay: d1, pad: 0}), ups('o2', 2, YE, {delay: d1 + 0.2}),
  a('p1', '+', WH, {delay: d2}), a('t2', '2', WH, {delay: d2, pad: 0}), a('c1', '\\cdot', WH, {delay: d2 + 0.1, pad: 0.1}), a('t1', '1', TQ, {from: 'q1', arc: 50, delay: d2 + 0.05, pad: 0}), a('c2', '\\cdot', WH, {delay: d2 + 0.1, pad: 0.1}), a('ti', 'i', BL, {from: 'qi', arc: 50, delay: d2 + 0.05, pad: 0}),
  a('p2', '+', WH, {delay: d3}), a('s', 'i', BL, {from: 'qi', arc: 50, delay: d3, pad: 0}), ups('s2', 2, YE, {delay: d3 + 0.2}),
];
const ROW2 = 845;
const NOTE_Y = 1050;
const row2 = (kind: 'sq' | 'neg' | 'minus' | 'glow'): Node[] => {
  const g = kind === 'glow' ? 0.9 : 0;
  const head = [a('f', '='), a('g1', '1', kind === 'glow' ? RD : TQ, {from: 'o', glow: g}), a('gp', '+'), a('g2', '2', WH, {from: 't2', pad: 0}), a('gi', 'i', BL, {from: 'ti', pad: 0})];
  if (kind === 'sq') return [...head, a('gs', '+'), a('h', 'i', BL, {from: 's', pad: 0}), ups('h2', 2, YE, {from: 's2'})];
  if (kind === 'neg') return [...head, a('gs', '+'), a('hl', '(', WH, {delay: 0.3, pad: 0}), a('hm', '-', RD, {delay: 0.3, pad: 0}), a('h', '1', RD, {delay: 0.3, pad: 0}), a('hr', ')', WH, {delay: 0.3, pad: 0})];
  return [...head, a('gs', '-', RD, {glow: g}), a('h', '1', RD, {pad: 0, glow: g})];
};
const RES: Node[] = [...sq(0), a('e', '='), a('g2', '2', TQ, {pad: 0}), a('gi', 'i', BL, {pad: 0})];
const two = (r2: Node[]) => [{nodes: row1.map((n) => ({...n, delay: 0})) as Node[], dy: 0}, {nodes: r2, dy: ROW2 - CY, align: ['f', 0] as [string, number]}];
let calcC: MState[] | null = null;
const calc = (): MState[] => {
  if (calcC) return calcC;
  fixTask();
  const L = layoutState(TASK[4], CX, TY, TS).atoms;
  const start = L.b2.x - L.b2.w / 2;
  const x0 = layoutState({at: 0, nodes: sq()}, 0, 0, TS);
  const cx0 = start + x0.width / 2;
  const st: MState[] = [
    {at: T_FLY, dur: 0.01, nodes: [], rows: [abs(sq(), TY, TS, CY, CS, cx0)]},
    {at: T_FLY + 0.03, dur: 0.8, nodes: [], rows: [abs(sq(), 760, 130, CY, CS)]},
    {at: T.expand, dur: 0.6, nodes: [], rows: [{nodes: row1, dy: 0}]},
    {at: T.simp, dur: 0.75, nodes: [], rows: two(row2('sq'))},
    {at: T.put + 0.05, dur: 0.5, into: {h2: 'h'}, nodes: [], rows: two(row2('neg'))},
    {at: T.put + 0.95, dur: 0.4, into: {hm: 'gs'}, nodes: [], rows: two(row2('minus'))},
    {at: T.ones - 0.1, dur: 0.35, nodes: [], rows: two(row2('glow'))},
    {at: T.cancel + 0.5, dur: 0.55, nodes: [], rows: two([a('f', '='), a('g2', '2', WH, {pad: 0}), a('gi', 'i', BL, {pad: 0})])},
    {at: Math.max(T.two - 0.1, T.cancel + 1.1), dur: 0.7, nodes: [], rows: [abs(RES, 760, 118, CY, CS)]},
    {at: T.subst + 0.05, dur: 0.8, nodes: [], rows: [abs(RES, 1040, 84, CY, CS)]},
  ];
  const e = layoutState(st[2], CX, CY, CS).atoms.e.x;
  st.forEach((s) => s.rows?.forEach((r) => { if (r.align) r.align = [r.align[0], e]; }));
  return (calcC = st);
};
const Square: React.FC = () => {
  const t = useSec();
  if (t < T_FLY || t > T.plane + 0.6) return null;
  const st = calc();
  const o = hide(t, T.plane - 0.1, 0.4);
  const L = layoutState(st[6], CX, CY, CS).atoms;
  const oStrike = hide(t, T.cancel + 0.5, 0.25);
  const note = show(t, T.iq - 0.1, 0.4) * hide(t, T.put + 0.15, 0.35);
  const N = layoutState({at: 0, nodes: NOTE}, CX, NOTE_Y, 110).atoms;
  const h = layoutState(st[4], CX, CY, CS).atoms;
  const s = layoutState(st[9], CX, CY, CS).atoms;
  const goal = layoutState(TASK[6], CX, TY, TS).atoms;
  return (
    <>
      {note > 0.01 ? <div style={{position: 'absolute', left: CX - 250, top: NOTE_Y - 92, width: 500, height: 184, boxSizing: 'border-box', borderRadius: 34, border: `3px solid ${rgba(BL, 0.8)}`, background: rgba(BL, 0.12), boxShadow: `0 0 40px ${rgba(BL, 0.25)}`, opacity: note, transform: `scale(${0.92 + 0.08 * note})`}} /> : null}
      <Assemble nodes={NOTE} y={NOTE_Y} size={110} at={{i: T.iq - 0.05, i2: T.iq + 0.1, e: T.iqNeg - 0.35, m: T.iqNeg - 0.05, one: T.iqNeg - 0.05}} glow={{m: T.iqNeg, one: T.iqNeg}} o={hide(t, T.put + 0.15, 0.35)} />
      <Fly tex="-1" color={RD} from={{x: (N.m.x + N.one.x) / 2, y: NOTE_Y, s: 110}} to={{x: (h.hm.x + h.h.x) / 2, y: h.h.y, s: CS}} at={T.put} dur={0.6} fade={false} />
      <Frame states={st} cy={CY} size={CS} at={st[8].at + 0.5} out={T.plane - 0.1} color={TQ} />
      <Morph t={t} states={st} cx={CX} cy={CY} size={CS} o={o} />
      <StrikeAt x={L.g1.x} y={L.g1.y} w={52} at={T.cancel} o={oStrike} />
      <StrikeAt x={(L.gs.x + L.h.x) / 2} y={L.h.y} w={110} at={T.cancel + 0.08} o={oStrike} />
      <Fly tex={`${col(TQ, '2')}${col(BL, 'i')}`} color={WH} from={{x: (s.g2.x + s.gi.x) / 2, y: 1040, s: 84}} to={{x: (goal.two.x + goal.i1.x) / 2, y: L1Y, s: TS}} at={T.orig - 0.3} dur={0.85} />
    </>
  );
};
const NOTE: Node[] = [a('i', 'i', BL, {pad: 0}), ups('i2', 2), a('e', '='), a('m', '-', RD, {pad: 0}), a('one', '1', RD, {pad: 0})];

/* ---------- Zahlenebene ---------- */

const STEPS: {at: number; dur: number; to: number}[] = [
  ...T.st.map((at, k) => ({at: at - 0.12, dur: 0.5, to: k + 1})),
  ...[0, 1, 2, 3].map((k) => ({at: T.loop2 + k * 0.36, dur: 0.32, to: 5 + k})),
  {at: T.spin0, dur: T.spin1 - T.spin0, to: 8 + 4 * TURNS},
  {at: T.step1, dur: 0.6, to: 9 + 4 * TURNS},
  {at: T.step2, dur: Math.max(0.5, T.neg + 0.15 - T.step2), to: 10 + 4 * TURNS},
];
// sanftes An- und Ausfahren, damit die zwölf Umdrehungen gleichmäßig wirken
const softRamp = (x: number) => { const r = 0.18; const v = 1 / (1 - r); return x < r ? (v * x * x) / (2 * r) : x > 1 - r ? 1 - (v * (1 - x) * (1 - x)) / (2 * r) : v * (x - r / 2); };
const quarter = (t: number) => {
  let q = 0;
  STEPS.forEach((s) => {
    if (t < s.at) return;
    const p = clamp((t - s.at) / s.dur);
    q = lerp(q, s.to, s.dur > 1.2 ? softRamp(p) : easeInOutCubic(p));
  });
  return q;
};
const Plane: React.FC = () => {
  const t = useSec();
  const o = show(t, T.plane + 0.3, 0.6) * hide(t, T.back - 0.05, 0.45);
  if (o <= 0.01) return null;
  const k = ease(t, T.small, 0.8);
  const cx = CX;
  const cy = lerp(825, 700, k);
  const R = lerp(228, 158, k);
  const ext = R + lerp(104, 76, k);
  const q = quarter(t);
  const at = (u: number, r = R) => ({x: cx + r * Math.cos((u * Math.PI) / 2), y: cy - r * Math.sin((u * Math.PI) / 2)});
  const p = at(q);
  const seen = q >= 0.98; // Potenz links unten
  const cur = STEPS.reduce((m, s, i) => (t >= s.at ? i : m), -1);
  const act = cur >= 0 ? STEPS[cur] : null;
  const run = act ? clamp((t - act.at) / act.dur) : 0;
  const spinning = act?.dur !== undefined && act.dur > 1.2 && run < 1;
  // Schweif: überstrichener Winkel der aktuellen Drehung, bei den zwölf Umdrehungen ein gleich langer Kometenschweif
  const from = act ? (spinning ? Math.max(STEPS[cur - 1].to, q - 2.6) : cur > 0 ? STEPS[cur - 1].to : 0) : 0;
  const trailO = act ? (spinning ? 0.9 : 1 - ease(t, act.at + act.dur + 0.1, 0.35)) : 0;
  const N = 40;
  const ringO = show(t, T.plane + 0.55, 0.7);
  const lab = [
    {tex: '1', x: at(0).x + 40, y: cy - 36},
    {tex: 'i', x: cx - 34, y: at(1).y - 30},
    {tex: '-1', x: at(2).x - 48, y: cy - 36},
    {tex: '-i', x: cx - 42, y: at(3).y + 34},
  ];
  const cols = [TQ, BL, RD, BL];
  const idx = ((Math.round(q) % 4) + 4) % 4;
  const near = 1 - clamp(Math.abs(q - Math.round(q)) * 5);
  const nLoop = Math.round(q); // erster und zweiter Durchlauf: Exponent zählt bis 8
  const readO = show(t, T.st[0] - 0.1, 0.35) * hide(t, T.small - 0.05, 0.3);
  const read0 = show(t, T.per + 0.2, 0.4) * hide(t, T.st[0] - 0.1, 0.25);
  const RY = 1205;
  const turns = clamp(Math.floor((q - 8) / 4 + 1e-6), 0, TURNS);
  const cntO = show(t, T.spin0 + 0.1, 0.4);
  const extra = clamp(Math.round(q - 8 - 4 * TURNS), 0, 2);
  const mid = act && !spinning && cur < 8 ? at((from + act.to) / 2, R + lerp(58, 46, k)) : null;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <Svg>
        <g stroke={C.vec} strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.75}>
          <line x1={cx - ext} x2={cx + ext} y1={cy} y2={cy} />
          <path d={`M ${cx + ext - 14} ${cy - 10} l 14 10 l -14 10`} />
          <line x1={cx} x2={cx} y1={cy + ext - 20} y2={cy - ext + 20} />
          <path d={`M ${cx - 10} ${cy - ext + 34} l 10 -14 l 10 14`} />
        </g>
        <circle cx={cx} cy={cy} r={R} fill={rgba(BL, 0.05)} stroke={WH} strokeOpacity={0.5} strokeWidth={3.5} pathLength={1} strokeDasharray={`${ringO} 1`} transform={`rotate(-90 ${cx} ${cy})`} />
        {trailO > 0.01 && Math.abs(q - from) > 0.01
          ? Array.from({length: N}, (_, i) => {
              const u0 = lerp(from, q, i / N);
              const u1 = lerp(from, q, (i + 1.15) / N);
              const p0 = at(u0);
              const p1 = at(u1);
              const f = spinning ? Math.pow((i + 1) / N, 1.6) : 0.35 + 0.65 * (i / N);
              return <path key={i} d={`M ${p0.x} ${p0.y} A ${R} ${R} 0 0 0 ${p1.x} ${p1.y}`} fill="none" stroke={YE} strokeWidth={spinning ? 4 + 10 * f : 9} strokeLinecap="round" opacity={trailO * f} />;
            })
          : null}
        {[0, 1, 2, 3].map((j) => {
          const g = Math.max(bump(t, T.four - 0.1 + j * 0.12, 0.6), idx === j && !spinning ? near * 0.8 : 0);
          const s = at(j);
          return <circle key={j} cx={s.x} cy={s.y} r={9 + 6 * g} fill={cols[j]} opacity={show(t, T.plane + 0.7 + j * 0.08, 0.4)} style={{filter: `drop-shadow(0 0 ${4 + 16 * g}px ${cols[j]})`}} />;
        })}
        <line x1={cx} y1={cy} x2={lerp(cx, p.x, 0.95)} y2={lerp(cy, p.y, 0.95)} stroke={YE} strokeWidth={8} strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${YE})`}} />
        {(() => {
          const ux = (p.x - cx) / R;
          const uy = (p.y - cy) / R;
          const s = 30;
          return <polygon points={`${p.x},${p.y} ${p.x - ux * s - uy * s * 0.55},${p.y - uy * s + ux * s * 0.55} ${p.x - ux * s + uy * s * 0.55},${p.y - uy * s - ux * s * 0.55}`} fill={YE} style={{filter: `drop-shadow(0 0 10px ${YE})`}} />;
        })()}
        <circle cx={cx} cy={cy} r={8} fill={WH} />
      </Svg>
      {lab.map((l, j) => (
        <Num key={j} x={l.x} y={l.y} tex={l.tex} size={lerp(56, 46, k)} color={cols[j]} o={show(t, T.plane + 0.75 + j * 0.08, 0.4)} glow={Math.max(bump(t, T.four - 0.1 + j * 0.12, 0.6), idx === j && !spinning && q > 0.5 ? near * 0.7 : 0)} />
      ))}
      <div style={{position: 'absolute', left: cx + ext, top: cy + 34, transform: 'translate(-82%, -50%)', fontFamily: F.body, fontWeight: 500, fontSize: 28, color: C.vec, whiteSpace: 'nowrap', textShadow: shadow, opacity: 1 - k}}>{TX.re}</div>
      <div style={{position: 'absolute', left: cx + 26, top: cy - ext + 34, transform: 'translateY(-50%)', fontFamily: F.body, fontWeight: 500, fontSize: 28, color: C.vec, whiteSpace: 'nowrap', textShadow: shadow, opacity: 1 - k}}>{TX.im}</div>
      {mid ? <Num x={mid.x} y={mid.y} tex={`\\cdot\\, ${col(BL, 'i')}`} size={50} o={trailO * clamp(run * 4)} /> : null}
      <Num x={CX} y={RY} tex={`${col(BL, 'i')}^{${col(YE, '0')}} = ${col(TQ, '1')}`} size={92} o={read0} />
      {seen ? <Num x={CX} y={RY} tex={`${col(BL, 'i')}^{${col(YE, `${Math.max(1, Math.min(8, nLoop))}`)}} = ${col(cols[idx], POW_TEX[idx])}`} size={92} o={readO} glow={near * 0.25} /> : null}
      <Label x={838} y={cy - 158} o={cntO} size={76} weight={800} color={YE}>
        {turns}
      </Label>
      <Label x={838} y={cy - 104} o={cntO} size={28} weight={600} color={C.vec}>
        {TX.turns(turns)}
      </Label>
      <Label x={838} y={cy + 78} o={extra > 0 ? show(t, T.step1 + 0.3, 0.35) : 0} size={36} color={extra === 2 ? RD : BL}>
        {TX.steps(Math.max(1, extra))}
      </Label>
    </div>
  );
};

/* ---------- 50 = 12 · 4 + 2 und i^50 ---------- */

const FY = 985;
const FS = 70;
const FIFTY: Node[] = [a('n', '50', YE), a('e', '='), a('p', '12', YE), a('m', '\\cdot'), a('q', '4', BL), a('s', '+'), a('r', '2', RD)];
const PY = 1130;
const PS = 70;
const pl: Node[] = [a('i', 'i', BL, {pad: 0}), ups('n', 50), a('e', '=')];
const POW: MState[] = [
  {at: T.pow1, nodes: [...pl, a('j', 'i', BL, {pad: 0}), ups('x', `12`), ups('xm', '\\cdot', WH), ups('y', 4, BL), ups('xp', '+', WH), ups('z', 2, RD)]},
  {at: T.pow2, dur: 0.7, nodes: [...pl, a('l', '\\bigl('), a('j', 'i', BL, {pad: 0}), ups('y', 4, BL, {arc: 18}), a('rr', '\\bigr)', WH, {pad: 0}), ups('x', 12, YE, {arc: 40}), a('d', '\\cdot'), a('j2', 'i', BL, {from: 'j', pad: 0}), ups('z', 2, RD)]},
  {at: T.spin1 - 0.1, dur: 0.6, into: {l: 'one', y: 'one', rr: 'one', j: 'one'}, nodes: [...pl, a('one', '1', TQ, {pad: 0, glow: 0.4}), ups('x', 12), a('d', '\\cdot'), a('j2', 'i', BL, {pad: 0}), ups('z', 2, RD)]},
  {at: T.neg, dur: 0.5, into: {j2: 'mo', z: 'mo'}, nodes: [...pl, a('one', '1', TQ, {pad: 0}), ups('x', 12), a('d', '\\cdot'), a('mo', '(-1)', RD, {glow: 0.5})]},
  {at: T.one, dur: 0.6, into: {one: 'mo', x: 'mo', d: 'mo'}, scale: 1.2, nodes: [...pl, a('mo', '-1', RD)]},
];
const Powers: React.FC = () => {
  const t = useSec();
  if (t < T.fifty[0] - 0.3 || t > T.back + 1.2) return null;
  const o = hide(t, T.back - 0.05, 0.4);
  const m = layoutState(POW[4], CX, PY, PS).atoms.mo;
  const g = layoutState(TASK[12], CX, TY, TS).atoms.mo;
  const [n, e, p, mm, q, s, r] = T.fifty;
  return (
    <>
      <Assemble nodes={FIFTY} y={FY} size={FS} at={{n: n - 0.05, e, p, m: mm, q, s, r}} glow={{p, q, r}} o={o} />
      <Frame states={POW} cy={PY} size={PS} at={T.one + 0.45} out={T.back - 0.05} color={RD} />
      <Morph t={t} states={POW} cx={CX} cy={PY} size={PS} o={o} />
      <Fly tex="-1" color={RD} from={{x: m.x, y: m.y, s: PS * 1.2}} to={{x: g.x, y: g.y, s: 74}} at={T.back + 0.7} dur={0.75} />
    </>
  );
};

/* ---------- Ergebnis ---------- */

// das Minus aus (−1) wandert vor die 2
const Minus: React.FC = () => {
  const g = layoutState(TASK[12], CX, TY, TS).atoms.mo;
  const n = layoutState(TASK[13], CX, TY, TS).atoms.neg;
  return <Fly tex="-" color={RD} from={{x: g.x - 15, y: g.y, s: 74}} to={{x: n.x, y: n.y, s: 91}} at={T.single - 0.1} dur={0.75} arc={95} />;
};

const Result: React.FC = () => {
  const t = useSec();
  const o = 1 - ctaOut(t);
  if (t < DONE_AT - 0.2 || o <= 0.01) return null;
  return (
    <div style={{opacity: o}}>
      <Num x={CX} y={FIN_Y + 178} tex={`=\\,${TX.decimal}`} size={56} color={C.vec} o={show(t, DONE_AT + 0.75, 0.5)} />
    </div>
  );
};

/* ---------- Ton ---------- */

const SFX: Sfx[] = [
  [0.02, 'click', 0.2],
  ...[0, 2, 4, 8].map((j): Sfx => [0.3 + j * 0.1, 'tick', 0.1]),
  [GRID0, 'whoosh', 0.14],
  [T.coll, 'collapse', 0.08],
  [T.top, 'whoosh', 0.12],
  [T.top + 1.3, 'tick', 0.14],
  [T.top + 2.5, 'click', 0.16],
  [T_FLY, 'whoosh', 0.14],
  ...[d1, d2, d3].map((d): Sfx => [T.expand + d + 0.35, 'tick', 0.15]),
  [T.simp + 0.1, 'whoosh', 0.1],
  [T.iqNeg, 'click', 0.18],
  [T.put, 'whoosh', 0.14],
  [T.put + 0.55, 'tick', 0.16],
  [T.cancel, 'tick', 0.18],
  [T.cancel + 0.5, 'click', 0.14],
  [calcAt(), 'lock', 0.22],
  [T.orig - 0.3, 'whoosh', 0.14],
  [T.rules + 0.1, 'whoosh', 0.12],
  [T.sepI, 'accent_small', 0.14],
  [T.plane + 0.2, 'whoosh', 0.12],
  ...STEPS.slice(0, 8).map((s): Sfx => [s.at + s.dur * 0.75, 'tick', 0.17]),
  ...[T.fifty[0], T.fifty[2], T.fifty[4], T.fifty[6]].map((x): Sfx => [x, 'tick', 0.12]),
  [T.spin0 + 0.05, 'rise', 0.1],
  [T.spin1, 'click', 0.18],
  [T.step1 + 0.45, 'tick', 0.18],
  [T.neg + 0.1, 'lock', 0.22],
  [T.one + 0.45, 'click', 0.16],
  [T.back + 0.7, 'whoosh', 0.14],
  [DONE_AT, 'lock_hi', 0.3],
  [DONE_AT + 0.75, 'tick', 0.12],
  [T.cta - 0.1, 'swell', 0.26],
];
function calcAt() {
  return Math.max(T.two - 0.1, T.cancel + 1.1) + 0.55;
}

/* ---------- Komposition ---------- */

export type KPProps = {music: boolean; voice: boolean; check?: boolean};
const checkAll = () => {
  const errs = checkMorphs([['Aufgabe', TASK, TY, TS], ['Quadrat', calc(), CY, CS], ['Potenz', POW, PY, PS], ['50', [{at: 0, nodes: FIFTY}], FY, FS], ['Kette', [{at: 0, nodes: CHAIN_N}], 850, 48]]);
  STEPS.forEach((s, i) => { if (i && s.at < STEPS[i - 1].at + STEPS[i - 1].dur - 0.02) errs.push(`Drehung ${i} beginnt zu früh (${s.at.toFixed(2)} < ${(STEPS[i - 1].at + STEPS[i - 1].dur).toFixed(2)})`); });
  if (T.expand + d3 + 0.6 > T.simp) errs.push('Binomische Formel endet zu spät');
  if (DONE_AT + 1.6 > T.cta) errs.push('Ergebnis zu kurz');
  if (TX.decimal.replace(/[^\d-]/g, '') !== DECIMAL) errs.push('Dezimalwert falsch');
  if (errs.length) throw new Error('PRUEFUNG: ' + errs.join(' ; '));
};

const Stage: React.FC = () => {
  const t = useSec();
  fixTask();
  return (
    <>
      <Hook />
      <Plane />
      <Powers />
      <Square />
      <Frame states={TASK} cy={TY} size={TS} at={DONE_AT} out={T.cta - 0.5} color={GN} />
      <Morph t={t} states={TASK} cx={CX} cy={TY} size={TS} o={1 - ctaOut(t)} />
      <Minus />
      <Result />
    </>
  );
};

export const VideoKP: React.FC<KPProps> = ({music, voice, check}) => {
  useTexFonts();
  const ready = useTexReady();
  const t = useSec();
  if (ready) fixTask();
  if (ready && check) checkAll();
  const fl = Math.max(bump(t, calcAt(), 0.4) * 0.5, bump(t, DONE_AT, 0.45) * 0.8);
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Backdrop gx={540} gy={820} strength={0.85} />
      <GridBg />
      <Heading small={T.top} out={T.cta - 0.5} />
      {ready ? <Stage /> : null}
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
