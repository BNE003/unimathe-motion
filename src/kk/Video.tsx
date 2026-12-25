// Erklärvideo „Welches Konvergenzkriterium muss ich verwenden?“ (DE/EN mit demselben Szenencode).
// Jede Szene folgt demselben Muster: Reihe → Merkmal (gelb) → Kriterium (blau) → kurze Rechnung (türkis) → Ergebnis (grün/rot).
// Dazwischen klappt der Lernzettel auf, bekommt eine neue Karte und wird wieder zur schmalen Leiste oben.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import 'katex/dist/katex.min.css';
import {C} from '../theme';
import {useTexFonts} from '../fonts';
import {bump, clamp, lerp} from '../math';
import {Backdrop, Grain, useSec} from '../ui';
import {A, E, MUSIC, T, VOICE, VOICE_PIECES} from './timeline';
import {frac, hide, layoutState, mix, MState, Morph, Node, rgba, Row, show, useTexReady} from './kit';
import {ease} from './common';
import {AppPill, Cta, GridBg, LogoCta, Subtitles} from './shell';
import {a, abs, BL, checkMorphs, CX, GN, Num, RD, Sfx, Sound, StrikeAt, Svg, TQ, WH, YE} from './fx';
import {aFrac, aPoly, bPoly, HARM} from './math';
import {BarQ, Bars, CELLS_AT, fit, Guide, inOut, LEARN, Merk, OR, Stamp, Txt} from './parts';
import {TX} from './text';

const VI = '#C9A2FF'; // negative Summanden (Szene 6)
const DIM = 0.34;
const BY = 700;
const BS = 70;
const R = (nodes: Node[], y: number, s: number, cx = CX, align?: [string, number]): Row => abs(nodes, y, s, BY, BS, cx, align);
const st = (at: number, rows: Row[], dur = 0.6): MState => ({at, dur, nodes: [], rows});
const SUM = '\\displaystyle\\sum_{n=1}^{\\infty}';
const S = (c = WH) => a('S', SUM, c, {pad: 0.06});
const LIM = '\\lim\\limits_{n\\to\\infty}';
const M: React.FC<{s: MState[]; o?: number}> = ({s, o = 1}) => {
  const t = useSec();
  return <Morph t={t} states={s} cx={CX} cy={BY} size={BS} o={o} />;
};
const fr = (id: string, n: string, d: string, c = WH, x: {glow?: number; from?: string; delay?: number} = {}): Node =>
  frac(id, [a(`${id}n`, n, c, {glow: x.glow ?? 0, delay: x.delay, ...(x.from ? {from: `${x.from}n`} : {})})], [a(`${id}d`, d, c, {glow: x.glow ?? 0, delay: x.delay, ...(x.from ? {from: `${x.from}d`} : {})})], {color: c});

/* ---------- 1 Hook ---------- */

const HK: string[] = [`${SUM}\\frac{3^{n}}{n!}`, `${SUM}\\left(\\frac{2n+1}{3n+2}\\right)^{\\!n}`, `${SUM}\\frac{(-1)^{n+1}}{n}`, `${SUM}\\frac{2n+1}{n^3+1}`].map((x) => `\\displaystyle ${x}`);
const HY = (k: number) => 588 + k * 186;
const WY = (k: number) => 592 + k * 138;
const SC: [number, number, number][] = [[690, 640, -4], [720, 812, 5], [640, 985, -6], [745, 1085, 4], [700, 1215, -3]];
const PAIRS: [number, number][] = [[0, 3], [3, 0], [1, 2], [2, 4], [0, 1], [3, 2], [1, 0], [2, 3]];
const Hook: React.FC = () => {
  const t = useSec();
  const out = hide(t, T.s2 - 0.05, 0.4);
  if (out <= 0.01) return null;
  const at = [T.w1 + 0.05, T.w2, T.w3, T.w3 + 0.75, T.w3 + 1.0];
  const s0 = fit(TX.title[1], 90, 830, 800, -0.01);
  const g0 = T.which - 0.3;
  const goto = (k: number) => ease(t, T.q - 0.1 + k * 0.05, 0.8);
  const lift = 1 - out;
  return (
    <div style={{opacity: out, transform: `translateY(${-60 * lift}px) scale(${1 - 0.08 * lift})`, transformOrigin: '520px 330px'}}>
      <Txt y={344} size={s0} weight={800}>{TX.title[0]}</Txt>
      <Txt y={344 + s0 * 1.08} size={s0} weight={800} color={BL} glow={0.35 + 0.5 * bump(t, T.which, 1.4)}>{TX.title[1]}</Txt>
      <Svg>
        {PAIRS.map(([i, j], k) => {
          const p = T.q + 0.75 + k * 0.42;
          const o = ease(t, p, 0.2) * (1 - ease(t, p + 0.62, 0.35));
          return o <= 0.01 ? null : <path key={k} d={`M438 ${HY(i)} C 470 ${HY(i)}, 470 ${WY(j)}, 498 ${WY(j)}`} fill="none" stroke={BL} strokeOpacity={0.85 * o} strokeWidth={5} strokeLinecap="round" />;
        })}
      </Svg>
      {HK.map((x, k) => (
        <Num key={k} x={262} y={HY(k)} tex={x} size={48} o={k === 0 ? 1 : show(t, k * 0.42, 0.45)} glow={0.5 * bump(t, g0 + k * 0.16, 0.7)} />
      ))}
      {TX.words.map((w, k) => {
        const e = goto(k);
        const [sx, sy, sr] = SC[k];
        const o = show(t, at[k], 0.4);
        const s = fit(w, 40, 380, 700);
        const x = lerp(sx + 10 * Math.sin(t * 1.1 + k), 718, e);
        const y = lerp(sy + 10 * Math.cos(t * 1.3 + 2 * k), WY(k), e);
        return o <= 0.01 ? null : (
          <React.Fragment key={k}>
            <div style={{position: 'absolute', left: 718 - 212, top: WY(k) - 46, width: 424, height: 92, boxSizing: 'border-box', borderRadius: 22, border: `2px solid ${rgba(BL, 0.55)}`, background: 'rgba(20,24,60,.72)', opacity: clamp(e * 2 - 1)}} />
            <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${sr * (1 - e)}deg)`}}>
              <Txt x={0} y={0} size={s} weight={700} color={mix(C.vec, BL, 0.4 + 0.6 * bump(t, at[k], 1.2))} o={o} glow={0.6 * bump(t, at[k], 1)}>{w}</Txt>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

/* ---------- 2 Nullfolge ---------- */

const f1 = (c = WH, glow = 0) => fr('f', '2n+1', '3n+2', c, {glow});
const g1 = (c = WH): Node => fr('g', '2n+1', '3n+2', c, {from: 'f'});
const D0 = Math.max(E('zero') + 0.1, T.terms + 1.87);
const divd = (z: boolean): Node[] => [a('l', LIM), frac('g', [a('u2', '2', WH, {delay: z ? 0 : 0.28}), a('up', '+', WH, {delay: z ? 0 : 0.28}), a('u1', z ? '0' : '\\tfrac{1}{n}', TQ, {glow: z ? 0.5 : 0, delay: z ? 0 : 0.28})], [a('v2', '3', WH, {delay: z ? 0 : 0.28}), a('vp', '+', WH, {delay: z ? 0 : 0.28}), a('v1', z ? '0' : '\\tfrac{2}{n}', TQ, {glow: z ? 0.5 : 0, delay: z ? 0 : 0.28})])];
const Z: MState[] = [
  st(T.s2 + 0.2, [R([S(), f1()], 640, 108)]),
  st(T.terms - 0.15, [R([S(), f1(YE, 0.6)], 640, 108)], 0.4),
  st(T.terms + 0.5, [R([S(), f1(YE)], 490, 58), R([a('l', 'a_n', YE), a('e', '='), g1(YE)], 720, 78)], 0.7),
  st(Math.max(T.to0 + 0.05, T.terms + 1.25), [R([S(), f1()], 490, 58), R([a('l', LIM), g1()], 720, 78)], 0.6),
  st(D0, [R([S(), f1()], 490, 58), R(divd(false), 720, 78)], 0.55),
  st(D0 + 0.85, [R([S(), f1()], 490, 58), R(divd(true), 720, 78)], 0.5),
  st(D0 + 1.55, [R([S(), f1()], 490, 58), R([a('l', LIM), fr('h', '2n+1', '3n+2', WH, {delay: 0.28}), a('e', '=', WH, {delay: 0.28}), fr('r', '2', '3', TQ, {delay: 0.28})], 720, 78)], 0.55),
  st(Math.max(T.not0 + 0.05, D0 + 2.12), [R([S(), f1()], 490, 58), R([a('l', LIM), fr('h', '2n+1', '3n+2'), a('e', '='), fr('r', '2', '3', RD, {glow: 0.5}), a('ne', '\\neq', RD, {delay: 0.28}), a('o', '0', RD, {delay: 0.34})], 720, 78)], 0.5),
];
const Null: React.FC = () => {
  const t = useSec();
  const o = hide(t, T.harm - 0.1, 0.35);
  if (t < T.s2 || o <= 0.01) return null;
  const k = 200;
  const y0 = 1112;
  const b = show(t, T.terms + 1.0, 0.5);
  const v: BarQ[] = Array.from({length: 14}, (_, i) => ({v: aFrac(i + 1), c: YE}));
  const lim = ease(t, D0 + 1.8, 0.6);
  return (
    <div style={{opacity: o}}>
      <M s={Z} />
      <Txt y={888} size={36} weight={600} color={TQ} o={inOut(t, D0 + 0.05, D0 + 1.7)}>{TX.divn}</Txt>
      <Bars v={v} x0={130} x1={790} y0={y0} k={k} at={T.terms + 1.05} o={b} />
      <Svg o={lim}>
        <line x1={114} x2={114 + 700 * lim} y1={y0 - (k * 2) / 3} y2={y0 - (k * 2) / 3} stroke={RD} strokeWidth={4} strokeDasharray="14 10" />
      </Svg>
      <Num x={862} y={y0 - (k * 2) / 3} tex="\tfrac{2}{3}" size={66} color={RD} o={lim} />
      <Num x={862} y={y0} tex="0" size={44} color={C.vec} o={b} />
      <Num x={862} y={y0 - 182} tex="a_n" size={46} color={YE} o={b * (1 - lim)} />
      <Stamp y={1212} at={T.diverges - 0.05} out={T.harm} color={RD} text={TX.div} />
    </div>
  );
};
const HAR: MState[] = [
  st(T.harm + 0.1, [R([S(), fr('f', '1', 'n')], 546, 92)]),
  st(T.go0 - 0.55, [R([S(), fr('f', '1', 'n')], 500, 62), R([fr('g', '1', 'n', YE, {from: 'f'}), a('to', '\\to', YE), a('o', '0', YE)], 706, 78)], 0.6),
];
const Harm: React.FC = () => {
  const t = useSec();
  const o = hide(t, T.g1 - 0.05, 0.35);
  if (t < T.harm || o <= 0.01) return null;
  const v: BarQ[] = Array.from({length: 14}, (_, i) => ({v: 1 / (i + 1), c: YE}));
  return (
    <div style={{opacity: o}}>
      <M s={HAR} />
      <Bars v={v} x0={150} x1={890} y0={980} k={160} at={T.harm + 0.35} o={show(t, T.harm + 0.3, 0.4)} />
      <Txt y={1034} size={34} weight={600} color={C.vec} o={show(t, T.notConv - 0.75, 0.4)}>{TX.grows}</Txt>
      {HARM.map(([N, s], k) => (
        <Num key={k} x={[208, 505, 815][k]} y={1104} tex={`S_{${N}}\\approx ${`${s.toFixed(2)}`.replace('.', TX.dec)}`} size={39} o={show(t, T.notConv - 0.6 + k * 0.3, 0.4)} color={k === 2 ? RD : WH} />
      ))}
      <Stamp y={1214} at={T.notConv + 0.45} out={T.g1} color={RD} text={TX.div} />
    </div>
  );
};

/* ---------- 3 Fakultäten: Quotientenkriterium ---------- */

const pw = (c = WH, glow = 0) => a('p', '3^{n}', c, {glow, pad: 0});
const L0 = (id = 'L'): Node[] => [a(id, 'L', BL), a(`${id}e`, '='), a(`${id}l`, LIM)];
const QF = R([...L0('G'), a('Gq', '\\left|\\dfrac{a_{n+1}}{a_n}\\right|', BL, {pad: 0.08})], 728, 59);
const serQ = (y: number, s: number, cn = WH, cd = WH, gn = 0, gd = 0): Row => R([S(), frac('f', [pw(cn, gn)], [a('d', 'n!', cd, {glow: gd})])], y, s);
const N3 = '\\textcolor{' + TQ + '}{n+1}';
const FX: MState[] = [
  st(T.s3, [serQ(566, 112)], 0.2),
  st(T.facts - 0.1, [serQ(566, 112, WH, YE, 0, 0.9)], 0.4),
  st(T.pows - 0.1, [serQ(566, 112, YE, YE, 0.7, 0)], 0.4),
  st(A('why') - 0.35, [serQ(548, 57, WH, YE), QF], 0.7),
];
const C0 = T.divide + 0.1; // einsetzen
const C1 = E('why') + 0.2; // zerlegen
const C2 = C1 + 1.25; // gleiche Faktoren leuchten, Striche
const C3 = Math.max(C2 + 0.85, T.three - 0.35); // Rest
const QX = 66;
// Summanden, dann wandern sie in den Quotienten (zweiter Bruch dreht sich zum Kehrwert)
const RA = R([a('A', 'a_{n+1}'), a('Ae', '='), frac('u', [a('u1', `3^{${N3}}`)], [a('u2', `(${N3})!`)])], 912, 62, 348);
const RB = R([a('B', 'a_{n}'), a('Be', '='), frac('w', [a('w1', '3^{n}')], [a('w2', 'n!')])], 912, 62, 777);
const LD: Node[] = [a('L', 'L', BL, {delay: 0.34}), a('Le', '=', WH, {delay: 0.34}), a('Ll', LIM, WH, {delay: 0.46})];
const CALC: MState[] = [
  st(T.next - 0.1, [RA], 0.45),
  st(T.cur - 0.1, [RA, RB], 0.45),
  st(C0, [R([...LD, frac('u', [a('u1', `3^{${N3}}`)], [a('u2', `(${N3})!`)]), a('m', '\\cdot', WH, {pad: 0.2, delay: 0.5}), frac('w', [a('w2', 'n!', WH, {arcX: 44})], [a('w1', '3^{n}', WH, {arcX: -44})])], 912, QX)], 0.7),
  st(C1, [R([...L0(), frac('u', [a('u0', '3', TQ, {from: 'u1'}), a('ud', '\\cdot'), a('u1', '3^{n}')], [a('v0', '(n+1)', TQ, {from: 'u2'}), a('vd', '\\cdot'), a('u2', 'n!')]), a('m', '\\cdot', WH, {pad: 0.2}), frac('w', [a('w2', 'n!')], [a('w1', '3^{n}')])], 912, QX)], 0.65),
  st(C2, [R([...L0(), frac('u', [a('u0', '3', TQ), a('ud', '\\cdot'), a('u1', '3^{n}', WH, {o: 0.5})], [a('v0', '(n+1)', TQ), a('vd', '\\cdot'), a('u2', 'n!', WH, {o: 0.5})]), a('m', '\\cdot', WH, {pad: 0.2}), frac('w', [a('w2', 'n!', WH, {o: 0.5})], [a('w1', '3^{n}', WH, {o: 0.5})])], 912, QX)], 0.4),
  st(C3, [R([...L0(), frac('u', [a('u0', '3', TQ)], [a('v0', 'n+1', TQ)])], 912, 80)], 0.6),
  st(Math.max(C3 + 0.62, T.isZero - 0.2), [R([...L0(), frac('u', [a('u0', '3', TQ)], [a('v0', 'n+1', TQ)]), a('z', '='), a('zz', '0', GN, {glow: 0.7})], 912, 80)], 0.5),
];
const Ratio: React.FC = () => {
  const t = useSec();
  const o = hide(t, T.g2 - 0.05, 0.35);
  if (t < T.s3 - 0.05 || o <= 0.01) return null;
  const P = layoutState(CALC[3], CX, BY, BS).atoms;
  const so = hide(t, C3 - 0.05, 0.25);
  return (
    <div style={{opacity: o}}>
      <M s={FX} />
      <M s={CALC} />
      <Merk k={1} at1={T.facts + 0.25} at2={T.quot - 0.05} dock={A('why') - 0.4} out={T.g2} y={880} />
      <Num x={246} y={1080} tex={`3^{n+1} = \\textcolor{${TQ}}{3}\\cdot 3^{n}`} size={44} o={inOut(t, C1 + 0.1, C3 - 0.1)} />
      <Num x={680} y={1080} tex={`(n+1)! = \\textcolor{${TQ}}{(n+1)}\\cdot n!`} size={44} o={inOut(t, C1 + 0.25, C3 - 0.1)} />
      {(['u1', 'w1'] as const).map((id) => <StrikeAt key={id} x={P[id].x} y={P[id].y} w={96} at={C2 + 0.1} o={so} color={TQ} />)}
      {(['u2', 'w2'] as const).map((id) => <StrikeAt key={id} x={P[id].x} y={P[id].y} w={90} at={C2 + 0.4} o={so} color={TQ} />)}
      <Num x={CX} y={1084} tex="0 < 1" size={76} color={GN} o={show(t, T.less1 - 0.05, 0.4)} glow={bump(t, T.less1, 0.9)} />
      <Stamp y={1208} at={T.abs1} out={T.g2} color={GN} text={TX.absc} mark="✓" />
    </div>
  );
};

/* ---------- 4 Hoch n: Wurzelkriterium ---------- */

const par = (id: string, s: string, c: string, glow = 0) => a(id, s, c, {pad: 0, glow});
const pf = (c = WH, ce = WH, glow = 0, ge = 0): Node[] => [par('lp', '\\biggl(', c, glow), fr('f', '2n+1', '3n+2', c, {glow}), par('rp', '\\biggr)', c, glow), a('x', '{\\rule[-0.95em]{0pt}{2.4em}}^{n}', ce, {pad: 0, glow: ge})];
const GEN = R([a('G', 'L', BL), a('Ge', '='), a('Gl', LIM), a('Gq', '\\sqrt[n]{|a_n|}', BL, {pad: 0.08})], 722, 64);
const serW = (y: number, s: number, c = WH, ce = WH, g = 0, ge = 0) => R([S(), ...pf(c, ce, g, ge)], y, s);
const RY = 906;
const RS = 66;
const W0 = T.nth + 0.35; // Wurzel um den Ausdruck
const W1 = Math.max(T.remove + 0.35, W0 + 1.2); // Wurzel und Exponent verschwinden
const rootRow = (o: number): Row => R([a('L', 'L', BL), a('Le', '='), a('Ll', LIM), a('sp', '\\hspace{1.15em}', WH, {pad: 0}), par('lp2', '\\biggl(', WH), fr('g', '2n+1', '3n+2'), par('rp2', '\\biggr)', WH), a('x2', '{\\rule[-0.95em]{0pt}{2.4em}}^{n}', YE, {pad: 0, glow: 0.6 * o})], RY, RS);
const RT: MState[] = [
  st(T.s4, [serW(566, 104)], 0.2),
  st(Math.max(T.whole - 0.1, T.s4 + 0.22), [serW(566, 104, YE, WH, 0.6)], 0.4),
  st(T.pown + 0.05, [serW(566, 104, YE, YE, 0, 1)], 0.4),
  st(A('rootwhy') - 0.3, [serW(544, 54, WH, YE), GEN], 0.65),
];
const RC: MState[] = [
  st(W0, [rootRow(1)], 0.4),
  st(W1, [R([a('L', 'L', BL), a('Le', '='), a('Ll', LIM), fr('g', '2n+1', '3n+2')], RY, 76)], 0.7),
  st(Math.max(W1 + 0.75, T.first - 0.35), [R([a('L', 'L', BL), a('Le', '='), a('Ll', LIM), fr('g', '2n+1', '3n+2'), a('r', '='), fr('h', '2', '3', GN, {glow: 0.6})], RY, 76)], 0.55),
];
const Root: React.FC = () => {
  const t = useSec();
  const o = hide(t, T.cmp - 0.1, 0.35);
  if (t < T.s4 - 0.05 || o <= 0.01) return null;
  const L = layoutState(RC[0], CX, BY, BS).atoms;
  const x0 = L.sp.x - L.sp.w / 2 + 22;
  const xr = L.x2.x + L.x2.w / 2 + 12;
  const top = RY - 1.42 * RS;
  const d = ease(t, W0 + 0.15, 0.6);
  const un = ease(t, W1, 0.45);
  const path = `M${x0 - 8} ${RY + 12} l14 -9 l18 ${RS * 1.12} L${x0 + 50} ${top} H${xr}`;
  const both = bump(t, W1 - 0.75, 0.9);
  return (
    <div style={{opacity: o}}>
      <M s={RT} />
      <Merk k={2} at1={T.whole + 0.15} at2={T.rootT - 0.05} dock={A('rootwhy') - 0.35} out={T.cmp - 0.1} y={870} />
      {t >= W0 ? <M s={RC} /> : null}
      <Svg o={1 - un}>
        <path d={path} pathLength={1} fill="none" stroke={BL} strokeWidth={5.5} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${d * 1.001} 2`} opacity={d > 0.01 ? 1 : 0} />
      </Svg>
      <Num x={lerp(x0 + 4, (x0 + 4 + L.x2.x) / 2, un)} y={RY - 26 - 90 * un} tex="n" size={48} color={YE} o={show(t, W0 + 0.35, 0.4) * (1 - un)} glow={both} />
      <Txt y={1040} size={36} weight={600} color={C.vec} o={inOut(t, T.first - 0.1, T.less2 - 0.35)}>{TX.first}</Txt>
      <Num x={CX} y={1084} tex="\tfrac{2}{3} < 1" size={80} color={GN} o={show(t, T.less2 - 0.1, 0.4)} glow={bump(t, T.less2, 0.9)} />
      <Stamp y={1210} at={T.abs2} out={T.cmp - 0.1} color={GN} text={TX.absc} mark="✓" />
    </div>
  );
};
// Gegenüberstellung: nur der Exponent leuchtet
const Compare: React.FC = () => {
  const t = useSec();
  const o = inOut(t, T.cmp + 0.05, T.g3 - 0.05);
  if (o <= 0.01) return null;
  const s = (at: number) => show(t, at, 0.45);
  const g = 0.45 + 0.55 * Math.max(bump(t, T.cmp + 0.75, 0.9), bump(t, T.cmp + 1.7, 0.8));
  const row1 = [R([S(), fr('f', '2n+1', '3n+2')], 502, 72)];
  const row2 = [R([S(), ...pf(WH, YE, 0, g)], 852, 72)];
  return (
    <div style={{opacity: o}}>
      <div style={{opacity: s(T.cmp + 0.05)}}><M s={[st(T.cmp - 1, row1)]} /></div>
      <Stamp y={672} at={T.cmp + 0.25} out={T.g3} color={RD} text={TX.div} size={44} />
      <div style={{opacity: s(T.cmp + 0.5)}}><M s={[st(T.cmp - 1, row2)]} /></div>
      <Stamp y={1028} at={T.cmp + 0.95} out={T.g3} color={GN} text={TX.absc} mark="✓" size={44} />
      <Txt y={1172} size={fit(TX.onlyN, 40, 820, 700)} color={YE} o={s(T.cmp + 1.2)}>{TX.onlyN}</Txt>
    </div>
  );
};

/* ---------- 5 Die wichtige Eins ---------- */

const LX = (v: number) => 170 + 350 * v;
const LYY = 836;
const Line1: React.FC = () => {
  const t = useSec();
  const o = inOut(t, T.s5 + 0.05, T.s6 - 0.05, 0.5);
  if (o <= 0.01) return null;
  const p = lerp(lerp(lerp(0, 2 / 3, ease(t, T.below - 0.05, 0.75)), 1.6, ease(t, T.above - 0.2, 0.75)), 1, ease(t, T.one - 0.55, 0.65));
  const gL = show(t, T.below + 0.1, 0.5);
  const gR = show(t, T.above, 0.5);
  const on = show(t, T.one, 0.4);
  const c = t > T.one ? mix(RD, OR, on) : t > T.above - 0.2 ? mix(GN, RD, ease(t, T.above + 0.05, 0.4)) : GN;
  const g1 = bump(t, T.one, 1.4);
  const ex = (k: number) => show(t, T.incon + 0.35 + k * 0.35, 0.45);
  const val = t < T.below ? '0' : t < T.above - 0.1 ? '\\tfrac{2}{3}' : '';
  const l = show(t, T.s5 + 0.15, 0.9);
  return (
    <div style={{opacity: o}}>
      <Txt y={440} size={fit(TX.both, 46, 830, 800)} weight={800} color={BL}>{TX.both}</Txt>
      <Svg>
        <defs>
          <linearGradient id="zl" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor={GN} stopOpacity="0.1" /><stop offset="1" stopColor={GN} stopOpacity="0.42" /></linearGradient>
          <linearGradient id="zr" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor={RD} stopOpacity="0.42" /><stop offset="1" stopColor={RD} stopOpacity="0.1" /></linearGradient>
        </defs>
        <rect x={LX(0)} y={LYY - 34} width={(LX(1) - LX(0) - 8) * gL} height={68} fill="url(#zl)" />
        <rect x={LX(1) + 8} y={LYY - 34} width={(LX(2) - LX(1)) * gR} height={68} fill="url(#zr)" />
        <line x1={LX(0) - 30} x2={LX(0) - 30 + 770 * l} y1={LYY} y2={LYY} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
        <path d={`M${LX(2) + 24} ${LYY - 15} l18 15 l-18 15`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={clamp(l * 6 - 5)} />
        {[0, 1].map((v) => <line key={v} x1={LX(v)} x2={LX(v)} y1={LYY - (v ? 58 : 20)} y2={LYY + (v ? 58 : 20)} stroke={v ? mix('#ffffff', OR, on) : '#fff'} strokeWidth={v ? 7 : 5} strokeLinecap="round" style={v ? {filter: `drop-shadow(0 0 ${6 + 22 * g1}px ${rgba(OR, on)})`} : undefined} />)}
        <circle cx={LX(p)} cy={LYY} r={19 + 9 * g1} fill={c} style={{filter: `drop-shadow(0 0 ${14 + 26 * g1}px ${c})`}} opacity={show(t, T.s5 + 0.6, 0.4)} />
      </Svg>
      <Num x={LX(0)} y={LYY + 64} tex="0" size={48} />
      <Num x={LX(1)} y={LYY + 98} tex="1" size={70} color={mix('#ffffff', OR, on)} glow={g1} />
      <Num x={LX(p)} y={LYY - 82} tex={val || '0'} size={58} color={GN} o={(val ? 1 : 0) * show(t, T.s5 + 0.6, 0.4)} />
      <Num x={326} y={544} tex="L < 1" size={68} color={GN} o={gL} glow={bump(t, T.below + 0.1, 0.9)} />
      {TX.ltT.map((s, k) => <Txt key={k} x={326} y={606 + k * 44} size={40} color={GN} o={gL}>{s}</Txt>)}
      <Num x={716} y={544} tex="L > 1" size={68} color={RD} o={gR} glow={bump(t, T.above, 0.9)} />
      {TX.gtT.map((s, k) => <Txt key={k} x={716} y={606 + k * 44} size={40} color={RD} o={gR}>{s}</Txt>)}
      <Num x={356} y={1016} tex="L = 1" size={68} color={OR} o={on} />
      <Txt x={650} y={1016} size={fit(TX.eqT, 46, 330, 800)} weight={800} color={OR} o={show(t, T.incon - 0.1, 0.4)}>{TX.eqT}</Txt>
      {([['\\sum\\frac{1}{n}', TX.divS, RD], ['\\sum\\frac{1}{n^2}', TX.convS, GN]] as const).map(([x, w, cc], k) => (
        <div key={k} style={{position: 'absolute', left: 105 + k * 420, top: 1072, width: 405, height: 122, boxSizing: 'border-box', borderRadius: 22, border: `2px solid ${rgba(cc, 0.6)}`, background: rgba(cc, 0.08), opacity: ex(k), transform: `translateY(${(1 - ex(k)) * 14}px)`}}>
          <Num x={104} y={62} tex={`\\displaystyle${x}`} size={42} />
          <Txt x={282} y={62} size={38} weight={800} color={cc}>{w}</Txt>
        </div>
      ))}
      <Txt y={1236} size={36} weight={600} color={OR} o={ex(2)}>{TX.eqNote}</Txt>
    </div>
  );
};

/* ---------- 6 Wechselnde Vorzeichen: Leibniz ---------- */

const serL = (y: number, s: number, c = WH, g = 0): Row => R([S(), frac('f', [a('z', '(-1)^{n+1}', c, {glow: g})], [a('d', 'n')])], y, s);
const exT = T.pos - 0.35;
const EXP: Node[] = [a('x1', '1', TQ, {from: 'z'}), a('m2', '-', VI), a('x2', '\\tfrac{1}{2}', VI, {from: 'z', delay: 0.08}), a('m3', '+', TQ), a('x3', '\\tfrac{1}{3}', TQ, {from: 'z', delay: 0.16}), a('m4', '-', VI), a('x4', '\\tfrac{1}{4}', VI, {from: 'z', delay: 0.24}), a('m5', '+', TQ), a('x5', '\\tfrac{1}{5}', TQ, {from: 'z', delay: 0.32}), a('m6', '-', VI), a('dd', '\\cdots')];
const LB: MState[] = [
  st(T.s6 + 0.05, [serL(576, 100)]),
  st(exT, [serL(548, 57, YE, 0.5), R(EXP, 694, 64)], 0.7),
];
const ABSL: MState[] = [st(T.cond2 + 0.5, [R([a('S', SUM, WH, {pad: 0.04}), a('ab', '\\left|\\tfrac{(-1)^{n+1}}{n}\\right|'), a('e', '='), a('S2', SUM, WH, {pad: 0.04}), fr('q', '1', 'n')], 1028, 50)])];
const LYB = 872;
const Alt: React.FC = () => {
  const t = useSec();
  const o = hide(t, T.g4 - 0.05, 0.35);
  if (t < T.s6 || o <= 0.01) return null;
  const flip = ease(t, T.cond2 + 0.15, 0.6);
  const v: BarQ[] = Array.from({length: 12}, (_, i) => ({v: (i % 2 ? -Math.cos(Math.PI * flip) : 1) / (i + 1), c: i % 2 ? mix(VI, RD, flip) : mix(TQ, RD, flip)}));
  const blink = (k: number) => bump(t, k ? T.neg : T.pos, 0.8);
  const cards = hide(t, T.cond2 - 0.05, 0.3);
  const chk = (k: number) => show(t, k ? T.null2 + 0.45 : T.mono + 0.55, 0.35);
  return (
    <div style={{opacity: o}}>
      <M s={LB} />
      <Bars v={v} x0={130} x1={910} y0={LYB} k={98} at={exT + 0.5} step={0.07} o={show(t, exT + 0.4, 0.4)} />
      <Num x={92} y={LYB - 62} tex="+" size={44} color={TQ} o={show(t, T.pos, 0.4) * (1 - flip)} glow={blink(0)} />
      <Num x={92} y={LYB + 62} tex="-" size={44} color={VI} o={show(t, T.neg, 0.4) * (1 - flip)} glow={blink(1)} />
      <Merk k={3} at1={T.neg + 0.35} at2={T.leib - 0.05} dock={A('cond') - 0.35} out={T.g4} y={1034} />
      {[0, 1].map((k) => {
        const e = show(t, (k ? T.null2 : T.mono) - 0.15, 0.45) * cards;
        const g = Math.max(bump(t, A('both') + 0.3 + k * 0.25, 0.9), 0);
        return e <= 0.01 ? null : (
          <div key={k} style={{position: 'absolute', left: 105, top: 982 + k * 96, width: 830, height: 88, boxSizing: 'border-box', borderRadius: 20, border: `2px solid ${mix('#4a5088', GN, chk(k))}`, background: 'rgba(18,22,54,.86)', boxShadow: `0 0 ${40 * g}px ${rgba(GN, 0.5 * g)}`, opacity: e, transform: `translateX(${(1 - e) * -20}px)`}}>
            <Txt x={30} y={42} anchor="l" size={fit(k ? TX.nullf : TX.mono, 38, 320, 700)}>{`${k + 1}. ${k ? TX.nullf : TX.mono}`}</Txt>
            <Num x={562} y={42} tex={k ? '\\lim\\limits_{n\\to\\infty}\\tfrac{1}{n} = 0' : '\\tfrac{1}{n+1} < \\tfrac{1}{n}'} size={k ? 40 : 46} />
            <Txt x={778} y={42} size={50} weight={800} color={GN} o={chk(k)} glow={g}>✓</Txt>
          </div>
        );
      })}
      <Stamp y={1234} at={T.conv3} out={T.cond2 - 0.05} color={GN} text={TX.conv} mark="✓" size={46} />
      <M s={ABSL} o={show(t, T.cond2 + 0.5, 0.4)} />
      <Stamp x={CX} y={1148} at={T.cond2 + 0.95} out={T.g4} color={RD} text={TX.div} size={34} />
      <Stamp y={1238} at={T.cond2 + 1.45} out={T.g4} color={GN} text={TX.cond} mark="✓" size={40} />
    </div>
  );
};

/* ---------- 7 Polynombrüche: Vergleich ---------- */

const pn = (c2: string, o1: number, g = 0): Node[] => [a('u1', '2n', c2, {glow: g}), a('up', '+', WH, {o: o1}), a('uo', '1', WH, {o: o1})];
const pd = (c3: string, o1: number, g = 0): Node[] => [a('v1', 'n^3', c3, {glow: g}), a('vp', '+', WH, {o: o1}), a('vo', '1', WH, {o: o1})];
const serP = (y: number, s: number, cn = WH, on = 1, cd = WH, od = 1, gn = 0, gd = 0): Row => R([S(), frac('f', pn(cn, on, gn), pd(cd, od, gd))], y, s);
const top = serP(548, 56, YE, DIM, YE, DIM);
const gY = 806;
const lead = (more: boolean): Row => R([fr('g', '2n+1', 'n^3+1', WH, {from: 'u1'}), a('s', '\\sim', TQ, {pad: 0.3}), fr('h', '2n', 'n^3', YE), ...(more ? [a('e', '='), fr('i', '2', 'n^2', TQ)] : [])], gY, 80);
const PL: MState[] = [
  st(T.s7, [serP(566, 108)], 0.2),
  st(T.polys - 0.15, [serP(566, 108, YE, 1, YE, 1, 0.4, 0.4)], 0.4),
  st(A('high') - 0.35, [serP(606, 98)], 0.6),
  st(Math.max(T.num - 0.2, A('high') + 0.3), [serP(606, 98, YE, DIM, WH, 1, 1)], 0.4),
  st(T.den - 0.2, [serP(606, 98, YE, DIM, YE, DIM, 0, 1)], 0.4),
  st(A('guess') - 0.25, [top], 0.6),
  st(T.s7b, [serP(548, 56)], 0.5),
];
const GU: MState[] = [st(A('guess') + 0.3, [R([fr('g', '2n+1', 'n^3+1'), a('s', '\\sim', TQ, {pad: 0.3}), fr('h', '2n', 'n^3', YE)], gY, 80)]), st(T.like - 0.2, [lead(true)], 0.55)];
const K0 = E('prove') - 0.15; // Kette
const chain = (y: number, s: number, full = true, g = 0): Row => R([a('c0', '0'), a('c1', '\\le', WH, {pad: 0.26}), fr('c', '2n+1', 'n^3+1'), a('c2', '\\le', TQ, {pad: 0.26}), fr('d', '3n', 'n^3', TQ), ...(full ? [a('c3', '='), fr('e', '3', 'n^2', TQ, {glow: g})] : [])], y, s);
const CH: MState[] = [
  st(K0, [chain(1120, 67, false)], 0.5),
  st(K0 + 1.0, [chain(1120, 67)], 0.55),
  st(A('larger') - 0.35, [chain(722, 67)], 0.7),
];
const Tag: React.FC<{y: number; o: number; c: string; children: React.ReactNode}> = ({y, o, c, children}) => (
  <Txt y={y} size={34} weight={800} track={0.1} color={c} o={o}>{children}</Txt>
);
const Poly: React.FC = () => {
  const t = useSec();
  const o = hide(t, T.pair - 0.1, 0.35);
  if (t < T.s7 - 0.05 || o <= 0.01) return null;
  const facts = hide(t, A('larger') - 0.35, 0.35);
  const F0 = [T.build - 0.1, T.larger + 0.35];
  const v1: BarQ[] = Array.from({length: 8}, (_, i) => ({v: bPoly(i + 1), c: GN, o: 0.34}));
  const v2: BarQ[] = Array.from({length: 8}, (_, i) => ({v: aPoly(i + 1), c: '#ffffff', o: 0.95}));
  const bo = show(t, A('larger') + 0.2, 0.5);
  return (
    <div style={{opacity: o}}>
      <M s={PL} />
      <Merk k={4} at1={T.polys} at2={T.comp - 0.05} dock={A('high') - 0.35} out={T.pair - 0.1} y={870} />
      <Tag y={686} o={inOut(t, A('guess') + 0.35, T.s7b)} c={C.vec}>{TX.guess}</Tag>
      <M s={GU} o={hide(t, T.s7b, 0.35)} />
      <Num x={CX} y={984} tex={`\\text{${TX.like}}\\;\\;\\sum \\tfrac{1}{n^2}`} size={66} color={BL} o={inOut(t, T.sq - 0.3, T.s7b)} glow={0.6 * bump(t, T.sq, 0.9)} />
      <Tag y={680} o={show(t, T.s7b + 0.1, 0.4) * facts} c={C.vec}>{TX.proof}</Tag>
      {[0, 1].map((k) => {
        const e = show(t, F0[k], 0.45) * facts;
        const e2 = show(t, F0[k] + 0.45, 0.45);
        const [l1, l2] = k ? TX.down : TX.up;
        return e <= 0.01 ? null : (
          <div key={k} style={{position: 'absolute', left: 105, top: 712 + k * 147, width: 830, height: 132, boxSizing: 'border-box', borderRadius: 24, border: `2px solid ${rgba(TQ, 0.45)}`, background: 'rgba(16,26,52,.8)', opacity: e}}>
            <Num x={218} y={65} tex={k ? `n^3+1 \\;\\textcolor{${TQ}}{\\ge}\\; \\textcolor{${TQ}}{n^3}` : `2n+1 \\;\\textcolor{${TQ}}{\\le}\\; \\textcolor{${TQ}}{3n}`} size={56} />
            <div style={{opacity: e2}}>
              <Txt x={438} y={42} anchor="l" size={fit(l1, 36, 370, 700)}>{l1}</Txt>
              <Txt x={438} y={91} anchor="l" size={fit(l2, 38, 330, 800)} weight={800} color={TQ}>{`→ ${l2}`}</Txt>
            </div>
          </div>
        );
      })}
      <Num x={CX} y={1022} tex={TX.forN} size={36} color={C.vec} o={show(t, F0[1] + 0.3, 0.4) * facts} />
      <M s={CH} />
      <Bars v={v1} x0={130} x1={520} y0={1134} k={84} at={A('larger') + 0.25} o={bo} fill={0.8} />
      <Bars v={v2} x0={130} x1={520} y0={1134} k={84} at={T.orig - 0.2} o={show(t, T.orig - 0.2, 0.3)} fill={0.42} />
      <Num x={740} y={914} tex="\displaystyle\sum_{n=1}^{\infty}\frac{3}{n^2}" size={57} color={GN} o={bo} glow={0.6 * bump(t, T.lconv, 0.9)} />
      <Num x={740} y={1056} tex="p = 2 > 1\;\checkmark" size={50} color={GN} o={show(t, T.lconv - 0.1, 0.4)} />
      <Stamp y={1216} at={T.oconv} out={T.pair - 0.1} color={GN} text={TX.conv} mark="✓" size={50} />
    </div>
  );
};
// Majorante und Minorante nebeneinander gestellt
const Pair: React.FC = () => {
  const t = useSec();
  const o = inOut(t, T.pair + 0.05, T.g5 - 0.05, 0.45);
  if (o <= 0.01) return null;
  const at = [T.pair + 0.35, E('major') - 0.15];
  const D: [string[], string, string, string, string][] = [
    [TX.major, GN, '0 \\le a_n \\le \\textcolor{' + GN + '}{b_n}', TX.convS, 'b'],
    [TX.minor, RD, '0 \\le \\textcolor{' + RD + '}{b_n} \\le a_n', TX.divS, 'b'],
  ];
  return (
    <div style={{opacity: o}}>
      <Txt y={450} size={fit(TX.name, 62, 830, 800)} weight={800} color={BL} glow={0.4 + 0.6 * bump(t, T.maj, 1.2)} o={show(t, T.maj - 0.25, 0.4) * hide(t, at[1] - 0.05, 0.25)}>{TX.name}</Txt>
      <Txt y={450} size={fit(TX.name2, 62, 830, 800)} weight={800} color={BL} o={show(t, at[1] + 0.2, 0.4)}>{TX.name2}</Txt>
      {D.map(([[h, s], c, tex, w], k) => {
        const e = show(t, at[k], 0.5);
        const e2 = show(t, at[k] + 0.4, 0.45);
        return (
          <div key={k} style={{position: 'absolute', left: 105, top: 530 + k * 374, width: 830, height: 350, boxSizing: 'border-box', borderRadius: 28, border: `3px solid ${rgba(c, 0.6)}`, background: rgba(mix(c, C.bg, 0.86), 0.9), opacity: e, transform: `translateY(${(1 - e) * 18}px)`}}>
            <Txt x={44} y={58} anchor="l" size={50} weight={800} color={c}>{h}</Txt>
            <Txt x={786} y={58} anchor="r" size={fit(s, 34, 360, 600)} weight={600} color={C.vec}>{s}</Txt>
            <Num x={412} y={152} tex={tex} size={66} />
            <div style={{opacity: e2, position: 'absolute', left: 0, right: 0, top: 262, transform: 'translateY(-50%)', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18}}>
              <Side tex={`\\sum \\textcolor{${c}}{b_n}`} w={w} c={c} />
              <span style={{fontSize: 52, color: c, fontWeight: 800}}>→</span>
              <Side tex="\sum a_n" w={w} c={c} />
            </div>
          </div>
        );
      })}
    </div>
  );
};
const Side: React.FC<{tex: string; w: string; c: string}> = ({tex, w, c}) => (
  <div style={{width: 340, height: 100, position: 'relative'}}>
    <Num x={74} y={50} tex={tex} size={46} />
    <Txt x={148} y={52} anchor="l" size={fit(w, 38, 190, 700)} color={c}>{w}</Txt>
  </div>
);

/* ---------- Ton ---------- */

const SFX: Sfx[] = [
  [0.02, 'click', 0.2],
  ...[1, 2, 3].map((k): Sfx => [k * 0.42, 'tick', 0.12]),
  [T.w2, 'tick', 0.12], [T.w3, 'tick', 0.12],
  [T.q - 0.1, 'whoosh', 0.14],
  ...PAIRS.map((_, k): Sfx => [T.q + 0.75 + k * 0.42, 'tick', 0.07]),
  [T.s2 - 0.05, 'whoosh', 0.14],
  [T.terms - 0.1, 'click', 0.16], [T.terms + 0.5, 'whoosh', 0.12],
  [D0, 'tick', 0.16], [D0 + 0.85, 'tick', 0.16], [D0 + 1.6, 'click', 0.18],
  [T.diverges, 'lock', 0.22],
  [T.harm, 'whoosh', 0.12], [T.go0 - 0.5, 'tick', 0.12],
  ...[0, 1, 2].map((k): Sfx => [T.notConv - 0.6 + k * 0.3, 'tick', 0.12]),
  [T.notConv + 0.45, 'lock', 0.2],
  ...[T.g1, T.g2, T.g3, T.g4].flatMap((g, k): Sfx[] => [[g, 'whoosh', 0.16], [LEARN[k] + 0.2, 'lock_hi', 0.2]]),
  [T.facts, 'click', 0.16], [T.quot, 'accent_small', 0.13],
  [A('why') - 0.35, 'whoosh', 0.1], [T.next, 'tick', 0.12], [T.cur, 'tick', 0.12],
  [C0, 'whoosh', 0.12], [C1 + 0.1, 'whoosh', 0.12], [C2 + 0.1, 'tick', 0.18], [C2 + 0.4, 'tick', 0.18], [C3 + 0.1, 'click', 0.18],
  [T.isZero, 'tick', 0.16], [T.abs1, 'lock', 0.24],
  [T.whole, 'click', 0.16], [T.rootT, 'accent_small', 0.13],
  [W0 + 0.15, 'whoosh', 0.14], [W1 + 0.1, 'whoosh', 0.14], [W1 + 0.6, 'click', 0.18],
  [T.first - 0.2, 'tick', 0.14], [T.abs2, 'lock', 0.24],
  [T.cmp, 'whoosh', 0.12], [T.cmp + 0.25, 'click', 0.16], [T.cmp + 0.95, 'lock', 0.2],
  [T.s5 + 0.1, 'whoosh', 0.12], [T.below, 'tick', 0.16], [T.above, 'tick', 0.16], [T.one, 'accent', 0.12],
  [T.incon + 0.35, 'tick', 0.12], [T.incon + 0.7, 'tick', 0.12],
  [exT, 'whoosh', 0.12], [T.pos, 'tick', 0.12], [T.neg, 'tick', 0.12], [T.leib, 'accent_small', 0.13],
  [T.mono + 0.55, 'click', 0.18], [T.null2 + 0.45, 'click', 0.18], [T.conv3, 'lock', 0.24],
  [T.cond2 + 0.15, 'whoosh', 0.14], [T.cond2 + 0.95, 'click', 0.15], [T.cond2 + 1.45, 'lock', 0.18],
  [T.polys, 'click', 0.16], [T.comp, 'accent_small', 0.13], [T.num, 'tick', 0.14], [T.den, 'tick', 0.14],
  [A('guess') + 0.3, 'whoosh', 0.1], [T.sq, 'tick', 0.14],
  [T.build, 'tick', 0.14], [T.larger + 0.35, 'tick', 0.14], [K0, 'whoosh', 0.12], [K0 + 1.0, 'click', 0.16],
  [T.lconv, 'tick', 0.14], [T.oconv, 'lock', 0.24],
  [T.maj - 0.2, 'accent_small', 0.13], [E('major') - 0.15, 'tick', 0.14],
  [T.g5, 'whoosh', 0.18], [LEARN[4] + 0.2, 'tick', 0.16], [LEARN[5] + 0.2, 'lock_hi', 0.28], [CELLS_AT + 0.1, 'tick', 0.14],
  [T.cta - 0.1, 'swell', 0.26],
];

/* ---------- Komposition ---------- */

export type KKProps = {music: boolean; voice: boolean; check?: boolean};
const SCENES: [string, MState[]][] = [['Nullfolge', Z], ['Harmonisch', HAR], ['Quotient', FX], ['Rechnung', CALC], ['Wurzel', RT], ['Wurzelrechnung', RC], ['Leibniz', LB], ['Beträge', ABSL], ['Polynome', PL], ['Vermutung', GU], ['Kette', CH]];
const checkAll = () => {
  const errs = checkMorphs(SCENES.map(([n, s]) => [n, s, BY, BS]));
  const last = (s: MState[]) => s[s.length - 1].at + (s[s.length - 1].dur ?? 0.6);
  const before = (n: string, x: number, y: number) => { if (x > y + 0.02) errs.push(`${n}: ${x.toFixed(2)} > ${y.toFixed(2)}`); };
  before('Nullfolge fertig vor Ergebnis', last(Z), T.diverges + 0.35);
  before('Rechnung fertig vor kleiner als 1', last(CALC), T.less1 + 0.4);
  before('Wurzel fertig vor kleiner als 1', last(RC), T.less2 + 0.1);
  before('Kette fertig vor Ergebnis', K0 + 1.55, A('larger') - 0.3);
  before('Lernzettel vollständig mindestens 4 s', CELLS_AT + 0.9 + 4, T.cta - 0.45);
  before('bedingt konvergent lesbar', T.cond2 + 2.2, T.g4);
  if (errs.length) throw new Error('PRUEFUNG: ' + errs.join(' ; '));
};
// Prüft im Bild, ob ein Textfeld aus dem sicheren Bereich ragt
const checkDom = () => {
  const k = window.innerWidth / 1080;
  const bad = Array.from(document.querySelectorAll('[data-b]')).map((e) => [e.getBoundingClientRect(), e.textContent] as const).filter(([r]) => r.width > 0 && (r.left / k < 80 || r.right / k > 952 || r.top / k < 280 || r.bottom / k > 1300));
  if (bad.length) console.log('RAND ' + bad.map(([r, s]) => `${s} ${Math.round(r.left / k)}–${Math.round(r.right / k)} / ${Math.round(r.top / k)}–${Math.round(r.bottom / k)}`).join(' ; '));
};

export const VideoKK: React.FC<KKProps> = ({music, voice, check}) => {
  useTexFonts();
  const ready = useTexReady();
  const t = useSec();
  if (ready && check) checkAll();
  React.useEffect(() => {
    if (ready && check) checkDom();
  });
  const fl = Math.max(...[T.abs1, T.abs2, T.conv3, T.oconv].map((x) => bump(t, x, 0.4) * 0.4), bump(t, LEARN[5] + 0.2, 0.45) * 0.7);
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Backdrop gx={540} gy={820} strength={0.85} />
      <GridBg />
      {ready ? (
        <>
          <Hook />
          <Null />
          <Harm />
          <Ratio />
          <Root />
          <Compare />
          <Line1 />
          <Alt />
          <Poly />
          <Pair />
          <Guide />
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
