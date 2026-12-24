// Klausurvideo „Taylorpolynom von e^{x²}·cos x ohne Ableiten“ (Mathe 2, 8 Punkte).
// Morph-Kit aus src/pi/. Eine Bühne: f(x) → bekannte Reihen → x durch x² ersetzen → O(x⁶) → Produkt mit Bögen,
// Ergebnisse in Potenz-Spalten → T₄ → Grenzwert. Dauerhafte App-Pille unten (ersetzt das Logo-Wasserzeichen),
// die im CTA zur App-Karte wird. Farben: Weiß Grundfarbe, Blau = aus e^{x²}, Türkis = aus cos x, Gelb = Hervorhebung.
// Mathematik mit Assertions in taylor.ts.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import 'katex/dist/katex.min.css';
import {C, MARGIN, W} from '../theme';
import {F, useTexFonts} from '../fonts';
import {bump, clamp, easeInCubic, easeOutExpo, lerp, prog, sec, springOS} from '../math';
import {Backdrop, Grain, Tex, useSec} from '../ui';
import {MUSIC, SUBTITLES, T, VOICE, VOICE_PIECES} from './timeline';
import {Atom, atomAt, frac, hide, layoutState, MState, Morph, Node, Row, shadow, show, useTexReady} from './kit';
import {ease} from './common';
import './taylor';

/* ---------- Farben, Tex-Helfer ---------- */

const BL = '#55ADFF'; // alles aus e^{x²}
const TQ = C.cyan; // alles aus cos x
const YE = C.eig; // Hervorhebung
const GR = '#737A9E'; // ausgegraut, Rest
const WH = C.txt;
const bl = (s: string) => `\\textcolor{${BL}}{${s}}`;
const tq = (s: string) => `\\textcolor{${TQ}}{${s}}`;
const ye = (s: string) => `\\textcolor{${YE}}{${s}}`;
const DF = (n: string, d: string) => `\\displaystyle\\frac{${n}}{${d}}`;
const F_TEX = `f(x) = ${bl('e^{x^2}')}\\cdot ${tq('\\cos(x)')}`;
const LIM_TEX = (s = '\\dfrac') => `\\lim_{x\\to 0}\\,${s}{${bl('e^{x^2}')}${tq('\\cos x')} - 1 - \\frac{x^2}{2}}{x^4}`;

/* ---------- Aufgabenkarte ---------- */

const BIG = {top: 330, h: 690};
const SMALL = {top: 300, h: 250};
const ROW_A = 100; // kompakt: Mitte der Zeile a) in der Karte
const ROW_B = 182; // kompakt: Mitte der Zeile b)
const compactK = (t: number) => ease(t, T.compact, 0.9);
const cardOut = (t: number) => easeInCubic(clamp((t - (T.cta - 0.25)) / 0.45));

const Check: React.FC<{o: number}> = ({o}) =>
  o <= 0.01 ? null : <span style={{marginLeft: 12, fontFamily: F.display, fontWeight: 800, fontSize: 32, color: YE, opacity: o, display: 'inline-block', transform: `scale(${0.6 + 0.4 * o})`, textShadow: `0 0 14px ${YE}`}}>✓</span>;

const TaskCard: React.FC = () => {
  const t = useSec();
  const gone = cardOut(t);
  if (gone >= 1) return null;
  const k = compactK(t);
  const top = lerp(BIG.top, SMALL.top, k);
  const h = lerp(BIG.h, SMALL.h, k);
  const big = 1 - clamp(k * 4);
  const small = clamp(k * 2 - 1);
  const pts = bump(t, 0.9, 0.7);
  // b) leuchtet, wenn der zweite Aufgabenteil drankommt
  const bGlow = ease(t, T.zweiter - 0.1, 0.4) * (1 - ease(t, T.zweiter + 1.4, 0.6));
  const aGlow = bump(t, T.reihen - 0.1, 1.2);
  const okA = show(t, T.t4 + 0.9, 0.4);
  const okB = show(t, T.res + 0.2, 0.4);
  const label = (s: string) => <span style={{fontFamily: F.mono, fontWeight: 600, fontSize: 26, color: YE, marginRight: 14}}>{s}</span>;
  return (
    <div
      style={{
        position: 'absolute',
        left: MARGIN,
        top,
        width: W - 2 * MARGIN,
        height: h,
        boxSizing: 'border-box',
        borderRadius: 26,
        border: '1.5px solid rgba(255,255,255,.18)',
        background: 'linear-gradient(180deg, rgba(20,22,52,.96), rgba(10,11,32,.94))',
        boxShadow: '0 30px 90px rgba(0,0,0,.4)',
        opacity: 1 - gone,
      }}
    >
      <div style={{position: 'absolute', left: 34, top: 24, fontFamily: F.mono, fontWeight: 600, fontSize: 24, letterSpacing: '.1em', color: YE}}>CALCULUS EXAM PROBLEM</div>
      <div
        style={{
          position: 'absolute',
          right: 30,
          top: 16,
          padding: '5px 14px',
          borderRadius: 999,
          border: `2px solid ${YE}`,
          fontFamily: F.mono,
          fontWeight: 700,
          fontSize: 22,
          letterSpacing: '.06em',
          color: YE,
          background: `rgba(255,194,71,${0.1 + 0.2 * pts})`,
          boxShadow: pts > 0.02 ? `0 0 ${30 * pts}px rgba(255,194,71,${0.5 * pts})` : undefined,
          transform: `scale(${1 + 0.08 * pts})`,
        }}
      >
        8 POINTS
      </div>
      {big > 0.01 ? (
        <div style={{opacity: big}}>
          <div style={{position: 'absolute', left: 34, top: 92, fontFamily: F.body, fontWeight: 500, fontSize: 32, color: C.txt2}}>Consider the function</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 200, display: 'flex', justifyContent: 'center', transform: 'translateY(-50%)'}}>
            <Tex tex={F_TEX} size={62} style={{color: WH}} />
          </div>
          <div style={{position: 'absolute', left: 34, right: 34, top: 280, fontFamily: F.body, fontWeight: 500, fontSize: 33, lineHeight: 1.32, color: WH}}>
            {label('a)')}Find the 4th-degree Taylor polynomial at&nbsp;x₀&nbsp;=&nbsp;0.
          </div>
          <div style={{position: 'absolute', left: 34, right: 34, top: 400, fontFamily: F.body, fontWeight: 500, fontSize: 33, color: WH}}>
            {label('b)')}Use it to compute the limit
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', transform: 'translateY(-50%)'}}>
            <Tex tex={LIM_TEX()} size={52} style={{color: WH}} />
          </div>
        </div>
      ) : null}
      {small > 0.01 ? (
        <>
          <div style={{position: 'absolute', left: 30, top: ROW_A, display: 'flex', alignItems: 'center', transform: 'translateY(-50%)', opacity: small, whiteSpace: 'nowrap', textShadow: aGlow > 0.02 ? `0 0 ${20 * aGlow}px ${YE}` : undefined}}>
            {label('a)')}
            <Tex tex={`T_4 \\text{ of } ${F_TEX.replace('\\cos(x)', '\\cos x')} \\text{ at } x_0 = 0`} size={33} style={{color: WH}} />
            <Check o={okA} />
          </div>
          <div
            style={{
              position: 'absolute',
              left: 18,
              right: 18,
              top: ROW_B - 46,
              height: 92,
              borderRadius: 16,
              background: `rgba(255,194,71,${0.1 * bGlow})`,
              border: `2px solid rgba(255,194,71,${0.7 * bGlow})`,
              boxShadow: bGlow > 0.02 ? `0 0 ${30 * bGlow}px rgba(255,194,71,${0.35 * bGlow})` : undefined,
              opacity: small,
            }}
          />
          <div style={{position: 'absolute', left: 30, top: ROW_B, display: 'flex', alignItems: 'center', transform: 'translateY(-50%)', opacity: small, whiteSpace: 'nowrap'}}>
            {label('b)')}
            <Tex tex={LIM_TEX()} size={31} style={{color: WH}} />
            <Check o={okB} />
          </div>
        </>
      ) : null}
    </div>
  );
};

/* ---------- Hook: viermal ableiten? ---------- */

const D_ROWS: {tex: string; y: number; at: number; size: number}[] = [
  {tex: `f'(x) = ${bl('e^{x^2}')}\\,\\big(2x\\,${tq('\\cos x')} - ${tq('\\sin x')}\\big)`, y: 1090, at: T.viermal - 0.05, size: 44},
  {tex: `f''(x) = \\;?`, y: 1185, at: T.ableiten + 0.05, size: 40},
  {tex: `f'''(x) = \\;?`, y: 1185, at: T.ableiten + 0.3, size: 40},
  {tex: `f^{(4)}(x) = \\;?`, y: 1185, at: T.ableiten + 0.55, size: 40},
];
const D_X = [540, 250, 540, 830];
const D_W = [620, 190, 210, 230];
const Derivs: React.FC = () => {
  const t = useSec();
  const o = hide(t, T.compact - 0.35, 0.45);
  if (o <= 0.01 || t < T.viermal - 0.1) return null;
  return (
    <>
      {D_ROWS.map((r, i) => {
        const p = show(t, r.at, 0.4);
        if (p <= 0.01) return null;
        const dim = 1 - 0.45 * ease(t, T.ohne + 0.5, 0.5);
        const sk = easeOutExpo(clamp((t - (T.ohne + 0.12 * i)) / 0.35));
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: D_X[i], top: r.y, transform: `translate(-50%, -50%) translateY(${(1 - p) * 12}px)`, opacity: p * o * dim, whiteSpace: 'nowrap', textShadow: shadow}}>
              <Tex tex={r.tex} size={r.size} style={{color: WH}} />
            </div>
            {sk > 0 ? (
              <div style={{position: 'absolute', left: D_X[i] - D_W[i] / 2 - 8, top: r.y - 2, width: (D_W[i] + 16) * sk, height: 6, borderRadius: 3, background: YE, boxShadow: `0 0 14px ${YE}`, opacity: o, transform: 'rotate(-3deg)', transformOrigin: 'left center'}} />
            ) : null}
          </React.Fragment>
        );
      })}
    </>
  );
};

/* ---------- Bühne: ein Morph ---------- */

const MY = 900;
const FS = 54;
const DY0 = -250; // f(x) = … / Produkt / T₄ oben
const DY_E = -80; // e-Reihe
const DY_C = 230; // cos-Reihe
const DY_N = -92; // Rechennotiz beim Ausmultiplizieren
const DY_H = 30; // Spaltenköpfe
const DY_1 = 130; // erste Zeile der Spalten
const DROW = 105; // Zeilenabstand in den Spalten
const DY_REST = 130 + 2 * 105; // Rest O(x⁶): leere untere Spaltenzeile
const DY_LIM = 60; // Grenzwertzeile
const DY_CARD_B = SMALL.top + ROW_B - MY; // Zeile b) in der Karte
const DY_CARD_A = SMALL.top + ROW_A - MY;
const XC = [215, 500, 790]; // Spalten x⁰, x², x⁴
const PS = 0.84; // Produktzeile
const COL = 0.74; // Spalteneinträge
const NS = 0.8; // Rechennotiz

const a = (id: string, tex: string, color: string = WH, extra: Partial<Atom> = {}): Atom => ({id, tex, color, ...extra});
type G = Partial<Record<string, number>>;
// Glow/Farbe/Deckkraft per id nachträglich setzen
const style = (nodes: Node[], g: G = {}, c: Partial<Record<string, string>> = {}, o: G = {}): Node[] =>
  nodes.map((n) => ('num' in n ? {...n, num: style(n.num, g, c, o), den: style(n.den, g, c, o)} : {...n, glow: g[n.id] ?? n.glow ?? 0, color: c[n.id] ?? n.color, o: o[n.id] ?? n.o ?? 1}));

// f(x) = e^{x²} · cos x
const fRow = (): Node[] => [a('fx', 'f(x)'), a('fq', '='), a('fE', 'e^{x^2}', BL), a('fd', '\\cdot'), a('fC', '\\cos x', TQ)];

// e-Reihe in ihren Stufen
type EStep = 'known' | 'mark' | 'sub' | 'simp2' | 'simp3' | 'gray' | 'O';
const eRow = (st: EStep): Node[] => {
  const X = (s: string) => (st === 'mark' ? ye(s) : st === 'sub' ? `(${ye('x^2')})` : s);
  const lhs = st === 'known' ? 'e^{x}' : st === 'mark' ? `e^{${ye('x')}}` : st === 'sub' ? `e^{${ye('x^2')}}` : 'e^{x^2}';
  const e1 = st === 'known' ? 'x' : st === 'mark' ? ye('x') : st === 'sub' ? ye('x^2') : 'x^2';
  const e2 = st === 'known' ? DF('x^2', '2!') : st === 'mark' || st === 'sub' ? DF(`${X('x')}^2`, '2!') : DF('x^4', '2');
  const e3 = st === 'known' ? DF('x^3', '3!') : st === 'mark' || st === 'sub' || st === 'simp2' ? DF(`${st === 'simp2' ? '(x^2)' : X('x')}^3`, '3!') : DF('x^6', '6');
  const g3 = st === 'gray';
  const out: Node[] = [a('eL', lhs, BL, {from: 'fE'}), a('eq1', '='), a('e0', '1', BL), a('pa', '+'), a('e1', e1, BL), a('pb', '+'), a('e2', e2, BL), a('pc', '+')];
  if (st === 'O') out.push(a('eO', 'O(x^6)', GR));
  else out.push(a('e3', e3, g3 ? GR : BL, {o: g3 ? 0.55 : 1}), a('pd', '+', WH, {o: g3 ? 0.55 : 1}), a('ed', '\\dots', g3 ? GR : WH, {o: g3 ? 0.55 : 1}));
  return out;
};
type CStep = 'known' | 'two' | 'four' | 'O';
const cRow = (st: CStep): Node[] => {
  const c2 = st === 'known' ? DF('x^2', '2!') : DF('x^2', '2');
  const c4 = st === 'known' || st === 'two' ? DF('x^4', '4!') : DF('x^4', '24');
  const out: Node[] = [a('cL', '\\cos x', TQ, {from: 'fC'}), a('eq2', '='), a('c0', '1', TQ), a('ma', '-'), a('c2', c2, TQ), a('pe', '+'), a('c4', c4, TQ)];
  if (st === 'O') out.push(a('pf', '+'), a('cO', 'O(x^6)', GR));
  else out.push(a('mb', '-'), a('cd', '\\dots'));
  return out;
};

// Produkt (1 + x² + x⁴/2)·(1 − x²/2 + x⁴/24)
const prodRow = (): Node[] => [
  a('pL1', '\\Big('),
  a('e0', '1', BL),
  a('pa', '+'),
  a('e1', 'x^2', BL),
  a('pb', '+'),
  a('e2', DF('x^4', '2'), BL),
  a('pR1', '\\Big)'),
  a('dot', '\\cdot'),
  a('pL2', '\\Big('),
  a('c0', '1', TQ),
  a('ma', '-'),
  a('c2', DF('x^2', '2'), TQ),
  a('pe', '+'),
  a('c4', DF('x^4', '24'), TQ),
  a('pR2', '\\Big)'),
];
const NEG_X2_2 = `\\Big(-${DF('x^2', '2')}\\Big)`;

type Mult = {id: string; A: string[]; B: string[]; nA: string; nB: string; res: string; col: number; row: number; colTex?: string; at: number; fly: number; gray?: boolean};
const MULTS: Mult[] = [
  {id: 'k0', A: ['e0'], B: ['c0'], nA: '1', nB: '1', res: '1', col: 0, row: 0, at: T.m00, fly: T.m00r + 0.25},
  {id: 'r20', A: ['e1'], B: ['c0'], nA: 'x^2', nB: '1', res: 'x^2', col: 1, row: 0, at: T.m20, fly: T.m02 - 0.45},
  {id: 'r02', A: ['e0'], B: ['ma', 'c2'], nA: '1', nB: NEG_X2_2, res: `-${DF('x^2', '2')}`, col: 1, row: 1, at: T.m02, fly: T.zus - 0.5},
  {id: 'k4', A: ['e0'], B: ['c4'], nA: '1', nB: DF('x^4', '24'), res: DF('x^4', '24'), col: 2, row: 0, at: T.m04, fly: T.m22 - 0.45},
  {id: 'r22', A: ['e1'], B: ['ma', 'c2'], nA: 'x^2', nB: NEG_X2_2, res: `-${DF('x^4', '2')}`, col: 2, row: 1, at: T.m22, fly: T.m40 - 0.45},
  {id: 'r40', A: ['e2'], B: ['c0'], nA: DF('x^4', '2'), nB: '1', res: DF('x^4', '2'), colTex: `+${DF('x^4', '2')}`, col: 2, row: 2, at: T.m40, fly: T.heben - 0.55},
];
const M6: Mult = {id: 'r6', A: ['e2'], B: ['ma', 'c2'], nA: DF('x^4', '2'), nB: NEG_X2_2, res: `-${DF('x^6', '4')}`, col: -1, row: 0, at: T.m6, fly: T.rest, gray: true};
const ARCS = [...MULTS, M6];

const colEntry = (id: string, tex: string, col: number, row: number, extra: Partial<Atom> = {}): Row => ({dy: DY_1 + DROW * row, scale: COL, align: [id, XC[col]], nodes: [a(id, tex, WH, extra)]});
const heads = (g: G = {}, o = 1): Row[] =>
  [
    ['h0', '\\text{without } x'],
    ['h2', 'x^2'],
    ['h4', 'x^4'],
  ].map(([id, tex], i) => ({dy: DY_H, scale: 0.72, align: [id, XC[i]] as [string, number], nodes: [a(id, tex, g[id] ? YE : C.txt2, {glow: g[id] ?? 0, o})]}));
const noteRow = (m: Mult, withRes: boolean): Row => ({
  dy: DY_N,
  scale: NS,
  nodes: [
    a(`${m.id}A`, m.nA, BL, {from: m.A[m.A.length - 1]}),
    a(`${m.id}d`, '\\cdot'),
    a(`${m.id}B`, m.nB, TQ, {from: m.B[m.B.length - 1]}),
    a(`${m.id}q`, '=', WH, {delay: 0.35}),
    ...(withRes ? [a(m.id, m.res, m.gray ? GR : WH, {delay: 0.45})] : []),
  ],
});

const STATES: MState[] = (() => {
  const s: MState[] = [];
  const push = (at: number, rows: Row[], extra: Partial<MState> = {}) => s.push({at, nodes: [], rows, ...extra});
  const R0 = (g: G = {}, dy = DY0, scale = 1): Row => ({dy, scale, nodes: style(fRow(), g)});
  const RE = (st: EStep, g: G = {}): Row => ({dy: DY_E, scale: st === 'mark' || st === 'sub' || st === 'simp2' ? 0.8 : 0.9, nodes: style(eRow(st), g)});
  const RC = (st: CStep, g: G = {}): Row => ({dy: DY_C, scale: 0.9, nodes: style(cRow(st), g)});

  // Szene 2: f(x) löst sich aus der Karte
  push(T.reihen - 0.15, [R0({}, DY_CARD_A + 150, 0.7)], {dur: 0.4});
  push(T.reihen + 0.35, [R0({fE: 0.6, fC: 0.6})], {dur: 1.0});
  push(T.eReihe - 0.1, [R0(), RE('known')], {dur: 0.9});
  push(T.cReihe - 0.05, [R0(), RE('known'), RC('known')], {dur: 0.9});
  push(T.drin - 0.05, [R0(), RE('known', {e2: 0.6, e3: 0.6}), RC('known', {c2: 0.6, c4: 0.6})], {dur: 0.5});
  push(T.drin + 1.5, [R0(), RE('known'), RC('known')], {dur: 0.5});
  // Szene 3: x² im Exponenten, x → x²
  push(T.expoX2 - 0.15, [R0({fE: 1}), RE('known'), RC('known')], {dur: 0.4});
  push(T.jedes - 0.1, [R0({fE: 0.5}), RE('mark'), RC('known')], {dur: 0.5});
  push(T.jedes + 0.75, [R0(), RE('sub'), RC('known')], {dur: 0.8});
  push(T.zumQ - 0.1, [R0(), RE('sub', {e2: 0.7}), RC('known')], {dur: 0.4});
  push(T.x4h - 0.1, [R0(), RE('simp2', {e2: 0.8}), RC('known')], {dur: 0.7});
  push(T.x4h + 0.9, [R0(), RE('simp3', {e3: 0.5}), RC('known')], {dur: 0.7});
  push(T.ab6 - 0.05, [R0(), RE('gray'), RC('known')], {dur: 0.5});
  push(T.grossO - 0.1, [R0(), RE('O', {eO: 0.4}), RC('known')], {dur: 0.8, into: {e3: 'eO', pd: 'eO', ed: 'eO'}});
  push(T.grossO + 1.0, [R0(), RE('O'), RC('known')], {dur: 0.5});
  // Kosinus
  push(T.kos - 0.05, [R0(), RE('O'), RC('known', {cL: 0.7})], {dur: 0.4});
  push(T.kq - 0.05, [R0(), RE('O'), RC('two', {c2: 0.7})], {dur: 0.6});
  push(T.k24 - 0.05, [R0(), RE('O'), RC('four', {c4: 0.7})], {dur: 0.6});
  push(T.k24 + 0.9, [R0(), RE('O'), RC('O')], {dur: 0.7, into: {mb: 'pf', cd: 'cO'}});

  // Szene 4: Produkt und Spalten
  const P = (g: G = {}, c: Partial<Record<string, string>> = {}): Row => ({dy: DY0, scale: PS, nodes: style(prodRow(), g, c)});
  push(T.mult - 0.05, [P()], {dur: 1.1});
  push(T.sort - 0.1, [P(), ...heads()], {dur: 0.5});
  // Einträge, die zum Zeitpunkt t schon in den Spalten liegen
  type Entry = {id: string; tex: string; col: number; row: number; extra?: Partial<Atom>};
  const done = (until: number): Entry[] => MULTS.filter((m) => m.fly <= until).map((m) => ({id: m.id, tex: m.colTex ?? m.res, col: m.col, row: m.row}));
  const entries = (list: Entry[]) => list.map((e) => colEntry(e.id, e.tex, e.col, e.row, e.extra));
  const headG = (t: number): G => (t >= T.x4drei - 0.1 ? {h4: 0.6} : t >= T.x2zwei - 0.1 ? {h2: 0.6} : t >= T.ohneX - 0.1 ? {h0: 0.6} : {});
  push(T.ohneX - 0.1, [P(), ...heads({h0: 0.6})], {dur: 0.4});
  const afterX2 = (list: Entry[]) => list.filter((e) => e.id !== 'r20' && e.id !== 'r02');
  const x2Done = (t: number) => t >= T.x2h;
  MULTS.forEach((m, i) => {
    let base = done(m.at);
    if (x2Done(m.at)) base = [...afterX2(base), {id: 'k2', tex: DF('x^2', '2'), col: 1, row: 0}];
    if (m.id === 'k4') push(T.x4drei - 0.1, [P(), ...heads({h4: 0.6}), ...entries(base)], {dur: 0.4});
    if (m.id === 'r20') push(T.x2zwei - 0.1, [P(), ...heads({h2: 0.6}), ...entries(base)], {dur: 0.4});
    const gp: G = {};
    [...m.A, ...m.B].forEach((id) => (gp[id] = 0.9));
    push(m.at - 0.05, [P(gp), ...heads(headG(m.at)), ...entries(base), noteRow(m, true)], {dur: 0.7});
    push(m.fly, [P(), ...heads(headG(m.fly)), ...entries([...base, {id: m.id, tex: m.colTex ?? m.res, col: m.col, row: m.row}])], {dur: 0.65});
    // x² zusammenfassen: beide Einträge nach oben, = x²/2, dann zurück in die Spalte
    if (i === 2) {
      const list = done(m.fly);
      push(T.zus - 0.05, [P(), ...heads({h2: 0.6}), ...entries(list.filter((e) => e.col !== 1)), {dy: DY_N, scale: NS, nodes: [a('r20', 'x^2', WH, {glow: 0.6}), a('r02', `-${DF('x^2', '2')}`, WH, {glow: 0.6, pad: 0.2}), a('z2q', '=', WH, {delay: 0.3}), a('k2', DF('x^2', '2'), YE, {delay: 0.4})]}], {dur: 0.7});
      push(T.x2h + 0.35, [P(), ...heads({h2: 0.3}), ...entries([...list.filter((e) => e.col !== 1), {id: 'k2', tex: DF('x^2', '2'), col: 1, row: 0, extra: {glow: 0.7}}])], {dur: 0.8});
    }
  });
  // x⁴: −x⁴/2 und +x⁴/2 heben sich auf
  const x4list = (): Entry[] => [{id: 'k0', tex: '1', col: 0, row: 0}, {id: 'k2', tex: DF('x^2', '2'), col: 1, row: 0}, {id: 'k4', tex: DF('x^4', '24'), col: 2, row: 0}];
  const mid = DY_1 + DROW * 1.5;
  push(T.heben - 0.05, [P(), ...heads({h4: 0.4}), ...entries([...x4list(), {id: 'r22', tex: `-${DF('x^4', '2')}`, col: 2, row: 1, extra: {glow: 0.9}}, {id: 'r40', tex: `+${DF('x^4', '2')}`, col: 2, row: 2, extra: {glow: 0.9}}])], {dur: 0.4});
  push(T.heben + 0.55, [P(), ...heads({h4: 0.4}), ...entries(x4list()), {dy: mid, scale: COL, align: ['r22', XC[2] - 62], nodes: [a('r22', `-${DF('x^4', '2')}`, YE, {glow: 1})]}, {dy: mid, scale: COL, align: ['r40', XC[2] + 62], nodes: [a('r40', `+${DF('x^4', '2')}`, YE, {glow: 1})]}], {dur: 0.6});
  push(T.heben + 1.25, [P(), ...heads({h4: 0.4}), ...entries(x4list()), {dy: mid, scale: 1, align: ['z0', XC[2]], nodes: [a('z0', '0', YE, {glow: 1})]}], {dur: 0.35, into: {r22: 'z0', r40: 'z0'}});
  push(T.heben + 1.9, [P(), ...heads(), ...entries(x4list())], {dur: 0.5});
  push(T.uebrig - 0.05, [P(), ...heads({h4: 0.4}), ...entries([...x4list().slice(0, 2), {id: 'k4', tex: DF('x^4', '24'), col: 2, row: 0, extra: {glow: 0.8}}])], {dur: 0.4});
  push(T.uebrig + 1.6, [P(), ...heads(), ...entries(x4list())], {dur: 0.5});
  // Beispiel 6. Grad
  push(T.m6 - 0.05, [P({e2: 0.9, ma: 0.9, c2: 0.9}), ...heads(), ...entries(x4list()), noteRow(M6, true)], {dur: 0.7});
  push(T.m6r - 0.1, [P(), ...heads(), ...entries(x4list()), {...noteRow(M6, false), nodes: [...noteRow(M6, false).nodes, a('r6', `-${DF('x^6', '4')}`, GR, {glow: 0.6})]}], {dur: 0.4});
  push(T.rest - 0.05, [P(), ...heads(), ...entries(x4list()), {dy: DY_REST, scale: 0.7, nodes: [a('rO', `\\text{Remainder } O(x^6)`, GR)]}], {dur: 0.8, into: {r6: 'rO'}});

  // T₄
  const T4 = (g: G = {}, dy = 40, scale = 1.1): Row => ({dy, scale, nodes: style([a('Tl', 'T_4(x)'), a('Tq', '='), a('k0', '1'), a('Tp1', '+'), a('k2', DF('x^2', '2')), a('Tp2', '+'), a('k4', DF('x^4', '24'))], g)});
  push(T.also + 0.05, [T4()], {dur: 1.0});
  push(T.T4 - 0.05, [T4({Tl: 0.6})], {dur: 0.4});
  push(T.t1 - 0.05, [T4({k0: 0.7, k2: 0.7})], {dur: 0.4});
  push(T.t4 - 0.05, [T4({k4: 0.7})], {dur: 0.4});
  push(T.t4 + 1.0, [T4()], {dur: 0.5});

  // Szene 5: Grenzwert
  const T4up = (): Row => T4({}, 310, 0.8); // T₄ wandert unter die Grenzwertzeile, oben bleibt der Weg aus der Karte frei
  push(T.teilb + 0.1, [T4up()], {dur: 0.9});
  const lim = (num: Node[], den: Node[] = [a('lD', 'x^4')]): Node[] => [a('lim', '\\lim_{x\\to 0}'), frac('LF', num, den)];
  const numOrig = (g: G = {}): Node[] => style([a('lE', `${bl('e^{x^2}')}${tq('\\cos x')}`), a('lm1', '-'), a('l1', '1'), a('lm2', '-'), a('lX', '\\tfrac{x^2}{2}')], g);
  push(T.zweiter + 0.05, [T4up(), {dy: DY_CARD_B + 75, scale: 0.6, nodes: lim(numOrig())}], {dur: 0.4});
  push(T.zweiter + 0.75, [T4up(), {dy: DY_LIM, scale: 1, nodes: lim(numOrig())}], {dur: 1.0});
  push(T.einsetzen - 0.05, [T4up(), {dy: DY_LIM, nodes: lim(numOrig({lE: 0.9}))}], {dur: 0.4});
  const numT = (withO: boolean, g: G = {}, o: G = {}): Node[] =>
    style(
      [
        a('n0', '1', WH, {from: 'k0', arc: 30}),
        a('np1', '+', WH, {delay: 0.1}),
        a('n2', '\\tfrac{x^2}{2}', WH, {from: 'k2', arc: 30, delay: 0.1}),
        a('np2', '+', WH, {delay: 0.2}),
        a('n4', '\\tfrac{x^4}{24}', WH, {from: 'k4', arc: 30, delay: 0.2}),
        ...(withO ? [a('np3', '+'), a('nO', 'O(x^6)', GR)] : []),
        a('lm1', '-'),
        a('l1', '1'),
        a('lm2', '-'),
        a('lX', '\\tfrac{x^2}{2}'),
      ],
      g,
      {},
      o,
    );
  push(T.einsetzen + 0.6, [T4up(), {dy: DY_LIM, scale: 0.92, nodes: lim(numT(false))}], {dur: 1.0});
  push(T.mitRest - 0.05, [T4up(), {dy: DY_LIM, scale: 0.84, nodes: lim(numT(true, {nO: 0.5}))}], {dur: 0.6});
  push(T.einsen - 0.05, [T4up(), {dy: DY_LIM, scale: 0.84, nodes: lim(numT(true, {n0: 0.9, lm1: 0.9, l1: 0.9}))}], {dur: 0.4});
  const off1 = {n0: 0.45, lm1: 0.45, l1: 0.45};
  push(T.halbe - 0.05, [T4up(), {dy: DY_LIM, scale: 0.84, nodes: lim(numT(true, {n2: 0.9, lm2: 0.9, lX: 0.9}, off1))}], {dur: 0.4});
  push(T.halbe + 1.1, [T4up(), {dy: DY_LIM, scale: 0.84, nodes: lim(numT(true, {}, {...off1, n2: 0.45, lm2: 0.45, lX: 0.45}))}], {dur: 0.4});
  push(T.kuerzen - 0.6, [T4up(), {dy: DY_LIM, nodes: lim([a('n4', '\\tfrac{x^4}{24}'), a('np3', '+'), a('nO', 'O(x^6)', GR)])}], {dur: 0.6});
  // kürzen: jeden Term durch x⁴ teilen
  const split = (cancel: boolean): Node[] => [
    a('lim', '\\lim_{x\\to 0}'),
    a('bo', '\\Bigg('),
    a('sA', cancel ? DF(`${ye(`\\cancel{\\textcolor{${WH}}{x^4}}`)}`, `24\\,${ye(`\\cancel{\\textcolor{${WH}}{x^4}}`)}`) : DF('x^4', '24\\,x^4')),
    a('sp', '+'),
    a('sB', DF(`\\textcolor{${GR}}{O(x^6)}`, 'x^4')),
    a('bc', '\\Bigg)'),
  ];
  push(T.kuerzen + 0.05, [T4up(), {dy: DY_LIM, nodes: split(false)}], {dur: 0.9, into: {n4: 'sA', lD: 'sA', np3: 'sp', nO: 'sB'}});
  push(T.kuerzen + 1.0, [T4up(), {dy: DY_LIM, nodes: split(true)}], {dur: 0.5});
  const fin = (g: G = {}, o: G = {}, withR = false): Node[] =>
    style(
      [
        a('lim', '\\lim_{x\\to 0}'),
        a('bo', '\\Big('),
        a('q24', DF('1', '24')),
        a('sp', '+'),
        a('oQ', 'O(x^2)', GR),
        a('bc', '\\Big)'),
        ...(withR ? [a('eqR', '='), a('R', DF('1', '24'), YE)] : []),
      ],
      g,
      {},
      o,
    );
  push(T.bleibt - 0.05, [T4up(), {dy: DY_LIM, nodes: fin()}], {dur: 0.8, into: {sA: 'q24', sB: 'oQ'}});
  push(T.q24 - 0.05, [T4up(), {dy: DY_LIM, nodes: fin({q24: 0.8})}], {dur: 0.4});
  push(T.oX2 - 0.05, [T4up(), {dy: DY_LIM, nodes: fin({oQ: 0.6})}], {dur: 0.4});
  push(T.null + 0.6, [T4up(), {dy: DY_LIM, nodes: fin({}, {oQ: 0.45})}], {dur: 0.7});
  push(T.grenz - 0.05, [T4up(), {dy: DY_LIM, nodes: fin({R: 0.5}, {oQ: 0.45}, true)}], {dur: 0.8});
  push(T.res + 1.0, [T4up(), {dy: DY_LIM, nodes: fin({}, {oQ: 0.45}, true)}], {dur: 0.6});
  s.forEach((st, i) => {
    if (i > 0 && st.at <= s[i - 1].at) throw new Error(`Zustand ${i} (t=${st.at.toFixed(2)}) liegt nicht nach Zustand ${i - 1} (t=${s[i - 1].at.toFixed(2)})`);
  });
  return s;
})();
const at = (id: string, t: number) => atomAt(STATES, t, id, 540, MY, FS);
const span = (t: number, ids: string[]) => {
  const ps = ids.map((id) => at(id, t)).filter(Boolean) as NonNullable<ReturnType<typeof at>>[];
  if (!ps.length) return null;
  const x0 = Math.min(...ps.map((p) => p.x - p.w / 2));
  const x1 = Math.max(...ps.map((p) => p.x + p.w / 2));
  return {x0, x1, y: ps[0].y, cx: (x0 + x1) / 2, k: ps[0].k};
};

/* ---------- Bögen beim Ausmultiplizieren ---------- */

const Arcs: React.FC<{t: number}> = ({t}) => {
  const items: React.ReactNode[] = [];
  ARCS.forEach((m, i) => {
    const o = show(t, m.at - 0.05, 0.3) * hide(t, m.fly + 0.1, 0.35);
    const k = easeOutExpo(clamp((t - (m.at - 0.05)) / 0.55));
    if (o <= 0.01 || k <= 0) return;
    const A0 = span(t, m.A);
    const B0 = span(t, m.B);
    if (!A0 || !B0) return;
    const y0 = A0.y + 48;
    const x0 = A0.cx;
    const x1 = B0.cx;
    const cy = y0 + 46 + Math.abs(x1 - x0) * 0.12;
    const d = `M ${x0} ${y0} Q ${(x0 + x1) / 2} ${cy} ${x1} ${y0}`;
    const cA = m.gray ? GR : BL;
    const cB = m.gray ? GR : TQ;
    items.push(
      <g key={i} opacity={o}>
        <defs>
          <linearGradient id={`ag${i}`} gradientUnits="userSpaceOnUse" x1={x0} y1={0} x2={x1} y2={0}>
            <stop offset="0" stopColor={cA} />
            <stop offset="1" stopColor={cB} />
          </linearGradient>
        </defs>
        <path d={d} fill="none" stroke={`url(#ag${i})`} strokeWidth={4.5} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} style={{filter: `drop-shadow(0 0 8px ${cA})`}} />
        <circle cx={x0} cy={y0} r={7} fill={cA} />
        {k > 0.95 ? <circle cx={x1} cy={y0} r={7} fill={cB} /> : null}
      </g>,
    );
  });
  return items.length ? (
    <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {items}
    </svg>
  ) : null;
};

/* ---------- Notizen, Linien, Streichungen ---------- */

const NoteTex: React.FC<{x: number; y: number; tex: string; from: number; to: number; size?: number; color?: string}> = ({x, y, tex, from, to, size = 32, color = C.txt2}) => {
  const t = useSec();
  const o = show(t, from, 0.4) * hide(t, to, 0.35);
  if (o <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) translateY(${(1 - o) * 8}px)`, opacity: o, whiteSpace: 'nowrap', textShadow: shadow}}>
      <Tex tex={tex} size={size} style={{color}} />
    </div>
  );
};
const Text: React.FC<{x?: number; y: number; from: number; to: number; color?: string; size?: number; children: React.ReactNode}> = ({x = 540, y, from, to, color = C.txt2, size = 30, children}) => {
  const t = useSec();
  const o = show(t, from, 0.4) * hide(t, to, 0.35);
  if (o <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) translateY(${(1 - o) * 8}px)`, opacity: o, whiteSpace: 'nowrap', fontFamily: F.display, fontWeight: 700, fontSize: size, color, textShadow: shadow}}>
      {children}
    </div>
  );
};

// fester x-Wert eines Atoms in einem bestimmten Zustand (für Notizen, die nicht wandern)
const xIn = (t: number, id: string) => at(id, t)?.x ?? 540;

const Strike: React.FC<{x: number; y: number; w: number; t: number; at: number; o: number}> = ({x, y, w, t, at: at0, o}) => {
  const k = easeOutExpo(clamp((t - at0) / 0.3));
  if (k <= 0 || o <= 0.01) return null;
  return <div style={{position: 'absolute', left: x - w / 2 - 6, top: y - 3, width: (w + 12) * k, height: 5, borderRadius: 3, background: YE, boxShadow: `0 0 12px ${YE}`, opacity: o, transform: 'rotate(-14deg)', transformOrigin: 'left center'}} />;
};

const Notes: React.FC = () => {
  const t = useSec();
  const yE = MY + DY_E;
  const yC = MY + DY_C;
  // Grad-4-Linie zwischen x⁴/2 und dem x⁶-Term
  const lineO = show(t, T.grad4 - 0.05, 0.4) * hide(t, T.grossO + 0.6, 0.4);
  const e2 = at('e2', T.grad4 + 0.5);
  const e3 = at('e3', T.grad4 + 0.5);
  const lx = e2 && e3 ? (e2.x + e2.w / 2 + e3.x - e3.w / 2) / 2 : 700;
  const lk = easeOutExpo(clamp((t - (T.grad4 - 0.05)) / 0.5));
  // Streichungen in der Grenzwertzeile
  const strikes: React.ReactNode[] = [];
  const st = (key: string, ids: string[], when: number, until: number) => {
    const s = span(t, ids);
    if (!s || t < when) return;
    strikes.push(<Strike key={key} x={s.cx} y={s.y} w={s.x1 - s.x0} t={t} at={when} o={hide(t, until, 0.3)} />);
  };
  st('s1a', ['n0'], T.einsen + 0.4, T.kuerzen - 0.6);
  st('s1b', ['lm1', 'l1'], T.einsen + 0.65, T.kuerzen - 0.6);
  st('s2a', ['n2'], T.halbe + 0.4, T.kuerzen - 0.6);
  st('s2b', ['lm2', 'lX'], T.halbe + 0.65, T.kuerzen - 0.6);
  const oQ = at('oQ', T.oX2 + 0.5);
  return (
    <>
      {/* Szene 2 */}
      <Text y={MY + 360} from={T.drin + 0.1} to={T.expo - 0.2} color={YE} size={34}>
        Derivatives are built in – just substitute
      </Text>
      {/* Szene 3: Rechnungen unter den Termen */}
      <NoteTex x={xIn(T.zumQ + 0.5, 'e2')} y={yE + 112} tex="(x^2)^2 = x^4" from={T.zumQ} to={T.x4h + 0.8} color={YE} />
      <NoteTex x={xIn(T.zumQ + 0.5, 'e2')} y={yE + 160} tex="2! = 2" from={T.fak} to={T.x4h + 0.8} color={YE} />
      <NoteTex x={xIn(T.x4h + 1.6, 'e3')} y={yE + 112} tex="(x^2)^3 = x^6" from={T.x4h + 0.9} to={T.grossO - 0.1} color={C.txt2} />
      <NoteTex x={xIn(T.x4h + 1.6, 'e3')} y={yE + 160} tex="3! = 6" from={T.x4h + 1.1} to={T.grossO - 0.1} color={C.txt2} />
      {lineO > 0.01 ? (
        <>
          <div style={{position: 'absolute', left: lx - 2, top: yE - 70, width: 4, height: 140 * lk, borderRadius: 2, background: `repeating-linear-gradient(180deg, ${YE} 0 12px, transparent 12px 22px)`, opacity: lineO, boxShadow: `0 0 10px rgba(255,194,71,.5)`}} />
          <div style={{position: 'absolute', left: lx - 14, top: yE - 92, transform: 'translate(-100%, -50%)', opacity: lineO, fontFamily: F.display, fontWeight: 700, fontSize: 28, color: YE, whiteSpace: 'nowrap', textShadow: shadow}}>up to degree 4</div>
        </>
      ) : null}
      <NoteTex x={540} y={yE + 112} tex={`O(x^6):\\ \\text{only terms with } x^6, x^8, \\dots`} from={T.winzig - 0.05} to={T.kos - 0.1} color={C.txt} size={32} />
      <NoteTex x={540} y={yE + 168} tex={`x = 0.1 \\;\\Rightarrow\\; x^6 = 0.000001`} from={T.winzig + 0.7} to={T.kos - 0.1} color={YE} size={32} />
      <NoteTex x={xIn(T.kq + 0.8, 'c2')} y={yC + 108} tex="2! = 2" from={T.kq} to={T.mult - 0.1} color={YE} />
      <NoteTex x={xIn(T.k24 + 0.8, 'c4')} y={yC + 108} tex="4! = 24" from={T.k24} to={T.mult - 0.1} color={YE} />
      {/* Szene 4 */}
      <Text y={MY + DY_N} from={T.mult + 0.9} to={T.sort + 0.6} color={C.txt2} size={30}>
        each term on the left · each term on the right
      </Text>
      <Arcs t={t} />
      <Text y={MY + DY_1 + DROW * 1.4} from={T.m6r} to={T.rest - 0.1} color={GR} size={30}>
        degree 6 &gt; 4 → not needed
      </Text>
      <Burst t={t} />
      {/* Szene 5 */}
      {strikes}
      {oQ ? (
        <>
          <NoteTex x={oQ.x} y={oQ.y + 64} tex={`\\tfrac{x^6}{x^4} = x^2`} from={T.bleibt + 0.5} to={T.null - 0.1} color={C.txt2} size={30} />
          <NoteTex x={oQ.x} y={oQ.y + 64} tex={`\\to 0`} from={T.null} to={T.cta - 0.25} color={YE} size={40} />
        </>
      ) : null}
    </>
  );
};

// Aufheben: gelber Ring und Funken
const Burst: React.FC<{t: number}> = ({t}) => {
  const t0 = T.heben + 1.25;
  const k = clamp((t - t0) / 0.9);
  if (k <= 0 || k >= 1) return null;
  const x = XC[2];
  const y = MY + DY_1 + DROW * 1.5;
  const e = easeOutExpo(k);
  const o = 1 - k;
  return (
    <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <circle cx={x} cy={y} r={20 + 110 * e} fill="none" stroke={YE} strokeWidth={5 * o + 1} opacity={o} style={{filter: `drop-shadow(0 0 12px ${YE})`}} />
      {Array.from({length: 10}, (_, i) => {
        const ang = (i / 10) * Math.PI * 2 + 0.3;
        const r0 = 30 + 60 * e;
        const r1 = r0 + 26 * o;
        return <line key={i} x1={x + Math.cos(ang) * r0} y1={y + Math.sin(ang) * r0} x2={x + Math.cos(ang) * r1} y2={y + Math.sin(ang) * r1} stroke={YE} strokeWidth={4} strokeLinecap="round" opacity={o} />;
      })}
    </svg>
  );
};

/* ---------- Ergebnisrahmen ---------- */

const Frame: React.FC<{x0: number; x1: number; y: number; h: number; o: number; glow: number}> = ({x0, x1, y, h, o, glow}) =>
  o <= 0.01 ? null : (
    <div
      style={{
        position: 'absolute',
        left: x0 - 28,
        top: y - h / 2,
        width: x1 - x0 + 56,
        height: h,
        boxSizing: 'border-box',
        borderRadius: 22,
        border: `2.5px solid rgba(255,194,71,${0.55 + 0.4 * glow})`,
        background: 'rgba(40,32,10,.35)',
        boxShadow: `0 0 ${18 + 50 * glow}px rgba(255,194,71,${0.15 + 0.3 * glow})`,
        opacity: o,
        transform: `scale(${0.96 + 0.04 * o})`,
      }}
    />
  );

const Stage: React.FC = () => {
  const t = useSec();
  const o = 1 - cardOut(t);
  const t4 = span(t, ['Tl', 'k4']);
  const t4o = show(t, T.t4 + 0.45, 0.45) * o;
  const r = span(t, ['R']);
  const ro = show(t, T.res - 0.05, 0.45) * o;
  return (
    <>
      {t4 ? <Frame x0={t4.x0} x1={t4.x1} y={t4.y} h={150 * (t4.k / 1.1)} o={t4o} glow={bump(t, T.t4 + 0.5, 1.1)} /> : null}
      {r ? <Frame x0={r.x0 - 4} x1={r.x1 + 4} y={r.y} h={150} o={ro} glow={bump(t, T.res, 1.2)} /> : null}
      <Morph t={t} states={STATES} cy={MY} size={FS} o={o} />
    </>
  );
};

/* ---------- App-Einblendung und CTA ---------- */

const PILL_Y = 1452;
// dauerhafte App-Pille; im CTA blendet sie aus, ihr Logo wächst zur Mitte (altes CTA-Design wie im PI-Video)
const AppPill: React.FC = () => {
  const t = useSec();
  const a0 = show(t, T.pill, 0.9) * hide(t, T.cta - 0.1, 0.35);
  if (a0 <= 0.005) return null;
  return (
    <div style={{position: 'absolute', left: 540, top: PILL_Y, transform: 'translate(-50%, -50%)', opacity: a0}}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          padding: '11px 26px 11px 12px',
          borderRadius: 999,
          background: 'rgba(16,18,46,.62)',
          border: '1.5px solid rgba(255,255,255,.16)',
          boxShadow: '0 10px 40px rgba(0,0,0,.35)',
          backdropFilter: 'blur(10px)',
          whiteSpace: 'nowrap',
        }}
      >
        <Img src={staticFile('unimathe-logo.webp')} style={{width: 52, height: 52, borderRadius: 12, display: 'block', opacity: t >= T.cta - 0.1 ? 0 : 1}} />
        <span style={{fontFamily: F.display, fontWeight: 800, fontSize: 34, letterSpacing: '-.02em', color: WH}}>UniMath</span>
        <span style={{fontFamily: F.body, fontWeight: 500, fontSize: 27, color: 'rgba(243,244,251,.62)'}}>· App Store &amp; Google Play</span>
      </div>
    </div>
  );
};

// Logo der Pille (links in der Pille) wächst im CTA zur Mitte
const PILL_LOGO_X = 540 - 290 + 12 + 26; // Pille mit „UniMath“ ≈ 580 px breit (gemessen), Innenabstand 12, Logo 52
const LogoCta: React.FC = () => {
  const t = useSec();
  if (t < T.cta - 0.1) return null;
  const k = prog(t, T.cta - 0.1, 0.8);
  const size = lerp(52, 240, k);
  const cx = lerp(PILL_LOGO_X, 540, k);
  const cy0 = lerp(PILL_Y, 680, k);
  return (
    <div style={{position: 'absolute', left: cx - size / 2, top: cy0 - size / 2, width: size, height: size}}>
      <Img src={staticFile('unimathe-logo.webp')} style={{width: size, height: size, borderRadius: size * 0.223, boxShadow: `0 ${10 + 20 * k}px ${30 + 60 * k}px rgba(30,139,219,${0.25 + 0.2 * k})`, display: 'block'}} />
    </div>
  );
};

const Centered: React.FC<{y: number; at: number; size: number; color?: string; weight?: number; children: React.ReactNode}> = ({y: Y, at: at0, size, color = WH, weight = 800, children}) => {
  const t = useSec();
  const p = easeOutExpo(clamp((t - at0) / 0.5));
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: Y, textAlign: 'center', fontFamily: F.display, fontWeight: weight, fontSize: size, letterSpacing: weight >= 800 ? '-.035em' : '-.01em', color, opacity: p, transform: `translateY(${(1 - p) * 24}px)`, textShadow: shadow}}>
      {children}
    </div>
  );
};

const OK = '#7BEA9C';
const FEATURES: [string, number][] = [
  ['Practice exams', T.cta + 1.5],
  ['Practice problems', T.cta + 1.9],
  ['Explainer videos', T.cta + 2.3],
];
const Cta: React.FC = () => {
  const t = useSec();
  if (t < T.cta) return null;
  return (
    <AbsoluteFill>
      <Centered y={400} at={T.cta + 0.25} size={46} weight={700} color={C.txt2}>
        For your next math exam
      </Centered>
      <Centered y={826} at={T.cta + 0.6} size={104}>
        UniMath
      </Centered>
      <div style={{position: 'absolute', left: 0, right: 0, top: 970, display: 'flex', justifyContent: 'center', gap: 10}}>
        {FEATURES.map(([label, a0]) => {
          const p = springOS(clamp((t - a0) / 0.55));
          if (p <= 0) return null;
          return (
            <div key={label} style={{padding: '9px 16px', borderRadius: 999, border: '2px solid rgba(123,234,156,.55)', background: 'rgba(12,30,30,.5)', fontFamily: F.display, fontWeight: 700, fontSize: 25, color: WH, opacity: clamp(p * 1.4), transform: `translateY(${(1 - p) * 16}px) scale(${0.9 + 0.1 * p})`, whiteSpace: 'nowrap'}}>
              <span style={{color: OK, marginRight: 8}}>✓</span>
              {label}
            </div>
          );
        })}
      </div>
      <Centered y={1090} at={T.stores - 0.15} size={44} weight={700} color={WH}>
        On the <span style={{color: C.blue}}>App Store</span> &amp; <span style={{color: OK}}>Google Play</span>
      </Centered>
    </AbsoluteFill>
  );
};

/* ---------- Untertitel, Blitz ---------- */

const CUES = SUBTITLES.map(([s0, s1, text], i) => {
  const next = SUBTITLES[i + 1] ? SUBTITLES[i + 1][0] - 0.1 : Infinity;
  return {from: s0 - 0.05, to: Math.min(s1 + 0.3, next), text};
});
const Subtitles: React.FC = () => {
  const t = useSec();
  const c = CUES.find(({from, to}) => t >= from && t < to);
  if (!c || t >= T.cta - 0.1) return null;
  const o = clamp((t - c.from) / 0.12) * clamp((c.to - t) / 0.12);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1392, transform: 'translateY(-100%)', display: 'flex', justifyContent: 'center', opacity: o}}>
      <div style={{maxWidth: 840, padding: '7px 18px', borderRadius: 12, background: 'rgba(7,8,26,.62)', fontFamily: F.body, fontWeight: 500, fontSize: 29, lineHeight: 1.3, color: 'rgba(243,244,251,.88)', textAlign: 'center', textWrap: 'balance'}}>{c.text}</div>
    </div>
  );
};

const Flash: React.FC = () => {
  const t = useSec();
  const fl = Math.max(bump(t, T.heben + 1.25, 0.4) * 0.6, bump(t, T.t4 + 0.5, 0.4) * 0.6, bump(t, T.res, 0.45) * 0.9);
  return fl > 0 ? <AbsoluteFill style={{background: C.txt, opacity: 0.07 * fl}} /> : null;
};

/* ---------- Ton ---------- */

const SFX: [number, string, number][] = [
  [0.05, 'click', 0.25],
  [0.9, 'tick', 0.2],
  [T.viermal, 'whoosh', 0.16],
  [T.ohne, 'accent_small', 0.2],
  [T.compact, 'whoosh', 0.24],
  [T.reihen + 0.35, 'whoosh', 0.18],
  [T.eReihe, 'tick', 0.18],
  [T.cReihe, 'tick', 0.18],
  [T.jedes + 0.75, 'whoosh', 0.18],
  [T.x4h - 0.1, 'collapse', 0.16],
  [T.grossO - 0.1, 'collapse', 0.18],
  [T.kq, 'tick', 0.16],
  [T.k24, 'tick', 0.16],
  [T.mult, 'whoosh', 0.22],
  ...ARCS.map((m) => [m.at, 'tick', 0.18] as [number, string, number]),
  ...MULTS.map((m) => [m.fly, 'whoosh', 0.1] as [number, string, number]),
  [T.x2h + 0.35, 'collapse', 0.18],
  [T.heben + 0.55, 'whoosh', 0.16],
  [T.heben + 1.25, 'collapse', 0.26],
  [T.heben + 1.25, 'accent', 0.24],
  [T.rest, 'collapse', 0.12],
  [T.t4 + 0.5, 'lock_hi', 0.36],
  [T.zweiter, 'rise', 0.18],
  [T.einsetzen + 0.6, 'whoosh', 0.2],
  [T.einsen + 0.4, 'tick', 0.18],
  [T.halbe + 0.4, 'tick', 0.18],
  [T.kuerzen + 0.05, 'whoosh', 0.18],
  [T.bleibt, 'collapse', 0.18],
  [T.res, 'lock_hi', 0.4],
  [T.res, 'accent', 0.26],
  [T.cta - 0.1, 'swell', 0.3],
];

/* ---------- Komposition ---------- */

export type TPProps = {music: boolean; voice: boolean; check?: boolean};

// Prüfung: alle Zustände auf Breite und Ränder (60 < x < 940) testen
const checkAll = () => {
  const errs: string[] = [];
  STATES.forEach((st, i) => {
    try {
      const L = layoutState(st, 540, MY, FS, true);
      const right = Math.max(...Object.values(L.atoms).map((q) => q.x + q.w / 2));
      const left = Math.min(...Object.values(L.atoms).map((q) => q.x - q.w / 2));
      if (right > 940 || left < 60) errs.push(`Bühne ${i} (t=${st.at.toFixed(2)}): Rand ${Math.round(left)}–${Math.round(right)}`);
    } catch (e) {
      errs.push(`Bühne ${i} (t=${st.at.toFixed(2)}): ${(e as Error).message}`);
    }
  });
  if (errs.length) throw new Error('BREITE\n' + errs.join('\n'));
};

export const VideoTP: React.FC<TPProps> = ({music, voice, check}) => {
  useTexFonts();
  const ready = useTexReady();
  if (ready && check) checkAll();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Backdrop gx={540} gy={900} strength={0.85} />
      {ready ? (
        <>
          <TaskCard />
          <Derivs />
          <Stage />
          <Notes />
        </>
      ) : null}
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
