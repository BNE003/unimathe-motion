// Klausurvideo „Partialbruchzerlegung mit der Zuhaltemethode“ (Mathe 2): ∫ (3x+5)/(x²+3x+2) dx.
// Eine Bühne: Aufgabe oben, großer Bruch mit der Abdeckung, eine Rechenzeile, darunter der Ansatz mit den Ergebnissen.
// Kern ist `Plate`: eine Platte legt sich auf den Faktor, trägt danach dessen Nullstelle, und von dort fliegt der Wert
// in den Rest. Eingesetzt wird nur in A = (3x+5)/(x+2) bzw. B = (3x+5)/(x+1), nie in den vollständigen Bruch.
// Farben: Blau = x+1/A, Gelb = x+2/B, Türkis = eingesetzte Werte, Grün = Ergebnisse. Mathematik in partial.ts.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import 'katex/dist/katex.min.css';
import {C, H, W} from '../theme';
import {F, useTexFonts} from '../fonts';
import {bump, clamp, easeInOutCubic, easeOutCubic, lerp, sec} from '../math';
import {Backdrop, Grain, Tex, useSec} from '../ui';
import {MUSIC, T, VOICE, VOICE_PIECES} from './timeline';
import {Atom, frac, hide, layoutState, MState, Morph, Node, Row, show, useTexReady} from './kit';
import {ease} from './common';
import {AppPill, Cta, GridBg, LogoCta, Subtitles} from './shell';
import './partial';

/* ---------- Farben, Maße ---------- */

const BL = '#55ADFF';
const YE = C.eig;
const GN = '#7BEA9C';
const TQ = '#2FF3EE';
const WH = C.txt;
const col = (c: string, s: string) => `\\textcolor{${c}}{${s}}`;

const CX = 520;
const MY = 560; // großer Bruch
const MS = 88;
const WY = 870; // Rechenzeile
const WS = 64;
const AY = 1110; // Ansatz
const AS = 62;
const GY = [600, 860]; // ganze Gleichung groß: Bruch, Zerlegung
const GS = [88, 78];
const TASK_Y = 352;
const TASK_S = 46;
const RES_Y = [690, 865]; // Ergebnis: Integral, Stammfunktion

const a = (id: string, tex: string, color: string = WH, extra: Partial<Atom> = {}): Atom => ({id, tex, color, ...extra});
const ctaOut = (t: number) => ease(t, T.cta - 0.5, 0.35);
// Zeile mit absoluter Lage und Schriftgröße innerhalb eines Morphs (cy0, size0)
const abs = (nodes: Node[], y: number, s: number, cy0: number, size0: number, cx = CX): Row => ({nodes, dy: y - cy0, scale: s / size0, cx});

/* ---------- Der große Bruch ---------- */

const num = (e: Partial<Atom> = {}): Node[] => [a('c3', '3', WH, e), a('xn', 'x', WH, e), a('pn', '+', WH, e), a('c5', '5', WH, e)];
const poly = (gA = 0, g2 = 0, g3 = 0): Node[] => [a('q', 'x^2', WH, {glow: gA}), a('p3', '+'), a('t3', '3', WH, {glow: Math.max(gA, g3)}), a('tx', 'x', WH, {glow: gA}), a('p4', '+'), a('k', '2', WH, {glow: Math.max(gA, g2)})];
const F1 = (e: Partial<Atom> = {}, n: Partial<Atom> = {}): Node[] => [a('l1', '(', BL, e), a('x1', 'x', BL, {from: 'q', ...e}), a('p1', '+', BL, {from: 'p3', ...e}), a('o1', '1', BL, {...e, ...n}), a('r1', ')', BL, e)];
const F2 = (e: Partial<Atom> = {}, n: Partial<Atom> = {}): Node[] => [a('l2', '(', YE, e), a('x2', 'x', YE, {from: 'q', ...e}), a('p2', '+', YE, {from: 'p4', ...e}), a('o2', '2', YE, {...e, ...n}), a('r2', ')', YE, e)];
const wrap = (den: Node[]): Node[] => [a('int', '\\displaystyle\\int', WH, {pad: 0.04}), frac('F', num(), den), a('dx', 'dx', WH, {pad: 0.1})];
const bruch = (g1 = 0, g2 = 0, gn = 0): Node[] => [frac('F', num({glow: gn}), [...F1({glow: g1}), ...F2({glow: g2})])];

const KW = 0.9; // das vollständige Integral etwas kleiner, damit es in die Safe Area passt
const T_LAND = T.fak + 0.75; // 1 und 2 kommen in den Klammern an
const MAIN: MState[] = [
  {at: -1, scale: KW, nodes: wrap(poly())},
  {at: T.reicht - 0.05, dur: 0.7, scale: KW, nodes: wrap([...F1(), ...F2()])},
  {at: T.erstes - 0.15, dur: 0.6, scale: KW, nodes: wrap(poly())},
  {at: T.nenner - 0.2, dur: 0.35, scale: KW, nodes: wrap(poly(1))},
  {at: T.mult - 0.5, dur: 0.5, scale: KW, nodes: wrap(poly())},
  {at: T.prod - 0.15, dur: 0.3, scale: KW, nodes: wrap(poly(0, 1, 0))},
  {at: T.summe - 0.15, dur: 0.3, scale: KW, nodes: wrap(poly(0, 1, 1))},
  {at: T.eins - 0.2, dur: 0.4, scale: KW, nodes: wrap(poly())},
  {at: T.fak, dur: 0.7, scale: KW, nodes: wrap([...F1({}, {delay: 0.7}), ...F2({}, {delay: 0.7})])},
  {at: T.zerl + 0.1, dur: 0.7, nodes: bruch()},
  {at: T.faktorA - 0.15, dur: 0.35, nodes: bruch(1)},
  {at: T.restA - 0.1, dur: 0.35, nodes: bruch(0, 0.8, 0.8)},
  {at: T.restA + 1.1, dur: 0.5, nodes: bruch()},
  {at: T.faktorB - 0.15, dur: 0.35, nodes: bruch(0, 1)},
  {at: T.restB - 0.1, dur: 0.35, nodes: bruch(0.8, 0, 0.8)},
  {at: T.restB + 1.1, dur: 0.5, nodes: bruch()},
  {at: T.gross, dur: 0.7, nodes: [], rows: [abs(bruch(), GY[0], GS[0], MY, MS)]},
];
const MAIN_HOOK = MAIN[1];
const MAIN_STAGE = MAIN[9];

// Lage eines Faktors (mit Klammern) im großen Bruch
const factorBox = (st: MState, k: 1 | 2) => {
  const L = layoutState(st, CX, MY, MS).atoms;
  const l = L[`l${k}`];
  const r = L[`r${k}`];
  const x0 = l.x - l.w / 2;
  const x1 = r.x + r.w / 2;
  return {x: (x0 + x1) / 2, y: l.y + 3, w: x1 - x0 + 8, h: 110};
};

/* ---------- Abdeckung ---------- */

const LABEL_S = 50;
type PlateProps = {st: MState; k: 1 | 2; press: number; out: number; zero?: number; value?: number; fly?: number};
const labelStates = (k: 1 | 2, zero: number, value: number, fly: number): MState[] => {
  const c = k === 1 ? BL : YE;
  const v = `-${k}`;
  return [
    {at: zero - 0.25, nodes: [a('x', 'x', c), a('p', '+', c, {pad: 0.18}), a('n', `${k}`, c), a('e', '=', WH, {pad: 0.22}), a('z', '0', WH)]},
    // die Zahl wechselt beim Umstellen die Seite und wird zum einzusetzenden Wert
    {at: value - 0.35, dur: 0.6, into: {z: 'n', p: 'n'}, nodes: [a('x', 'x', c), a('e', '=', WH, {pad: 0.26}), a('n', v, TQ, {glow: 0.8, arc: 26})]},
    {at: fly + 0.1, dur: 0.4, nodes: [a('x', 'x', c), a('e', '=', WH, {pad: 0.26}), a('n', v, TQ)]},
  ];
};
const Plate: React.FC<PlateProps> = ({st, k, press, out, zero, value, fly}) => {
  const t = useSec();
  const T_IN = 0.75;
  if (t < press - T_IN || t > out + 0.6) return null;
  const b = factorBox(st, k);
  const c = k === 1 ? BL : YE;
  const dir = k === 1 ? -1 : 1;
  const m = easeInOutCubic(clamp((t - press + T_IN) / (T_IN - 0.12))); // hingleiten, schwebend
  const p = easeOutCubic(clamp((t - press + 0.12) / 0.2)); // andrücken
  const o = easeInOutCubic(clamp((t - out) / 0.55));
  const lift = Math.max(1 - p, o > 0 ? clamp(o * 4) : 0); // 1 = schwebt, 0 = liegt auf
  const pulse = bump(t, press, 0.45);
  const x = b.x + dir * (230 * (1 - m) + 260 * o);
  const y = b.y + 120 * (1 - m) + 130 * o - 12 * lift;
  const op = clamp((t - press + T_IN) / 0.22) * (1 - clamp(o * 1.5 - 0.4));
  const cover = lerp(0.62, 1, p) * (o > 0 ? lerp(1, 0.62, clamp(o * 2.5)) : 1); // erst durchscheinend, dann deckend
  const base = k === 1 ? ['#1C4E80', '#123455'] : ['#6B4E14', '#46320B'];
  const R = 20;
  return (
    <div style={{position: 'absolute', left: x - b.w / 2, top: y - b.h / 2, width: b.w, height: b.h, opacity: op, transform: `scale(${1 + 0.09 * lift - 0.035 * pulse}, ${1 + 0.09 * lift - 0.06 * pulse}) rotate(${dir * -3 * (1 - m) + dir * 3 * o}deg)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: R, opacity: cover, background: `linear-gradient(170deg, ${base[0]}, ${base[1]})`, boxShadow: `0 ${6 + 26 * lift}px ${14 + 40 * lift}px rgba(0,0,0,${0.5 - 0.1 * lift}), 0 0 ${16 + 44 * pulse}px ${c}${pulse > 0.3 ? '99' : '55'}`}} />
      <div style={{position: 'absolute', inset: 0, borderRadius: R, boxSizing: 'border-box', border: `3px solid ${c}`, background: 'linear-gradient(180deg, rgba(255,255,255,.16), rgba(255,255,255,0) 45%)'}} />
      {zero !== undefined && value !== undefined && fly !== undefined ? <Morph t={t} states={labelStates(k, zero, value, fly)} cx={b.w / 2} cy={b.h / 2} size={LABEL_S} /> : null}
      {pulse > 0.01 ? <div style={{position: 'absolute', inset: -10 - 22 * clamp((t - press) / 0.45), borderRadius: R + 16, border: `3px solid ${c}`, opacity: pulse * 0.7}} /> : null}
    </div>
  );
};

/* ---------- fliegende Zahl ---------- */

type P2 = {x: number; y: number};
const Fly: React.FC<{tex: string; color: string; from: P2; to: P2; s0: number; s1: number; at: number; dur?: number; arc?: number; arcX?: number}> = ({tex, color, from, to, s0, s1, at, dur = 0.7, arc = 0, arcX = 0}) => {
  const t = useSec();
  const q = (t - at) / dur;
  if (q <= 0 || q >= 1.12) return null;
  const e = easeInOutCubic(clamp(q));
  const s = Math.sin(Math.PI * e);
  const size = Math.max(s0, s1);
  return (
    <div style={{position: 'absolute', left: lerp(from.x, to.x, e) + s * arcX, top: lerp(from.y, to.y, e) - s * arc, transform: `translate(-50%, -50%) scale(${(lerp(s0, s1, e) / size) * (1 + 0.18 * s)})`, opacity: q > 1 ? clamp((1.12 - q) / 0.12) : 1, whiteSpace: 'nowrap', filter: `drop-shadow(0 0 ${6 + 14 * s}px ${color})`}}>
      <Tex tex={tex} size={size} style={{color}} />
    </div>
  );
};

/* ---------- Hook: der klassische Weg ---------- */

const HOOK: {tex: string; y: number; at: number; size: number}[] = [
  {tex: `3x+5 = ${col(BL, 'A')}${col(YE, '(x+2)')} + ${col(YE, 'B')}${col(BL, '(x+1)')}`, y: 830, at: 0.55, size: 52},
  {tex: `3x+5 = (${col(BL, 'A')}+${col(YE, 'B')})\\,x + 2${col(BL, 'A')}+${col(YE, 'B')}`, y: 935, at: 1.6, size: 52},
  {tex: `${col(BL, 'A')}+${col(YE, 'B')} = 3`, y: 1050, at: 2.75, size: 52},
  {tex: `2${col(BL, 'A')}+${col(YE, 'B')} = 5`, y: 1135, at: 3.35, size: 52},
];
const Hook: React.FC = () => {
  const t = useSec();
  if (t > T.zerl + 0.6) return null;
  const headO = hide(t, T.zerl - 0.1, 0.4);
  const brace = show(t, 3.7, 0.4) * hide(t, T.zu0 - 0.35, 0.25);
  return (
    <>
      <div style={{position: 'absolute', left: 0, width: 1040, top: 302, textAlign: 'center', fontFamily: F.mono, fontWeight: 600, fontSize: 34, letterSpacing: '.1em', color: WH, opacity: headO}}>CALCULUS EXAM PROBLEM</div>
      <div style={{position: 'absolute', left: 0, width: 1040, top: 353, textAlign: 'center', fontFamily: F.display, fontWeight: 700, fontSize: 48, letterSpacing: '-.02em', color: C.vec, opacity: headO}}>Partial fraction decomposition</div>
      {brace > 0.01 ? (
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: brace}}>
          <path d="M 352 1012 q -20 0 -20 24 v 32 q 0 24 -18 24 q 18 0 18 24 v 32 q 0 24 20 24" fill="none" stroke={WH} strokeWidth={4} strokeLinecap="round" />
        </svg>
      ) : null}
      {HOOK.map((h, i) => {
        const p = easeInOutCubic(clamp((t - h.at) / 0.75));
        if (p <= 0) return null;
        const out = ease(t, T.zu0 - 0.4 + (3 - i) * 0.05, 0.35);
        if (out >= 1) return null;
        const dim = 1 - 0.55 * ease(t, T.reicht - 0.1, 0.4);
        return (
          <div key={i} style={{position: 'absolute', left: CX, top: h.y - 60 * out, transform: `translate(-50%, -50%) scale(${1 - 0.25 * out})`, opacity: dim * (1 - out), whiteSpace: 'nowrap', clipPath: `inset(-20px ${(1 - p) * 100}% -20px 0)`}}>
            <Tex tex={h.tex} size={h.size} style={{color: WH}} />
          </div>
        );
      })}
    </>
  );
};

/* ---------- Szene 2: zwei Zahlen gesucht ---------- */

const HY = 870;
const HS = 64;
const HXS = 285; // Summe links (unter 3x)
const HXP = 745; // Produkt rechts (unter 2)
const BOX = '\\Box';
const prodRow = (n1: string, n2: string): Row => ({dy: 0, cx: HXP, nodes: [a('m1', n1, n1 === BOX ? C.vec : BL), a('md', '\\cdot', WH, {pad: 0.2}), a('m2', n2, n2 === BOX ? C.vec : YE), a('me', '='), a('mr', '2')]});
const sumRow = (n1: string, n2: string): Row => ({dy: 0, cx: HXS, nodes: [a('s1', n1, n1 === BOX ? C.vec : BL), a('sp', '+', WH), a('s2', n2, n2 === BOX ? C.vec : YE), a('se', '='), a('sr', '3')]});
const HINT: MState[] = [
  {at: T.mult - 0.1, nodes: [], rows: [prodRow(BOX, BOX)]},
  {at: T.add - 0.05, dur: 0.4, nodes: [], rows: [prodRow(BOX, BOX), sumRow(BOX, BOX)]},
  {at: T.eins - 0.1, dur: 0.4, nodes: [], rows: [prodRow('1', BOX), sumRow('1', BOX)]},
  {at: T.zwei - 0.05, dur: 0.4, nodes: [], rows: [prodRow('1', '2'), sumRow('1', '2')]},
];
const Hint: React.FC = () => {
  const t = useSec();
  if (t < T.mult - 0.2 || t > T_LAND + 1) return null;
  const o = hide(t, T.fak + 0.35, 0.4);
  const M = layoutState(MAIN[5], CX, MY, MS).atoms;
  const L = layoutState(HINT[3], CX, HY, HS).atoms;
  const Z = layoutState(MAIN[8], CX, MY, MS).atoms;
  const link = (from: P2, to: P2, at0: number) => {
    const p = ease(t, at0, 0.5);
    if (p <= 0) return null;
    const y0 = from.y - 46;
    const y1 = to.y + 54;
    const d = `M ${from.x} ${y0} C ${from.x} ${(y0 + y1) / 2}, ${to.x} ${(y0 + y1) / 2}, ${to.x} ${y1}`;
    return (
      <g>
        <path d={d} fill="none" stroke={WH} strokeOpacity={0.75} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1.2`} />
        <circle cx={to.x} cy={y1} r={7 * clamp(p * 5 - 4)} fill={WH} />
      </g>
    );
  };
  return (
    <>
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
        {link(L.mr, M.k, T.prod - 0.1)}
        {link(L.sr, M.t3, T.summe - 0.1)}
      </svg>
      <Morph t={t} states={HINT} cx={CX} cy={HY} size={HS} o={o} />
      <Fly tex="1" color={BL} from={L.s1} to={Z.o1} s0={HS} s1={MS * 0.9 * KW} at={T.fak} dur={0.8} arc={40} />
      <Fly tex="2" color={YE} from={L.s2} to={Z.o2} s0={HS} s1={MS * 0.9 * KW} at={T.fak} dur={0.8} arc={-20} />
    </>
  );
};

/* ---------- Ansatz: = A/(x+1) + B/(x+2) ---------- */

const den1 = (e: Partial<Atom> = {}): Node[] => [a('ax', 'x', BL, e), a('ap', '+', BL, e), a('ao', '1', BL, e)];
const den2 = (e: Partial<Atom> = {}): Node[] => [a('bx', 'x', YE, e), a('bp', '+', YE, e), a('bo', '2', YE, e)];
type Co = {tex: string; c: string; g?: number; o?: number};
const ansatz = (A: Co, B: Co, extra: {d1?: number; d2?: number} = {}): Node[] => [
  a('eq', '='),
  frac('fA', [a('A', A.tex, A.c, {glow: A.g, o: A.o})], den1({glow: extra.d1})),
  a('pl', '+', WH, {pad: 0.3}),
  frac('fB', [a('B', B.tex, B.c, {glow: B.g, o: B.o})], den2({glow: extra.d2})),
];
const NA: Co = {tex: 'A', c: BL};
const NB: Co = {tex: 'B', c: YE};
const boxA: Co = {tex: BOX, c: BL, o: 0.6};
const boxB: Co = {tex: BOX, c: YE, o: 0.6};
const RA: Co = {tex: '2', c: GN};
const RB: Co = {tex: '1', c: GN};
// Kopien der Faktoren, noch genau an ihrem Platz im großen Bruch
const ghost = (o: number): Row => {
  const h = {o: 0};
  return abs([frac('g', num(h), [a('l1', '(', BL, h), ...den1({o}), a('r1', ')', BL, h), a('l2', '(', YE, h), ...den2({o}), a('r2', ')', YE, h)], {o: 0})], MY, MS, AY, AS);
};
const ANS: MState[] = [
  {at: T.split - 0.55, dur: 0.01, nodes: [], rows: [ghost(0)]},
  {at: T.split - 0.5, dur: 0.01, nodes: [], rows: [ghost(1)]},
  {at: T.split - 0.45, dur: 0.95, nodes: ansatz(boxA, boxB)},
  {at: T.A - 0.1, dur: 0.35, nodes: ansatz({...NA, g: 1}, boxB)},
  {at: T.B - 0.1, dur: 0.35, nodes: ansatz({...NA, g: 0.6}, {...NB, g: 1})},
  {at: T.titel - 0.8, dur: 0.5, nodes: ansatz(NA, NB)},
  {at: T.umA - 0.15, dur: 0.35, nodes: ansatz({...NA, g: 1}, NB)},
  {at: T.zuA + 0.2, dur: 0.5, nodes: ansatz(NA, NB)},
  {at: T.landA - 0.1, dur: 0.3, nodes: ansatz({...RA, g: 1}, NB)},
  {at: T.fuerB + 0.3, dur: 0.4, nodes: ansatz(RA, {...NB, g: 1})},
  {at: T.zuB + 0.2, dur: 0.5, nodes: ansatz(RA, NB)},
  {at: T.landB - 0.1, dur: 0.3, nodes: ansatz(RA, {...RB, g: 1})},
  {at: T.gross, dur: 0.7, nodes: [], rows: [abs(ansatz(RA, RB), GY[1], GS[1], AY, AS)]},
];

/* ---------- Rechenzeile für A und B ---------- */

const bar = (v: string) => a('at', `\\Big|_{\\,x=${col(TQ, v)}}`, WH, {pad: 0.08});
const HID = {o: 0};
// Kopie des großen Bruchs ohne den zugedeckten Faktor
const rest = (k: 1 | 2, o: number): Row => {
  const keep = k === 1 ? 2 : 1;
  const c = keep === 1 ? BL : YE;
  const K = [a('lk', '(', c, HID), a('xd', 'x', c, {o}), a('pd', '+', c, {o}), a('od', `${keep}`, c, {o}), a('rk', ')', c, HID)];
  const X = [a('lc', '(', WH, HID), a('xc', 'x', WH, HID), a('pc', '+', WH, HID), a('oc', `${k}`, WH, HID), a('rc', ')', WH, HID)];
  return abs([frac('W', num({o}), k === 1 ? [...X, ...K] : [...K, ...X], {o: 0})], MY, MS, WY, WS);
};
const work = (k: 1 | 2): MState[] => {
  const A1 = k === 1;
  const N = A1 ? 'A' : 'B';
  const cN = A1 ? BL : YE; // Koeffizient
  const cK = A1 ? YE : BL; // übriger Faktor
  const v = `-${k}`;
  const keep = A1 ? '2' : '1';
  const head = (): Node[] => [a('N', N, cN), a('we', '=')];
  const f = (n: Node[], d: Node[]): Node => frac('W', n, d);
  const dx = (tex: string, c: string) => a('xd', tex, c);
  const openDen = [dx('x', cK), a('pd', '+', cK), a('od', keep, cK)];
  const insDen = [dx(v, TQ), a('pd', '+', cK), a('od', keep, cK)];
  const tRest = A1 ? T.restA : T.restB;
  const tVal = A1 ? T.wertA : T.wertB;
  const tFly = A1 ? T.flugA : T.flugB;
  const s: MState[] = [
    {at: tRest - 0.05, dur: 0.01, nodes: [], rows: [rest(k, 0)]},
    {at: tRest, dur: 0.01, nodes: [], rows: [rest(k, 1)]},
    {at: tRest + 0.05, dur: 0.95, nodes: [...head(), f(num({arcX: 330}), openDen)]},
    {at: tVal + 0.05, dur: 0.4, nodes: [...head(), f(num(), openDen), bar(v)]},
    // alle x gleichzeitig
    {at: tFly + 0.55, dur: 0.45, nodes: [...head(), f([a('c3', '3'), a('dt', '\\cdot'), a('xn', `(${v})`, TQ), a('pn', '+'), a('c5', '5')], insDen)]},
  ];
  if (A1) {
    s.push({at: T.m3 - 0.15, dur: 0.5, into: {dt: 'c3', xn: 'c3'}, nodes: [...head(), f([a('c3', '-3', WH, {glow: 0.7}), a('pn', '+'), a('c5', '5')], insDen)]});
    s.push({at: T.denA - 0.1, dur: 0.35, nodes: [...head(), f([a('c3', '-3'), a('pn', '+'), a('c5', '5')], [a('xd', v, TQ, {glow: 0.8}), a('pd', '+', cK), a('od', keep, cK, {glow: 0.8})])]});
    s.push({at: T.rechA1, dur: 0.5, into: {xd: 'od', pd: 'od'}, nodes: [...head(), f([a('c3', '-3'), a('pn', '+'), a('c5', '5')], [a('od', '1', WH)])]});
    s.push({at: T.rechA2, dur: 0.5, into: {c3: 'c5', pn: 'c5'}, nodes: [...head(), f([a('c5', '2', WH)], [a('od', '1', WH)])]});
    s.push({at: T.ergA - 0.3, dur: 0.5, into: {od: 'c5'}, nodes: [...head(), a('c5', '2', GN, {glow: 1, pad: 0.3})]});
  } else {
    s.push({at: T.m6 - 0.1, dur: 0.5, into: {dt: 'c3', xn: 'c3', xd: 'od', pd: 'od'}, nodes: [...head(), f([a('c3', '-6'), a('pn', '+'), a('c5', '5')], [a('od', '-1', WH)])]});
    s.push({at: T.zaehlB - 0.15, dur: 0.45, into: {c3: 'c5', pn: 'c5'}, nodes: [...head(), f([a('c5', '-1', WH, {glow: 0.8})], [a('od', '-1', WH)])]});
    s.push({at: T.denB - 0.15, dur: 0.35, nodes: [...head(), f([a('c5', '-1', WH)], [a('od', '-1', WH, {glow: 0.8})])]});
    s.push({at: T.ergB - 0.3, dur: 0.5, into: {od: 'c5'}, nodes: [...head(), a('c5', '1', GN, {glow: 1, pad: 0.3})]});
  }
  return s;
};
let _w: MState[][] | null = null;
const WORK = () => (_w = _w ?? [work(1), work(2)]);

const Work: React.FC<{k: 1 | 2}> = ({k}) => {
  const t = useSec();
  const st = WORK()[k - 1];
  const land = k === 1 ? T.landA : T.landB;
  const erg = k === 1 ? T.ergA : T.ergB;
  if (t < st[0].at || t > land + 0.5) return null;
  const fly = k === 1 ? T.flugA : T.flugB;
  const b = factorBox(MAIN_STAGE, k);
  const lab = layoutState(labelStates(k, 0, 1, 2)[1], b.x, b.y, LABEL_S).atoms.n;
  const opened = layoutState(st[4], CX, WY, WS).atoms;
  const res = layoutState(st[st.length - 1], CX, WY, WS).atoms.c5;
  const slot = layoutState(ANS[7], CX, AY, AS).atoms[k === 1 ? 'A' : 'B'];
  const ring = bump(t, erg + 0.05, 1.0);
  const v = `-${k}`;
  return (
    <>
      <Morph t={t} states={st} cx={CX} cy={WY} size={WS} o={hide(t, land - 0.75, 0.4)} />
      {ring > 0.01 ? <div style={{position: 'absolute', left: res.x - 40, top: res.y - 40, width: 80, height: 80, boxSizing: 'border-box', borderRadius: 46, border: `4px solid ${GN}`, boxShadow: `0 0 28px ${GN}88`, opacity: Math.min(1, ring * 1.3), transform: `scale(${1.5 - 0.5 * clamp((t - erg) / 0.4)})`}} /> : null}
      <Fly tex={v} color={TQ} from={lab} to={opened.xn} s0={LABEL_S} s1={WS * 0.9} at={fly} dur={0.8} arcX={k === 1 ? -60 : 60} />
      <Fly tex={v} color={TQ} from={lab} to={opened.xd} s0={LABEL_S} s1={WS * 0.9} at={fly} dur={0.8} arcX={k === 1 ? 150 : 190} />
      <Fly tex={k === 1 ? '2' : '1'} color={GN} from={res} to={slot} s0={WS} s1={AS * 0.9} at={land - 0.75} dur={0.75} arcX={k === 1 ? -50 : 50} />
    </>
  );
};

/* ---------- Szene 6: warum das funktioniert ---------- */

const QY = 640;
const QS = 50;
const T_MUL = T.mal;
const T_ROW2 = T.zeile2;
const grp1 = (e: Partial<Atom> = {}): Node[] => [a('l1', '(', BL, e), a('x1', 'x', BL, e), a('p1', '+', BL, e), a('o1', '1', BL, e), a('r1', ')', BL, e)];
const grp2 = (e: Partial<Atom> = {}): Node[] => [a('l2', '(', YE, e), a('x2', 'x', YE, e), a('p2', '+', YE, e), a('o2', '2', YE, e), a('r2', ')', YE, e)];
const lineEq = (e1: Partial<Atom> = {}, e2: Partial<Atom> = {}): Node[] => [...num(), a('eq', '='), a('A', 'A', BL), ...grp2(e2), a('pl', '+'), a('B', 'B', YE), ...grp1(e1)];
const WHY: MState[] = [
  {at: T.warum - 0.02, dur: 0.01, nodes: [], rows: [abs(bruch(), GY[0], GS[0], QY, QS), abs(ansatz(RA, RB), GY[1], GS[1], QY, QS)]},
  {at: T.warum + 0.05, dur: 0.8, nodes: [], rows: [abs([frac('F', num(), [...grp1(), ...grp2()]), ...ansatz(NA, NB)], QY, 50, QY, QS)]},
  // der gemeinsame Nenner geht auf die andere Seite, je ein Faktor kürzt sich weg
  {at: T_MUL, dur: 0.9, nodes: lineEq({arc: -150}, {arc: 130})},
];
const n1 = (id: string, tex: string, c: string = TQ, extra: Partial<Atom> = {}) => a(id, tex, c, extra);
const NY = 860;
const WHY2: MState[] = [
  {at: T_ROW2 - 0.05, dur: 0.01, nodes: [], rows: [abs(lineEq(), QY, QS, NY, QS)]},
  {at: T_ROW2, dur: 0.7, nodes: lineEq()},
  {
    at: T.einsetzen - 0.1,
    dur: 0.5,
    nodes: [],
    rows: [
      abs([a('c3', '3'), a('dt', '\\cdot'), n1('xn', '(-1)'), a('pn', '+'), a('c5', '5')], NY - 20, 56, NY, QS),
      abs([a('eq', '='), a('A', 'A', BL), a('l2', '(', YE), n1('x2', '-1'), a('p2', '+', YE), a('o2', '2', YE), a('r2', ')', YE), a('pl', '+'), a('B', 'B', YE), a('l1', '(', BL), n1('x1', '-1'), a('p1', '+', BL), a('o1', '1', BL), a('r1', ')', BL)], NY + 75, 56, NY, QS),
    ],
  },
  {
    at: T.nullst + 0.05,
    dur: 0.6,
    into: {c3: 'c5', dt: 'c5', xn: 'c5', pn: 'c5', l2: 'o2', x2: 'o2', p2: 'o2', r2: 'o2', l1: 'o1', x1: 'o1', p1: 'o1', r1: 'o1'},
    scale: 1.3,
    nodes: [a('c5', '2'), a('eq', '='), a('A', 'A', BL), a('d2', '\\cdot', WH, {pad: 0.2}), a('o2', '1', WH), a('pl', '+'), a('B', 'B', YE), a('d1', '\\cdot', WH, {pad: 0.2}), a('o1', '0', WH, {glow: 1})],
  },
  {at: T.weg - 0.05, dur: 0.5, into: {B: 'o1', d1: 'o1'}, scale: 1.3, nodes: [a('c5', '2'), a('eq', '='), a('A', 'A', BL), a('d2', '\\cdot', WH, {pad: 0.2}), a('o2', '1', WH), a('pl', '+'), a('o1', '0', WH, {glow: 1})]},
  // „+ 0“ verblasst am Platz; in die 1 gleiten darf es nicht, sonst steht kurz „A · 10“ da
  {at: T.weg + 0.8, dur: 0.5, scale: 1.3, nodes: [a('c5', '2'), a('eq', '='), a('A', 'A', BL), a('d2', '\\cdot', WH, {pad: 0.2}), a('o2', '1', WH), a('pl', '+', WH, {o: 0}), a('o1', '0', WH, {o: 0})]},
  {at: T.weg + 1.45, dur: 0.5, into: {d2: 'A', o2: 'A'}, nodes: [], rows: [abs([a('c5', '2', GN, {glow: 1}), a('eq', '='), a('A', 'A', BL)], NY, 76, NY, QS)]},
];
const Why: React.FC = () => {
  const t = useSec();
  if (t < T.warum - 0.02 || t > T.jetzt + 0.4) return null;
  const o = hide(t, T.jetzt - 0.3, 0.35);
  const nMul = show(t, T.gl + 0.1, 0.45) * hide(t, T_MUL - 0.05, 0.3);
  const nVal = show(t, T.einsetzen - 0.6, 0.4) * hide(t, T.weg + 1.4, 0.35);
  const hint = show(t, T.weg + 1.9, 0.5);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity: o}}>
      <Morph t={t} states={WHY} cx={CX} cy={QY} size={QS} />
      <Centered y={800} o={nMul}>
        <Tex tex={`\\cdot\\;${col(BL, '(x+1)')}${col(YE, '(x+2)')}`} size={54} style={{color: WH}} />
        <div style={{fontFamily: F.body, fontWeight: 500, fontSize: 32, color: C.vec, marginTop: 14}}>on both sides</div>
      </Centered>
      <Centered y={752} o={nVal}>
        <Tex tex={`x = ${col(TQ, '-1')}`} size={50} style={{color: WH}} />
      </Centered>
      <Morph t={t} states={WHY2} cx={CX} cy={NY} size={QS} />
      <Centered y={958} o={show(t, T.weg + 1.75, 0.45)}>
        <div style={{fontFamily: F.body, fontWeight: 500, fontSize: 34, color: C.vec}}>just like covering it up</div>
      </Centered>
      {hint > 0.01 ? (
        <div style={{position: 'absolute', left: 130, width: 780, top: 1130, transform: `translateY(-50%) translateY(${(1 - hint) * 14}px)`, boxSizing: 'border-box', padding: '20px 30px', borderRadius: 24, border: '2px solid rgba(166,173,211,.45)', background: 'rgba(20,22,52,.78)', opacity: hint, textAlign: 'center', fontFamily: F.body, fontWeight: 600, fontSize: 36, lineHeight: 1.32, textWrap: 'balance', color: WH}}>
          Works directly when all linear factors are distinct.
        </div>
      ) : null}
    </div>
  );
};
const Centered: React.FC<{y: number; o: number; children: React.ReactNode}> = ({y, o, children}) =>
  o <= 0.01 ? null : <div style={{position: 'absolute', left: 60, width: 920, top: y, transform: `translateY(-50%) translateY(${(1 - o) * 12}px)`, opacity: o, textAlign: 'center', whiteSpace: 'nowrap'}}>{children}</div>;

/* ---------- Aufgabe klein oben, am Ende linke Seite des Ergebnisses ---------- */

const taskNodes = (): Node[] => [a('int', '\\textstyle\\int', WH, {pad: 0.04}), frac('F', num(), poly()), a('dx', 'dx', WH, {pad: 0.1})];
const TASK: MState[] = [
  {at: T.zerl + 0.35, nodes: taskNodes()},
  {at: T.zusammen, dur: 0.8, nodes: [], rows: [abs([...taskNodes(), a('teq', '=')], RES_Y[0], 62, TASK_Y, TASK_S)]},
];

/* ---------- Integrieren ---------- */

const IY = 640;
const IS = 60;
const T_LN1 = T.log - 0.25;
const T_LN2 = T.log + 0.6;
const T_C = T.konst + 0.3;
const abst = (k: 1 | 2, delay = 0): Node[] => {
  const c = k === 1 ? BL : YE;
  const p = k === 1 ? 'a' : 'b';
  return [a(`ln${k}`, '\\ln', WH, {pad: 0.09, delay}), a(`v${k}`, '|', WH, {delay}), a(`${p}x`, 'x', c), a(`${p}p`, '+', c), a(`${p}o`, `${k}`, c), a(`w${k}`, '|', WH, {delay})];
};
const int2 = (): Node[] => [a('i2', '\\displaystyle\\int', WH, {from: 'i1', pad: 0.04}), frac('fB', [a('B', '1', GN)], den2()), a('d2', 'dx', WH, {pad: 0.08})];
const lnRow = (c: boolean, delay = 0): Node[] => [a('A', '2', GN), ...abst(1), a('pl', '+'), ...abst(2, delay), ...(c ? [a('pC', '+', WH), a('C', 'C', WH, {glow: 1, pad: 0.3})] : [])];
const INTG: MState[] = [
  {at: T.jetzt - 0.05, nodes: [a('i1', '\\displaystyle\\int', WH, {pad: 0.04}), a('lp', '\\bigg('), frac('fA', [a('A', '2', GN)], den1()), a('pl', '+'), frac('fB', [a('B', '1', GN)], den2()), a('rp', '\\bigg)'), a('d2', 'dx', WH, {pad: 0.08})]},
  {at: T.integ - 0.25, dur: 0.8, nodes: [a('A', '2', GN, {arc: 70}), a('i1', '\\displaystyle\\int', WH, {pad: 0.04}), frac('fA', [a('e1', '1', WH, {delay: 0.3})], den1()), a('d1', 'dx', WH, {from: 'd2', pad: 0.08}), a('pl', '+'), ...int2()]},
  {at: T_LN1, dur: 0.7, into: {i1: 'ln1', d1: 'w1', e1: 'ln1'}, nodes: [a('A', '2', GN), ...abst(1, 0.15), a('pl', '+'), ...int2()]},
  {at: T_LN2, dur: 0.7, into: {i2: 'ln2', d2: 'w2', B: 'ln2'}, nodes: lnRow(false, 0.15)},
  {at: T.zusammen, dur: 0.8, nodes: [], rows: [abs(lnRow(false), RES_Y[1], 53, IY, IS)]},
  {at: T_C, dur: 0.45, nodes: [], rows: [abs(lnRow(true), RES_Y[1], 53, IY, IS)]},
];
const Integrate: React.FC = () => {
  const t = useSec();
  const o = 1 - ctaOut(t);
  if (t < T.jetzt - 0.1 || o <= 0.01) return null;
  const rule = show(t, T.dafuer + 0.1, 0.5) * hide(t, T.zusammen - 0.15, 0.35);
  const box = show(t, T.box, 0.5) * o;
  const g = bump(t, T.box, 1.3);
  const c = t > T_C ? layoutState(INTG[5], CX, IY, IS).atoms.C : null;
  const cp = bump(t, T_C + 0.2, 1.1);
  return (
    <>
      {box > 0.01 ? <div style={{position: 'absolute', left: 104, width: 832, top: RES_Y[0] - 105, height: RES_Y[1] - RES_Y[0] + 185, boxSizing: 'border-box', borderRadius: 28, border: `3px solid rgba(123,234,156,${0.6 + 0.4 * g})`, background: 'rgba(12,34,30,.42)', boxShadow: `0 0 ${26 + 60 * g}px rgba(123,234,156,${0.2 + 0.35 * g})`, opacity: box, transform: `scale(${0.96 + 0.04 * box})`}} /> : null}
      <Morph t={t} states={INTG} cx={CX} cy={IY} size={IS} o={o} />
      {c && cp > 0.01 ? <div style={{position: 'absolute', left: c.x - 45, top: c.y - 45, width: 90, height: 90, boxSizing: 'border-box', borderRadius: 45, border: '4px solid #fff', boxShadow: '0 0 26px rgba(255,255,255,.55)', opacity: Math.min(1, cp * 1.3) * o, transform: `scale(${1.5 - 0.5 * clamp((t - T_C) / 0.5)})`}} /> : null}
      <Centered y={890} o={rule}>
        <div style={{display: 'inline-block', padding: '24px 38px', borderRadius: 24, border: '2px solid rgba(166,173,211,.45)', background: 'rgba(20,22,52,.78)'}}>
          <Tex tex={`\\displaystyle\\int \\frac{1}{x+a}\\,dx = \\ln|x+a| + C`} size={52} style={{color: WH}} />
        </div>
      </Centered>
    </>
  );
};

/* ---------- Überschrift ---------- */

const Title: React.FC = () => {
  const t = useSec();
  const o = show(t, T.titel - 0.15, 0.5) * hide(t, T.umA - 0.15, 0.35);
  const s = show(t, T.titel + 0.45, 0.5) * hide(t, T.umA - 0.15, 0.35);
  if (o <= 0.01) return null;
  const w = 720 * ease(t, T.titel - 0.1, 0.6);
  return (
    <>
      <div style={{position: 'absolute', left: 0, width: 1040, top: 808, textAlign: 'center', fontFamily: F.display, fontWeight: 800, fontSize: 66, letterSpacing: '-.02em', color: WH, opacity: o, transform: `translateY(${(1 - o) * 16}px)`}}>THE COVER-UP METHOD</div>
      <div style={{position: 'absolute', left: CX - w / 2, top: 900, width: w, height: 5, borderRadius: 3, background: `linear-gradient(90deg, ${BL}, ${YE})`, opacity: o}} />
      <div style={{position: 'absolute', left: 0, width: 1040, top: 920, textAlign: 'center', fontFamily: F.body, fontWeight: 500, fontSize: 36, color: C.vec, opacity: s}}>Heaviside method</div>
    </>
  );
};

/* ---------- Blitz, Ton ---------- */

const Flash: React.FC = () => {
  const t = useSec();
  const fl = Math.max(bump(t, T.zu0, 0.4) * 0.6, bump(t, T.titel, 0.4) * 0.4, bump(t, T.gross + 0.5, 0.45) * 0.5, bump(t, T.box, 0.45) * 0.8);
  return fl > 0 ? <AbsoluteFill style={{background: C.txt, opacity: 0.07 * fl}} /> : null;
};

const PRESS = [T.zu0, T.zuA, T.zuB];
const SFX: [number, string, number][] = [
  [0.02, 'click', 0.22],
  ...HOOK.map((h) => [h.at, 'tick', 0.1] as [number, string, number]),
  ...PRESS.map((s) => [s - 0.6, 'whoosh', 0.2] as [number, string, number]),
  ...PRESS.map((s) => [s - 0.02, 'lock', 0.3] as [number, string, number]),
  [T.erstes - 0.1, 'whoosh', 0.12],
  [T.prod, 'tick', 0.16],
  [T.summe, 'tick', 0.16],
  [T.eins, 'tick', 0.18],
  [T.zwei, 'tick', 0.18],
  [T_LAND, 'click', 0.2],
  [T.split - 0.3, 'whoosh', 0.16],
  [T.titel, 'accent_small', 0.2],
  [T.restA + 0.1, 'whoosh', 0.12],
  [T.restB + 0.1, 'whoosh', 0.12],
  [T.flugA + 0.1, 'whoosh', 0.14],
  [T.flugB + 0.1, 'whoosh', 0.14],
  [T.flugA + 0.8, 'click', 0.24],
  [T.flugB + 0.8, 'click', 0.24],
  ...[T.m3, T.rechA1 + 0.2, T.rechA2 + 0.2, T.m6, T.zaehlB].map((s) => [s, 'tick', 0.15] as [number, string, number]),
  [T.landA, 'lock_hi', 0.26],
  [T.landB, 'lock_hi', 0.26],
  [T.gross + 0.3, 'accent_small', 0.2],
  [T_MUL, 'whoosh', 0.16],
  [T.einsetzen + 0.15, 'click', 0.18],
  [T.nullst + 0.3, 'tick', 0.16],
  [T.weg + 0.9, 'collapse', 0.12],
  [T.weg + 1.6, 'accent_small', 0.18],
  [T.integ - 0.1, 'whoosh', 0.14],
  [T_LN1 + 0.3, 'tick', 0.18],
  [T_LN2 + 0.3, 'tick', 0.18],
  [T_C, 'tick', 0.2],
  [T.box, 'lock_hi', 0.36],
  [T.box, 'accent', 0.2],
  [T.cta - 0.1, 'swell', 0.28],
];

/* ---------- Komposition ---------- */

export type ZMProps = {music: boolean; voice: boolean; check?: boolean};

// Prüfung: alle Zustände auf Breite und Ränder (60 < x < 940), Zeitfolge der Zustände
const checkAll = () => {
  const errs: string[] = [];
  const all: [string, MState[], number, number, number][] = [
    ['Bruch', MAIN, CX, MY, MS],
    ['Suche', HINT, CX, HY, HS],
    ['Ansatz', ANS, CX, AY, AS],
    ['A', WORK()[0], CX, WY, WS],
    ['B', WORK()[1], CX, WY, WS],
    ['Warum', WHY, CX, QY, QS],
    ['Warum2', WHY2, CX, NY, QS],
    ['Aufgabe', TASK, CX, TASK_Y, TASK_S],
    ['Integrieren', INTG, CX, IY, IS],
  ];
  all.forEach(([name, sts, cx, cy, size]) =>
    sts.forEach((st, i) => {
      const L = layoutState(st, cx, cy, size);
      const at = Object.values(L.atoms).filter((q) => (q.a.o ?? 1) > 0.01);
      if (at.length) {
        const right = Math.max(...at.map((q) => q.x + q.w / 2));
        const left = Math.min(...at.map((q) => q.x - q.w / 2));
        if (right > 936 || left < 90 || L.width > 830) errs.push(`${name} ${i} (t=${st.at.toFixed(2)}): Rand ${Math.round(left)}–${Math.round(right)}`);
      }
      const p = sts[i - 1];
      if (p && st.at < p.at + (p.dur ?? 0.6) * 0.95) errs.push(`${name} ${i}: Übergang bei t=${st.at.toFixed(2)} beginnt vor dem Ende des vorigen`);
    }),
  );
  if (errs.length) throw new Error('PRUEFUNG: ' + errs.join(' ; '));
};

const Stage: React.FC = () => {
  const t = useSec();
  const work = t < T.warum - 0.02;
  return (
    <>
      <Hook />
      <Title />
      <Integrate />
      <Morph t={t} states={TASK} cx={CX} cy={TASK_Y} size={TASK_S} o={1 - ctaOut(t)} />
      {work ? (
        <>
          <Hint />
          <Morph t={t} states={MAIN} cx={CX} cy={MY} size={MS} />
          <Morph t={t} states={ANS} cx={CX} cy={AY} size={AS} />
          <Plate st={MAIN_HOOK} k={1} press={T.zu0} out={T.erstes - 0.35} />
          <Plate st={MAIN_STAGE} k={1} press={T.zuA} out={T.landA - 0.35} zero={T.nullA} value={T.wertA} fly={T.flugA} />
          <Plate st={MAIN_STAGE} k={2} press={T.zuB} out={T.landB - 0.35} zero={T.nullB} value={T.wertB} fly={T.flugB} />
          <Work k={1} />
          <Work k={2} />
        </>
      ) : (
        <Why />
      )}
    </>
  );
};

export const VideoZM: React.FC<ZMProps> = ({music, voice, check}) => {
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
