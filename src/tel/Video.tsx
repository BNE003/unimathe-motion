// Klausurvideo „Teleskopreihe“: Σ 3/(n(n+3)) = 11/6 (unendliche Reihen).
// Weg: 3 = (n+3) − n → 1/n − 1/(n+3) → Zeilen untereinander → jedes −1/m trifft drei Zeilen tiefer auf +1/m → Partialsumme → N → ∞.
// Farben wie in der DI-Tabelle: Blau = positive Brüche, Gelb = negative Brüche, Türkis = Diagonalen, Grün = was übrig bleibt.
// Die letzten drei negativen Brüche der Partialsumme bleiben stehen und verschwinden erst im Grenzwert.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import 'katex/dist/katex.min.css';
import {C, H, W} from '../theme';
import {F, useTexFonts} from '../fonts';
import {bump, clamp, easeInOutCubic, easeOutExpo, lerp} from '../math';
import {Backdrop, Grain, useSec} from '../ui';
import {A as SA, MUSIC, T, VOICE, VOICE_PIECES} from './timeline';
import {frac, hide, layoutState, MState, Morph, Node, rgba, shadow, show, useTexReady} from './kit';
import {ease} from './common';
import {AppPill, Cta, GridBg, LogoCta, Subtitles} from './shell';
import {a, abs, Assemble, BL, Centered, checkMorphs, col, CX, GN, Num, RD, Sfx, Sound, Src, StrikeAt, Svg, TQ, WH, YE} from './fx';
import {ROWS, SHIFT} from './series';
import {TX} from './text';

const ctaOut = (t: number) => ease(t, T.cta - 0.5, 0.35);
const tf = (n: string | number, d: string | number) => `\\tfrac{${n}}{${d}}`;

/* ---------- Aufgabe: groß im Hook, klein oben, groß im Ergebnis ---------- */

const TY = 372;
const TS = 40;
const SUM = (c: string) => `\\displaystyle\\sum_{n=1}^{${col(c, '\\infty')}}`;
const task = (c = YE): Node[] => [a('S', SUM(c)), frac('f', [a('u', '3')], [a('n', 'n', WH, {pad: 0}), a('p', '(n+3)', WH, {pad: 0})])];
const FIN_Y = 690;
const TASK: MState[] = [
  {at: -1, nodes: [], rows: [abs(task(), 648, 122, TY, TS)]},
  {at: T.split - 0.1, dur: 0.8, nodes: task()},
  {at: T.series - 0.3, dur: 0.7, nodes: [], rows: [abs(task(), TY, TS, TY, TS, 232)]},
  {at: T.coll + 0.45, dur: 0.7, nodes: task()},
  {at: T.final, dur: 0.85, nodes: [], rows: [abs([...task(), a('e', '=', WH, {delay: 0.35}), frac('g', [a('g1', '11', GN, {delay: 0.35})], [a('g2', '6', GN, {delay: 0.35})], {color: GN})], FIN_Y, 88, TY, TS)]},
];

/* ---------- Tabelle der Brüche ---------- */

type Item = {n: number | null; tail?: number; dots?: boolean; blank?: boolean};
// bewegte Zeilen: 4 … 11, dann „⋮“ und die letzten drei Zeilen N−2, N−1, N
const MOVE: Item[] = [...Array.from({length: 8}, (_, k) => ({n: 4 + k})), {n: null, dots: true}, {n: null, blank: true}, {n: null, tail: 2}, {n: null, tail: 1}, {n: null, tail: 0}];
const X_N = 218;
const X_P = 432;
const X_M = 708;
const R0 = 556;
const DR = 93;
const FS = 53;
const rowY = (slot: number) => R0 + slot * DR;
const S0 = T.all + 0.75;
const SMAX = MOVE.length - 5;
const scroll = (t: number) => SMAX * (() => { const x = clamp((t - S0) / (T.scroll1 - S0)); return x * x * (3 - 2 * x) * 0.6 + x * 0.4; })();
const scrollAt = (s: number) => { let lo = S0, hi = T.scroll1; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (scroll(m) < s) lo = m; else hi = m; } return hi; };
// Zeitpunkt, zu dem sich −1/m (Zeile m−3) und +1/m (Zeile m) aufheben
const CANCEL: Record<number, number> = {4: T.cancel1, 5: T.fifth + 0.45, 6: T.sixth + 0.45, 7: T.all + 0.25, 8: T.all + 0.7};
for (let m = 9; m <= 11; m++) CANCEL[m] = scrollAt(m - 8 + 0.12);
for (let m = 12; m <= 14; m++) CANCEL[m] = scrollAt(m - 8 + 0.12);
const TAIL_AT = [2, 1, 0].map((k) => scrollAt(SMAX - k) - 0.02); // +1/(N−2), +1/(N−1), +1/N
const DRAW: Record<number, [number, number]> = {4: [T.cancels, Math.max(0.6, T.pos + 0.25 - T.cancels)], 5: [T.fifth - 0.15, 0.45], 6: [T.sixth - 0.15, 0.45], 7: [T.all - 0.2, 0.4], 8: [T.all + 0.3, 0.35]};
const rowIn = (k: number) => T.write + 0.05 + k * 0.24;
const slotOf = (n: number, t: number) => (n <= 3 ? n - 1 : 3 + (n - 4) - scroll(t));
const slotO = (slot: number) => clamp((slot - 2.62) / 0.38) * clamp((7.75 - slot) / 0.7);
const struck = (t: number, at: number) => ease(t, at, 0.35);

const Frac: React.FC<{x: number; y: number; tex: string; c: string; o: number; g: number; s: number; size?: number}> = ({x, y, tex, c, o, g, s, size = FS}) =>
  o <= 0.01 ? null : (
    <>
      <Num x={x} y={y} tex={tex} size={size} color={c} o={o * (1 - 0.76 * s)} glow={g} />
      {s > 0.01 ? <div style={{position: 'absolute', left: x - 42, top: y - 2.5, width: 84 * s, height: 5, borderRadius: 3, background: RD, opacity: 0.55 * o, transform: 'rotate(-24deg)', transformOrigin: '42px 2.5px'}} /> : null}
    </>
  );
const Diag: React.FC<{x0: number; y0: number; x1: number; y1: number; p: number; o: number; hot: number; from?: number; to?: number; id: string}> = ({x0, y0, x1, y1, p, o, hot, from = 0, to = 1, id}) => {
  if (p <= 0.001 || o <= 0.01) return null;
  const hx = lerp(x0, x1, p);
  const hy = lerp(y0, y1, p);
  return (
    <g opacity={o}>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={x0} y1={y0} x2={x1} y2={y1}>
          <stop offset={Math.max(0, from - 0.2)} stopColor={TQ} stopOpacity={from > 0 ? 0 : 1} />
          <stop offset={Math.min(1, from + 0.12)} stopColor={TQ} stopOpacity={1} />
          <stop offset={Math.max(from + 0.13, to - 0.3)} stopColor={TQ} stopOpacity={1} />
          <stop offset={to} stopColor={TQ} stopOpacity={to < 1 ? 0 : 1} />
        </linearGradient>
      </defs>
      <line x1={x0} y1={y0} x2={hx} y2={hy} stroke={`url(#${id})`} strokeWidth={4 + 4 * hot} strokeLinecap="round" style={{filter: `drop-shadow(0 0 ${3 + 10 * hot}px ${TQ})`}} />
      {p < 1 && to === 1 ? <circle cx={hx} cy={hy} r={9} fill={TQ} style={{filter: `drop-shadow(0 0 12px ${TQ})`}} /> : null}
    </g>
  );
};
const NEG_DX = 66; // Diagonale beginnt links vom negativen und endet rechts vom positiven Bruch
const POS_DX = 52;

const Table: React.FC = () => {
  const t = useSec();
  const pan = show(t, T.table, 0.6);
  const out = hide(t, T.coll + 0.1, 0.45);
  if (pan <= 0 || out <= 0.01) return null;
  const s = scroll(t);
  const g1 = ease(t, T.all + 0.3, 0.6); // 1, 1/2, 1/3 werden grün und bleiben es
  const firstG = Math.max(bump(t, T.first3 - 0.05, 1.2), 0.35 * g1);
  const lastG = Math.max(bump(t, T.last3 - 0.05, 1.3), 0.35 * ease(t, T.last3, 0.4));
  const dimRest = 1 - 0.45 * ease(t, T.first3 - 0.1, 0.5);
  const diags: React.ReactNode[] = [];
  const cells: React.ReactNode[] = [];
  const line = (m: number) => {
    // −1/m aus Zeile m−3 zu +1/m in Zeile m
    const a0 = slotOf(m - SHIFT, t);
    const a1 = slotOf(m, t);
    const [d0, dd] = DRAW[m] ?? [CANCEL[m] - 0.3, 0.3];
    const p = ease(t, d0, dd);
    const oA = m - SHIFT <= 3 ? 1 : slotO(a0);
    const oB = m > 11 ? 0.8 * clamp((a1 - 3.4) / 0.8) : slotO(a1);
    const vis = Math.min(oA, oB);
    const hot = p * (1 - ease(t, CANCEL[m] + 0.25, 0.5));
    // oberste drei Zeilen bleiben stehen: ihre Linien verblassen, sobald die Partnerzeile weggerollt ist
    diags.push(<Diag key={m} id={`dg${m}`} x0={X_M - NEG_DX} y0={rowY(a0) + 12} x1={X_P + POS_DX} y1={rowY(a1) - 10} p={p} o={vis * (0.28 + 0.72 * hot) * dimRest} hot={hot} to={m > 11 ? 0.34 : 1} />);
  };
  for (let m = 4; m <= 14; m++) line(m);
  const row = (key: string, slot: number, label: string, pos: string, negT: string, oRow: number, inA: number, sPos: number, sNeg: number, gPos: number, gNeg: number, cPos: string, neg0 = 1) => {
    const y = rowY(slot);
    const e = show(t, inA, 0.45);
    const eN = show(t, inA + 0.12, 0.45);
    if (oRow <= 0.01 || e <= 0) return;
    cells.push(
      <React.Fragment key={key}>
        <Num x={X_N} y={y} tex={label} size={36} color={C.vec} o={oRow * e * 0.9} />
        <Frac x={X_P} y={y + (1 - e) * 14} tex={pos} c={cPos} o={oRow * e} g={gPos} s={sPos} />
        <Frac x={X_M} y={y + (1 - eN) * 14} tex={negT} c={YE} o={oRow * eN * neg0} g={gNeg} s={sNeg} />
      </React.Fragment>,
    );
  };
  const blinkP: Record<number, number> = {4: bump(t, T.pos - 0.1, 0.9), 5: bump(t, T.fifth + 0.1, 0.7), 6: bump(t, T.sixth + 0.1, 0.7), 7: bump(t, T.all, 0.6), 8: bump(t, T.all + 0.45, 0.6)};
  const blinkN: Record<number, number> = {4: bump(t, T.neg - 0.1, 1.1), 5: bump(t, T.fifth - 0.15, 0.7), 6: bump(t, T.sixth - 0.15, 0.7), 7: bump(t, T.all - 0.2, 0.6), 8: bump(t, T.all + 0.3, 0.6)};
  for (let n = 1; n <= 11; n++) {
    const slot = slotOf(n, t);
    const keep = n <= 3;
    const oR = keep ? 1 : slotO(slot);
    const m = n + SHIFT;
    row(`r${n}`, slot, `n{=}${n}`, n === 1 ? '1' : tf(1, n), `-${tf(1, m)}`, oR, n <= ROWS ? rowIn(n - 1) : 0, keep ? 0 : struck(t, CANCEL[n]), struck(t, CANCEL[m]), keep ? firstG : blinkP[n] ?? 0, blinkN[m] ?? 0, keep ? mixC(BL, GN, g1) : BL);
  }
  MOVE.forEach((it, j) => {
    if (it.n !== null || it.blank) return;
    const slot = 3 + j - s;
    const oR = slotO(slot);
    if (it.dots) {
      const oD = slotO(slot + 0.5);
      if (oD > 0.01) [X_N, X_P, X_M].forEach((x, i) => cells.push(<Num key={`d${i}`} x={x} y={rowY(slot + 0.5)} tex="\vdots" size={56} color={C.vec} o={oD * 0.8} />));
      return;
    }
    const k = it.tail as number;
    const at = TAIL_AT[2 - k];
    const y1 = rowY(slot);
    // Gegenstück steht in einer ausgelassenen Zeile: die Diagonale kommt aus dem „⋮“
    diags.push(<Diag key={`t${k}`} id={`dt${k}`} x0={X_M - NEG_DX} y0={y1 - SHIFT * DR + 12} x1={X_P + POS_DX} y1={y1 - 10} p={ease(t, at - 0.3, 0.3)} o={oR * (0.28 + 0.72 * (1 - ease(t, at + 0.2, 0.5))) * dimRest} hot={0.6 * (1 - ease(t, at + 0.2, 0.5))} from={0.74} />);
    row(`t${k}`, slot, k ? `n{=}N{-}${k}` : 'n{=}N', tf(1, k ? `N-${k}` : 'N'), `-${tf(1, `N+${SHIFT - k}`)}`, oR, 0, struck(t, at), 0, 0, lastG, BL);
  });
  return (
    <div style={{opacity: out}}>
      <div style={{position: 'absolute', left: 110, top: R0 - 52, width: 820, height: 7 * DR + 104, boxSizing: 'border-box', borderRadius: 26, border: '1.5px solid rgba(255,255,255,.18)', background: 'linear-gradient(180deg, rgba(20,22,52,.9), rgba(10,11,32,.86))', boxShadow: '0 30px 90px rgba(0,0,0,.35)', opacity: pan, transform: `scale(${0.96 + 0.04 * pan})`}} />
      <Svg o={pan}>
        {Array.from({length: 7}, (_, k) => (
          <line key={k} x1={134} x2={134 + 772 * pan} y1={rowY(k + 0.5)} y2={rowY(k + 0.5)} stroke="#fff" strokeOpacity={k === 2 ? 0.08 + 0.2 * ease(t, S0, 0.6) : 0.08} strokeWidth={1.5} />
        ))}
        <line x1={298} x2={298} y1={R0 - 36} y2={R0 + 7 * DR + 36} stroke="#fff" strokeOpacity={0.14} strokeWidth={1.5} />
        {diags}
      </Svg>
      {cells}
    </div>
  );
};
const hexMix = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
function mixC(x: string, y: string, k: number) {
  const p = hexMix(x);
  const r = hexMix(y);
  return `rgb(${p.map((v, i) => Math.round(lerp(v, r[i], k))).join(',')})`;
}

/* ---------- Hook: erste Summanden und Vorschau der Diagonalen ---------- */

const TERM_S = 57;
const TERMS: Node[] = [a('e', '='), a('t1', '\\tfrac{3}{1\\cdot 4}'), a('p1', '+'), a('t2', '\\tfrac{3}{2\\cdot 5}'), a('p2', '+'), a('t3', '\\tfrac{3}{3\\cdot 6}'), a('p3', '+'), a('t4', '\\tfrac{3}{4\\cdot 7}'), a('p4', '+'), a('d', '\\cdots')];
const PV = {x0: 430, x1: 700, y0: 890, dy: 73, s: 43};
const Mini: React.FC<{at: number; from: number; tiles?: number; o: number; still?: boolean}> = ({at, from, tiles, o, still}) => {
  const t = useSec();
  if (o <= 0.01) return null;
  const y = (k: number) => PV.y0 + k * PV.dy;
  const g = tiles ? ease(t, tiles, 0.5) : 1;
  return (
    <div style={{opacity: o}}>
      <Svg>
        {[0, 1, 2].map((k) => (
          <Diag key={k} id={`pv${still ? 's' : 'h'}${k}`} x0={PV.x1 - 56} y0={y(k) + 10} x1={PV.x0 + 44} y1={y(k + 3) - 8} p={ease(t, from + k * 0.22, 0.45)} o={1 - 0.75 * (tiles ? g : 0)} hot={still ? 0.2 : 1 - ease(t, from + k * 0.22 + 0.5, 0.4)} />
        ))}
      </Svg>
      {Array.from({length: 6}, (_, k) => {
        const e = show(t, at + k * 0.07, 0.4);
        const c = struck(t, from + 0.35 + (k % 3) * 0.22);
        const rest = 1 - 0.85 * (tiles ? g : 0);
        return (
          <React.Fragment key={k}>
            {k < 3 && !still ? (
              <>
                <Num x={PV.x0} y={y(k)} tex={k ? tf(1, k + 1) : '1'} size={PV.s} color={BL} o={e * (1 - clamp(g * 2))} />
                {g > 0.5 ? <Tile x={PV.x0} y={y(k)} o={clamp(g * 2 - 1)} g={bump(t, (tiles as number) + 0.25 + k * 0.12, 0.8)} /> : null}
              </>
            ) : (
              <Frac x={PV.x0} y={y(k)} tex={k ? tf(1, k + 1) : '1'} c={k < 3 ? GN : BL} o={e * (k < 3 ? 1 : rest)} g={0} s={k < 3 ? 0 : c} size={PV.s} />
            )}
            <Frac x={PV.x1} y={y(k)} tex={`-${tf(1, k + 4)}`} c={YE} o={e * rest * (still && k > 2 ? 0.5 : 1)} g={0} s={k < 3 ? c : 0} size={PV.s} />
          </React.Fragment>
        );
      })}
    </div>
  );
};
const Tile: React.FC<{x: number; y: number; o: number; g: number}> = ({x, y, o, g}) => (
  <div style={{position: 'absolute', left: x - 31, top: y - 31, width: 62, height: 62, opacity: o, transform: `scale(${1 + 0.12 * g})`}}>
    <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${GN}`, background: rgba(GN, 0.16), boxShadow: `0 0 ${14 + 34 * g}px ${rgba(GN, 0.35 + 0.3 * g)}`}} />
    <Num x={31} y={31} tex="?" size={46} color={GN} />
  </div>
);
const HeadBig: React.FC = () => {
  const t = useSec();
  const o = 1 - ease(t, T.split - 0.15, 0.35);
  if (o <= 0.01) return null;
  return (
    <div style={{opacity: o}}>
      <div style={{position: 'absolute', left: 0, width: 1040, top: 302, textAlign: 'center', fontFamily: F.mono, fontWeight: 600, fontSize: 34, letterSpacing: '.1em', color: WH}}>{TX.head}</div>
      <div style={{position: 'absolute', left: 0, width: 1040, top: 350, textAlign: 'center', fontFamily: F.display, fontWeight: 700, fontSize: 50, letterSpacing: '-.02em', color: C.vec}}>{TX.topic}</div>
    </div>
  );
};
const Hook: React.FC = () => {
  const t = useSec();
  if (t > T.split + 0.6) return null;
  const ids = ['e', 't1', 'p1', 't2', 'p2', 't3', 'p3', 't4', 'p4', 'd'];
  return (
    <>
      <Assemble nodes={TERMS} y={930} size={TERM_S} at={Object.fromEntries(ids.map((id, k) => [id, 0.6 + Math.floor((k + 1) / 2) * 0.55]))} glow={{d: T.inf + 0.1}} o={hide(t, T.preview - 0.15, 0.3)} />
      <Mini at={T.preview + 0.1} from={T.trick - 0.1} tiles={T.three - 0.15} o={hide(t, T.split - 0.15, 0.35)} />
    </>
  );
};

/* ---------- Partialbruchzerlegung ---------- */

const PY = 770;
const PS = 76;
const den = (id: string, c1 = WH, c2 = WH, src?: string): Node[] => [a(`${id}n`, 'n', c1, {pad: 0, ...(src ? {from: `${src}n`} : {})}), a(`${id}p`, '(n+3)', c2, {pad: 0, ...(src ? {from: `${src}p`} : {})})];
const f0 = (c = WH): Node => frac('f', [a('u', '3', c)], den('d'));
const T1 = T.num; // 3 wird ersetzt
const T2 = T.num + 1.15; // in zwei Brüche
const T3 = T2 + 1.05; // gleiche Faktoren leuchten
const T4 = T3 + 0.8; // gekürzt
const glowF = (g: boolean): Node[] => [
  frac('f', [a('a', '(n+3)', g ? TQ : WH, {glow: g ? 0.8 : 0})], [a('dn', 'n', WH, {pad: 0}), a('dp', '(n+3)', g ? TQ : WH, {pad: 0, glow: g ? 0.8 : 0})]),
  a('m', '-'),
  frac('h', [a('b', 'n', g ? TQ : WH, {glow: g ? 0.8 : 0})], [a('en', 'n', g ? TQ : WH, {pad: 0, from: 'dn', glow: g ? 0.8 : 0}), a('ep', '(n+3)', WH, {pad: 0, from: 'dp'})]),
];
const PART: MState[] = [
  {at: T.split + 0.15, scale: 1.55, nodes: [f0()]},
  {at: T.two - 0.25, dur: 0.6, scale: 1.18, nodes: [f0(), a('e', '='), frac('q', [a('q1', '?', BL)], [a('q2', '?', BL)], {color: BL}), a('qm', '-'), frac('r', [a('r1', '?', YE)], [a('r2', '?', YE)], {color: YE})]},
  {at: SA(3) + 0.05, dur: 0.6, scale: 1.55, nodes: [f0(TQ)]},
  {at: T1, dur: 0.75, scale: 1.4, nodes: [frac('f', [a('a', '(n+3)', TQ), a('m', '-', TQ), a('b', 'n', TQ)], den('d'))]},
  {at: T2, dur: 0.8, nodes: glowF(false)},
  {at: T3, dur: 0.35, nodes: glowF(true)},
  {at: T4, dur: 0.6, scale: 1.45, nodes: [frac('f', [a('o1', '1', BL)], [a('dn', 'n', BL, {pad: 0})], {color: BL}), a('m', '-'), frac('h', [a('o2', '1', YE)], [a('ep', 'n+3', YE, {pad: 0})], {color: YE})]},
  {at: T.ident, dur: 0.7, scale: 0.94, nodes: [frac('l', [a('u', '3', WH, {delay: 0.4})], den('l').map((q) => ({...q, delay: 0.4}))), a('e', '=', WH, {delay: 0.5}), frac('f', [a('o1', '1', BL)], [a('dn', 'n', BL, {pad: 0})], {color: BL}), a('m', '-'), frac('h', [a('o2', '1', YE)], [a('ep', 'n+3', YE, {pad: 0})], {color: YE})]},
];
const NOTE: Node[] = [a('t', '3', TQ), a('e', '='), a('x', '(n+3)', TQ), a('m', '-', TQ), a('y', 'n', TQ)];
const NOTE_Y = 1055;
const Partial1: React.FC = () => {
  const t = useSec();
  if (t < T.split || t > T.table + 0.8) return null;
  const o = hide(t, T.table - 0.15, 0.35);
  const G = layoutState(PART[5], CX, PY, PS).atoms;
  const so = hide(t, T4, 0.25);
  const [w3, wAs, wN, wM, wN2] = T.n3;
  const nO = hide(t, T1 + 0.35, 0.4);
  const box = show(t, w3 - 0.15, 0.4) * nO;
  return (
    <>
      {box > 0.01 ? <div style={{position: 'absolute', left: CX - 405, top: NOTE_Y - 78, width: 810, height: 156, boxSizing: 'border-box', borderRadius: 32, border: `3px solid ${rgba(TQ, 0.7)}`, background: rgba(TQ, 0.08), boxShadow: `0 0 36px ${rgba(TQ, 0.18)}`, opacity: box}} /> : null}
      <Assemble nodes={NOTE} y={NOTE_Y} size={92} at={{t: w3 - 0.05, e: wAs, x: wN, m: wM, y: wN2}} glow={{t: w3, x: wN + 0.1, y: wN2}} o={nO} />
      <Frame2 at={T.ident + 0.75} out={T.table - 0.15} />
      <Morph t={t} states={PART} cx={CX} cy={PY} size={PS} o={o} />
      {[G.a, G.dp].map((q, i) => <StrikeAt key={i} x={q.x} y={q.y} w={q.w * 0.9} at={T3 + 0.3} o={so} color={RD} />)}
      {[G.b, G.en].map((q, i) => <StrikeAt key={i} x={q.x} y={q.y} w={62} at={T3 + 0.45} o={so} color={RD} />)}
    </>
  );
};
// Rahmen um die zentrale Identität
const Frame2: React.FC<{at: number; out: number}> = ({at, out}) => {
  const t = useSec();
  const o = show(t, at, 0.45) * hide(t, out, 0.35);
  if (o <= 0.01) return null;
  const L = layoutState(PART[7], CX, PY, PS);
  const w = L.width + 70;
  const g = bump(t, at, 1.1);
  return <div style={{position: 'absolute', left: CX - w / 2, top: PY - 118, width: w, height: 240, boxSizing: 'border-box', borderRadius: 30, border: `3px solid ${rgba(TQ, 0.9)}`, background: 'rgba(16,20,50,.55)', boxShadow: `0 0 ${24 + 50 * g}px ${rgba(TQ, 0.25 + 0.3 * g)}`, opacity: o, transform: `scale(${0.95 + 0.05 * o})`}} />;
};

/* ---------- Partialsumme S_N oben ---------- */

const SN_Y = TY;
const SN_X = 668;
const SnLine: React.FC = () => {
  const t = useSec();
  const o = show(t, T.series - 0.1, 0.5) * hide(t, T.coll - 0.05, 0.3);
  return <Num x={SN_X} y={SN_Y} tex={`S_N = \\displaystyle\\sum_{n=1}^{N}\\Bigl(${col(BL, '\\tfrac{1}{n}')} - ${col(YE, '\\tfrac{1}{n+3}')}\\Bigr)`} size={46} o={o} glow={0.6 * bump(t, T.series, 0.9)} />;
};

/* ---------- Was übrig bleibt, Grenzwert, Ergebnis ---------- */

const FY = 640;
const FS2 = 75;
const L2 = 170;
const lhsS: Node = a('sn', 'S_N', WH);
const lhsL: Node = a('sn', '\\lim\\limits_{N\\to\\infty} S_N', WH);
const pos: Node[] = [a('o1', '1', GN), a('p1', '+'), a('o2', tf(1, 2), GN), a('p2', '+'), a('o3', tf(1, 3), GN)];
const tail = (k: number) => tf(1, `N+${k}`);
const line2 = (z: boolean): Node[] => [1, 2, 3].flatMap((k): Node[] => [a(`m${k}`, '-', YE), a(`z${k}`, z ? '0' : tail(k), YE, {delay: z ? (k - 1) * 0.25 : 0, pad: z ? 0.55 : 0.02})]);
const SIX: Node[] = [a('e2', '='), a('x1', tf(6, 6), GN, {from: 'o1'}), a('y1', '+', WH, {from: 'p1'}), a('x2', tf(3, 6), GN, {from: 'o2'}), a('y2', '+', WH, {from: 'p2'}), a('x3', tf(2, 6), GN, {from: 'o3'})];
const FORM: MState[] = [
  {at: T.coll + 1.35, dur: 0.05, nodes: [], rows: [{nodes: [lhsS, a('e', '='), ...pos], dy: 0}, {nodes: line2(false), dy: L2}]},
  {at: T.lim - 0.15, dur: 0.6, nodes: [], rows: [{nodes: [lhsL, a('e', '='), ...pos], dy: 0}, {nodes: line2(false), dy: L2}]},
  {at: T.zero - 0.45, dur: 0.5, nodes: [], rows: [{nodes: [lhsL, a('e', '='), ...pos], dy: 0}, {nodes: line2(true), dy: L2}]},
  {at: T.gone, dur: 0.6, nodes: [], rows: [{nodes: [lhsL, a('e', '='), ...pos], dy: 60, scale: 1}]},
  {at: T.sixths, dur: 0.8, nodes: [], rows: [{nodes: [lhsL, a('e', '='), ...pos], dy: 60, scale: 1}, {nodes: SIX, dy: 60 + 185, align: ['e2', 0], scale: 1}]},
  {at: T.sum - 0.15, dur: 0.6, into: {y1: 'v', y2: 'v', x1: 'v', x2: 'v', x3: 'v'}, nodes: [], rows: [{nodes: [lhsL, a('e', '='), ...pos], dy: 60, scale: 1}, {nodes: [a('e2', '='), a('v', tf(11, 6), GN, {glow: 0.8})], dy: 60 + 185, align: ['e2', 0], scale: 1}]},
];
let fixed = false;
const fixForm = () => {
  if (fixed) return;
  fixed = true;
  const x = layoutState(FORM[3], CX, FY, FS2).atoms.e.x;
  FORM.forEach((s) => s.rows?.forEach((r) => { if (r.align) r.align = [r.align[0], x]; }));
};
// Laufendes N im Grenzwert: 10 → 100 → 1000, dann „→ ∞“
const Np = (t: number) => {
  const a0 = T.limit + 0.35;
  const step = (T.inf2 - 0.15 - a0) / 3;
  const e = ease(t, a0 + step - 0.25, 0.7) + ease(t, a0 + 2 * step - 0.25, 0.7);
  return Math.round(Math.pow(10, 1 + e));
};
const PAN_Y = 1090;
const Limit: React.FC = () => {
  const t = useSec();
  const o = show(t, T.limit + 0.2, 0.5) * hide(t, T.zero - 0.5, 0.4);
  if (o <= 0.01) return null;
  const N = Np(t);
  const inf = ease(t, T.inf2 - 0.05, 0.45);
  const xs = [452, 640, 828];
  return (
    <div style={{opacity: o}}>
      <div style={{position: 'absolute', left: 105, top: PAN_Y - 78, width: 830, height: 258, boxSizing: 'border-box', borderRadius: 28, border: '2px solid rgba(166,173,211,.32)', background: 'rgba(20,22,52,.72)'}} />
      <Num x={238} y={PAN_Y} tex={`N = ${TX.num(N)}`} size={50} o={1 - clamp(inf * 2)} />
      <Num x={238} y={PAN_Y} tex="N \to \infty" size={48} o={clamp(inf * 2 - 1)} glow={bump(t, T.inf2 + 0.1, 0.9)} />
      {xs.map((x, k) => {
        const d = N + k + 1;
        const h = Math.max(2, (720 / d) * (1 - inf));
        return (
          <React.Fragment key={k}>
            <Num x={x} y={PAN_Y} tex={tf(1, TX.num(d))} size={68} color={YE} o={1 - clamp(inf * 2)} />
            <Num x={x} y={PAN_Y} tex={tail(k + 1)} size={62} color={YE} o={clamp(inf * 2 - 1)} />
            <Num x={x} y={PAN_Y + 104} tex="\to 0" size={56} color={YE} o={clamp(inf * 2 - 1)} glow={0.5 * bump(t, T.inf2 + 0.1, 0.9)} />
            <div style={{position: 'absolute', left: x - 60, top: PAN_Y + 160 - h, width: 120, height: h, borderRadius: Math.min(10, h / 2), background: YE, boxShadow: `0 0 16px ${rgba(YE, 0.5)}`, opacity: 1 - inf}} />
            <div style={{position: 'absolute', left: x - 74, top: PAN_Y + 160, width: 148, height: 2, background: 'rgba(255,255,255,.35)', opacity: 1 - inf}} />
          </React.Fragment>
        );
      })}
    </div>
  );
};
const Collect: React.FC = () => {
  const t = useSec();
  if (t < T.coll - 0.05 || t > T.final + 0.8) return null;
  fixForm();
  const L = layoutState(FORM[0], CX, FY, FS2).atoms;
  const c = T.coll;
  const from: Record<string, Src> = {o1: {x: X_P, y: rowY(0), s: FS}, o2: {x: X_P, y: rowY(1), s: FS}, o3: {x: X_P, y: rowY(2), s: FS}, z1: {x: X_M + 14, y: rowY(5), s: FS}, z2: {x: X_M + 14, y: rowY(6), s: FS}, z3: {x: X_M + 14, y: rowY(7), s: FS}, sn: {x: 462, y: SN_Y, s: 46}, m1: {x: X_M - 62, y: rowY(5), s: FS}, m2: {x: X_M - 62, y: rowY(6), s: FS}, m3: {x: X_M - 62, y: rowY(7), s: FS}};
  const all = [lhsS, a('e', '='), ...pos, ...line2(false)] as {id: string; tex: string; color?: string}[];
  const name = show(t, T.name - 0.25, 0.9) * hide(t, T.limit - 0.05, 0.35);
  const forN = show(t, c + 1.5, 0.4) * hide(t, T.limit - 0.05, 0.35);
  const spread = easeOutExpo(clamp((t - T.name + 0.25) / 1.1));
  return (
    <>
      {t < c + 1.35
        ? all.map((q, i) => {
            const p = L[q.id];
            const s = from[q.id];
            if (s) return <FlyHold key={q.id} tex={q.tex} color={q.color ?? WH} from={s} to={{x: p.x, y: p.y, s: FS2}} at={c + (q.id === 'sn' ? 0 : i * 0.03)} />;
            return <Num key={q.id} x={p.x} y={p.y} tex={q.tex} size={FS2} color={q.color ?? WH} o={show(t, c + 0.88, 0.4)} />;
          })
        : <Morph t={t} states={FORM} cx={CX} cy={FY} size={FS2} o={hide(t, T.final, 0.35)} />}
      <Num x={CX} y={FY + 310} tex={TX.forN} size={42} color={C.vec} o={forN} />
      <Centered y={FY + 440} o={name}>
        <div style={{fontFamily: F.display, fontWeight: 800, fontSize: 56, letterSpacing: `${lerp(-0.12, 0.1, spread)}em`, marginRight: `${-lerp(-0.12, 0.1, spread)}em`, color: TQ, textShadow: `0 0 ${30 * bump(t, T.name, 1.4)}px ${TQ}, ${shadow}`}}>{TX.name}</div>
      </Centered>
    </>
  );
};
const FlyHold: React.FC<{tex: string; color: string; from: Src; to: Src; at: number}> = ({tex, color, from, to, at}) => {
  const t = useSec();
  const e = easeInOutCubic(clamp((t - at) / 0.95));
  const size = Math.max(from.s, to.s);
  return <Num x={lerp(from.x, to.x, e)} y={lerp(from.y, to.y, e)} tex={tex} size={size} color={color} k={lerp(from.s, to.s, e) / size} glow={Math.sin(Math.PI * e) * 0.5} />;
};
const Final: React.FC = () => {
  const t = useSec();
  const o = 1 - ctaOut(t);
  if (t < T.final - 0.1 || o <= 0.01) return null;
  const g = bump(t, T.box, 1.2);
  const b = show(t, T.box, 0.5);
  const q = layoutState(TASK[4], CX, TY, TS);
  const w = q.width + 96;
  return (
    <div style={{opacity: o}}>
      <div style={{position: 'absolute', left: CX - w / 2, top: FIN_Y - 172, width: w, height: 344, boxSizing: 'border-box', borderRadius: 34, border: `3px solid ${rgba(GN, 0.65 + 0.35 * g)}`, background: 'rgba(12,34,30,.42)', boxShadow: `0 0 ${24 + 60 * g}px ${rgba(GN, 0.2 + 0.35 * g)}`, opacity: b}} />
      <div style={{position: 'absolute', left: 0, top: 34, width: W, height: H}}>
        <Mini at={T.box + 0.15} from={T.box + 0.5} o={0.62 * show(t, T.box + 0.1, 0.5)} still />
      </div>
    </div>
  );
};

/* ---------- Ton ---------- */

const SFX: Sfx[] = [
  [0.02, 'click', 0.2],
  ...[1, 2, 3, 4].map((k): Sfx => [0.6 + k * 0.55, 'tick', 0.1]),
  [T.preview, 'whoosh', 0.12],
  ...[0, 1, 2].map((k): Sfx => [T.trick - 0.1 + k * 0.22, 'whoosh', 0.1]),
  [T.three - 0.1, 'click', 0.18],
  [T.split - 0.05, 'whoosh', 0.12],
  [T.two - 0.2, 'tick', 0.14],
  ...[T.n3[0], T.n3[2], T.n3[4]].map((x): Sfx => [x, 'tick', 0.12]),
  [T1 + 0.1, 'whoosh', 0.14],
  [T2 + 0.1, 'whoosh', 0.12],
  [T3 + 0.3, 'tick', 0.18],
  [T3 + 0.45, 'tick', 0.18],
  [T4 + 0.1, 'click', 0.18],
  [T.ident + 0.75, 'lock', 0.24],
  [T.series, 'tick', 0.12],
  ...Array.from({length: ROWS}, (_, k): Sfx => [rowIn(k), 'tick', 0.11]),
  [T.cancels, 'whoosh', 0.18],
  [T.cancel1, 'lock', 0.26],
  ...[5, 6, 7, 8].flatMap((m): Sfx[] => [[DRAW[m][0], 'whoosh', 0.14], [CANCEL[m], 'click', 0.18]]),
  ...[9, 10, 11, 12, 13, 14].map((m): Sfx => [CANCEL[m], 'tick', 0.13]),
  ...TAIL_AT.map((x): Sfx => [x, 'tick', 0.13]),
  [T.first3, 'accent_small', 0.14],
  [T.last3, 'accent_small', 0.12],
  [T.coll, 'whoosh', 0.18],
  [T.coll + 0.95, 'click', 0.18],
  [T.name - 0.1, 'accent', 0.12],
  [T.limit + 0.25, 'tick', 0.12],
  [T.inf2, 'whoosh', 0.12],
  ...[0, 1, 2].map((k): Sfx => [T.zero - 0.2 + k * 0.25, 'tick', 0.15]),
  [T.gone + 0.1, 'whoosh', 0.14],
  [T.only, 'accent_small', 0.14],
  [T.sixths + 0.2, 'whoosh', 0.12],
  [T.sum + 0.1, 'lock', 0.24],
  [T.box, 'lock_hi', 0.3],
  [T.cta - 0.1, 'swell', 0.26],
];

/* ---------- Komposition ---------- */

export type TELProps = {music: boolean; voice: boolean; check?: boolean};
const checkAll = () => {
  fixForm();
  const errs = checkMorphs([['Aufgabe', TASK, TY, TS], ['Zerlegung', PART, PY, PS], ['Formel', FORM, FY, FS2], ['Hook', [{at: 0, nodes: TERMS}], 930, TERM_S], ['Notiz', [{at: 0, nodes: NOTE}], NOTE_Y, 92]]);
  // jede Diagonale verbindet exakt −1/m in Zeile m−3 mit +1/m in Zeile m
  for (let m = 4; m <= 8; m++) if (slotOf(m, 0) - slotOf(m - SHIFT, 0) !== SHIFT) errs.push(`Diagonale ${m} falsch`);
  for (let m = 5; m <= 14; m++) if (CANCEL[m] < CANCEL[m - 1] - 1e-6) errs.push(`Reihenfolge ${m}: ${CANCEL[m].toFixed(2)} < ${CANCEL[m - 1].toFixed(2)}`);
  if (rowIn(ROWS - 1) + 0.5 > T.neg) errs.push('Zeilen stehen zu spät');
  if (Math.abs(scroll(T.scroll1) - SMAX) > 1e-6 || rowY(3 + 12 - SMAX) !== rowY(7)) errs.push('Rollen endet falsch');
  if (T4 + 0.6 > T.ident) errs.push(`Zerlegung endet zu spät (${(T4 + 0.6).toFixed(2)} > ${T.ident.toFixed(2)})`);
  if (T.box + 1.8 > T.cta) errs.push('Ergebnis zu kurz');
  if (errs.length) throw new Error('PRUEFUNG: ' + errs.join(' ; '));
};

const Stage: React.FC = () => {
  const t = useSec();
  return (
    <>
      <Hook />
      <Partial1 />
      <SnLine />
      <Table />
      <Limit />
      <Collect />
      <Final />
      <Morph t={t} states={TASK} cx={CX} cy={TY} size={TS} o={1 - ctaOut(t)} />
    </>
  );
};
export const VideoTEL: React.FC<TELProps> = ({music, voice, check}) => {
  useTexFonts();
  const ready = useTexReady();
  const t = useSec();
  if (ready) fixForm();
  if (ready && check) checkAll();
  const fl = Math.max(bump(t, T.cancel1, 0.4) * 0.5, bump(t, T.box, 0.45) * 0.8);
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Backdrop gx={540} gy={820} strength={0.85} />
      <GridBg />
      <HeadBig />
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
