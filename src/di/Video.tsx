// Klausurvideo „DI-Methode: ∫ x³·e^{2x} dx“ (Mathe 1). Eine Bühne: Aufgabe oben, DI-Tabelle in der Mitte, Lösung darunter.
// Jede Tabellenzelle ist ein eigener Morph (Ableiten bzw. Integrieren sichtbar), die Diagonalen verbinden D (Zeile k)
// mit I (Zeile k + 1), die Faktoren wandern als Kopien in die Lösung. Farben: Blau = Polynom/D, Gelb = e^{2x}/I,
// Grün/Rot = Vorzeichen, Türkis nur für die Diagonalen, Weiß = alles andere. Mathematik mit Assertions in integral.ts.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import 'katex/dist/katex.min.css';
import {C, H, W} from '../theme';
import {F, useTexFonts} from '../fonts';
import {bump, clamp, easeInOutCubic, easeOutExpo, lerp, prog, sec, springOS} from '../math';
import {Backdrop, Grain, Tex, useSec} from '../ui';
import {MUSIC, SUBTITLES, T, VOICE, VOICE_PIECES} from './timeline';
import {Atom, frac, hide, layoutState, MState, Morph, Node, Row, shadow, show, useTexReady} from './kit';
import {ease} from './common';
import './integral';

/* ---------- Farben, Maße ---------- */

const BL = '#55ADFF'; // Polynom, Differenzieren
const YE = C.eig; // Exponentialfunktion, Integrieren
const GN = '#7BEA9C'; // Plus
const RD = '#FF6B6B'; // Minus
const TQ = '#2FF3EE'; // nur die Diagonalen
const WH = C.txt;
const bl = (s: string) => `\\textcolor{${BL}}{${s}}`;
const ye = (s: string) => `\\textcolor{${YE}}{${s}}`;

const XS = 228; // Spalte Vorzeichen
const XD = 400; // Spalte D
const XI = 710; // Spalte I
const FX0 = 130; // Tabellenrahmen
const FX1 = 910;
const FY0 = 418;
const FY1 = 1060;
const HEAD_Y = 457;
const ROW_Y = [553, 663, 773, 883, 993];
const CS = 60; // Schriftgröße der Zellen
const INT_Y = 352; // Aufgabe oben
const INT_S = 64;
const SY = 1175; // Lösungsbereich
const SS = 56;
const LINE_A = 1130;
const LINE_B = 1234;
const RES_INT_Y = 690; // Ergebnis: Integral und Ergebniszeile
const RES_Y = 845;

const a = (id: string, tex: string, color: string = WH, extra: Partial<Atom> = {}): Atom => ({id, tex, color, ...extra});
const tf = (n: string | number, d: string | number) => `\\tfrac{${n}}{${d}}`;
const E2 = 'e^{2x}';
const SIGN = [1, -1, 1, -1, 1];
const sTex = (k: number) => (SIGN[k] > 0 ? '+' : '-');
const sCol = (k: number) => (SIGN[k] > 0 ? GN : RD);

// Tabelle blendet aus, wenn das Ergebnis drankommt (nach oben, kleiner)
const tableOut = (t: number) => ease(t, T.kuerz - 0.25, 0.75);
const ctaOut = (t: number) => ease(t, T.cta - 0.5, 0.35);

/* ---------- Hook ---------- */

const HOOK: {tex: string; y: number; at: number; size: number; x: number}[] = [
  {tex: `\\textstyle\\int u\\cdot v'\\,dx = u\\cdot v - \\int u'\\cdot v\\,dx`, x: 520, y: 770, at: 0.7, size: 38},
  {tex: `\\textstyle\\int ${bl('x^3')}\\,${ye(E2)}\\,dx = ${bl('x^3')}\\cdot${ye(tf(1, 2) + E2)} - \\int ${bl('3x^2')}\\cdot${ye(tf(1, 2) + E2)}\\,dx`, x: 520, y: 880, at: 1.6, size: 39.5},
  {tex: `\\textstyle\\int ${bl('3x^2')}\\cdot${ye(tf(1, 2) + E2)}\\,dx = ${bl('3x^2')}\\cdot${ye(tf(1, 4) + E2)} - \\int ${bl('6x')}\\cdot${ye(tf(1, 4) + E2)}\\,dx`, x: 520, y: 990, at: T.dreimal - 0.7, size: 37},
  {tex: `\\textstyle\\int ${bl('6x')}\\cdot${ye(tf(1, 4) + E2)}\\,dx = ${bl('6x')}\\cdot${ye(tf(1, 8) + E2)} - \\int ${bl('6')}\\cdot${ye(tf(1, 8) + E2)}\\,dx`, x: 520, y: 1100, at: T.dreimal + 0.2, size: 37},
  {tex: `\\textstyle\\int ${bl('6')}\\cdot${ye(tf(1, 8) + E2)}\\,dx = \\;\\dots`, x: 520, y: 1210, at: T.dreimal + 1.05, size: 37},
];

const Hook: React.FC = () => {
  const t = useSec();
  const k = ease(t, T.trick - 0.05, 0.6);
  if (k >= 1) return null;
  return (
    <>
      <div style={{position: 'absolute', left: 0, width: 1040, top: 318, textAlign: 'center', fontFamily: F.mono, fontWeight: 600, fontSize: 34, letterSpacing: '.1em', color: WH, opacity: 1 - clamp(k * 2.5)}}>CALCULUS EXAM PROBLEM</div>
      <div style={{position: 'absolute', left: 0, width: 1040, top: 372, textAlign: 'center', fontFamily: F.display, fontWeight: 700, fontSize: 48, letterSpacing: '-.02em', color: C.vec, opacity: 1 - clamp(k * 2.5)}}>Integration by parts</div>
      {HOOK.map((h, i) => {
        const p = easeInOutCubic(clamp((t - h.at) / 0.75));
        if (p <= 0) return null;
        // Zeile wird beim „Trick“ zur Trennlinie der Tabelle zusammengedrückt
        const kk = ease(t, T.trick - 0.05 + i * 0.03, 0.45);
        const y = lerp(h.y, i === 0 ? 502 : (ROW_Y[i - 1] + ROW_Y[i]) / 2, kk);
        return (
          <div key={i} style={{position: 'absolute', left: h.x, top: y, transform: `translate(-50%, -50%) scale(${1 - 0.12 * kk}, ${1 - 0.94 * kk})`, opacity: (i === 0 ? 0.72 : 1) * (1 - clamp(kk * 1.6 - 0.6)), whiteSpace: 'nowrap', clipPath: `inset(-20px ${(1 - p) * 100}% -20px 0)`}}>
            <Tex tex={h.tex} size={h.size} style={{color: WH}} />
          </div>
        );
      })}
    </>
  );
};

/* ---------- Aufgabe (bleibt sichtbar) ---------- */

const intNodes = (g3 = 0, gE = 0): Node[] => [a('int', '\\textstyle\\int', WH), a('x3', 'x^3', BL, {glow: g3}), a('dot', '\\cdot'), a('ex', E2, YE, {glow: gE}), a('dx', '\\,dx')];
const INTEGRAL: MState[] = [
  {at: -1, nodes: [], rows: [{dy: 575 - INT_Y, cx: 520, scale: 2.05, nodes: intNodes()}]},
  {at: T.trick - 0.05, dur: 0.6, nodes: [], rows: [{dy: 0, cx: 520, nodes: intNodes()}]},
  {at: T.poly - 0.15, dur: 0.3, nodes: [], rows: [{dy: 0, cx: 520, nodes: intNodes(1, 0)}]},
  {at: T.expo - 0.15, dur: 0.3, nodes: [], rows: [{dy: 0, cx: 520, nodes: intNodes(0, 1)}]},
  {at: T.expo + 1.2, dur: 0.5, nodes: [], rows: [{dy: 0, cx: 520, nodes: intNodes()}]},
  {at: T.kuerz - 0.1, dur: 0.9, nodes: [], rows: [{dy: RES_INT_Y - INT_Y, cx: 520, scale: 1.08, nodes: [...intNodes(), a('eq', '=')]}]},
];
const Integral: React.FC = () => {
  const t = useSec();
  return <Morph t={t} states={INTEGRAL} cx={520} cy={INT_Y} size={INT_S} o={1 - ctaOut(t)} />;
};

/* ---------- Tabelle: Rahmen, Kopf, Platzhalter ---------- */

const TableFrame: React.FC<{t: number}> = ({t}) => {
  const p = show(t, T.trick + 0.3, 0.6);
  if (p <= 0) return null;
  const ph = show(t, T.trick + 0.3, 0.5) * hide(t, T.di + 0.7, 0.5);
  const head = (x: number, at0: number, ch: string, color: string) => {
    const k = springOS(clamp((t - at0) / 0.55));
    return k <= 0 ? null : (
      <div style={{position: 'absolute', left: x, top: HEAD_Y, transform: `translate(-50%, -50%) scale(${0.5 + 0.5 * k})`, opacity: clamp(k * 1.5) * (ch === 'D' ? 1 - 0.85 * ease(t, T.poly + 0.1, 0.25) * (1 - ease(t, T.poly + 0.62, 0.3)) : 1), fontFamily: F.display, fontWeight: 800, fontSize: 52, lineHeight: 1, color, textShadow: `0 0 ${24 * bump(t, at0 + 0.1, 1.4)}px ${color}, ${shadow}`}}>{ch}</div>
    );
  };
  const word = (x: number, at0: number, out: number, s: string, color: string) => {
    const k = show(t, at0, 0.45) * hide(t, out, 0.3);
    return k <= 0.01 ? null : (
      <div style={{position: 'absolute', left: x, top: ROW_Y[0], transform: `translate(-50%, -50%) translateY(${(1 - k) * -26}px)`, opacity: k, fontFamily: F.display, fontWeight: 700, fontSize: 38, letterSpacing: '-.01em', color, whiteSpace: 'nowrap'}}>{s}</div>
    );
  };
  return (
    <>
      <div style={{position: 'absolute', left: FX0, top: FY0, width: FX1 - FX0, height: FY1 - FY0, boxSizing: 'border-box', borderRadius: 26, border: '1.5px solid rgba(255,255,255,.18)', background: 'linear-gradient(180deg, rgba(20,22,52,.9), rgba(10,11,32,.86))', boxShadow: '0 30px 90px rgba(0,0,0,.35)', opacity: p, transform: `scale(${0.96 + 0.04 * p})`}} />
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: p}}>
        <line x1={FX0 + 24} x2={FX0 + 24 + (FX1 - FX0 - 48) * p} y1={502} y2={502} stroke="#fff" strokeOpacity={0.3} strokeWidth={2} />
        {[0, 1, 2, 3].map((k) => (
          <line key={k} x1={FX0 + 24} x2={FX0 + 24 + (FX1 - FX0 - 48) * p} y1={(ROW_Y[k] + ROW_Y[k + 1]) / 2} y2={(ROW_Y[k] + ROW_Y[k + 1]) / 2} stroke="#fff" strokeOpacity={0.08} strokeWidth={1.5} />
        ))}
        {ph > 0.01
          ? ROW_Y.map((y, k) => (
              <g key={k} opacity={ph}>
                <rect x={XD - 38} y={y - 9} width={76} height={18} rx={9} fill={BL} opacity={0.55} />
                <rect x={XI - 52} y={y - 9} width={104} height={18} rx={9} fill={YE} opacity={0.55} />
              </g>
            ))
          : null}
      </svg>
      {head(XD, T.di - 0.05, 'D', BL)}
      {head(XI, T.di + 0.2, 'I', YE)}
      {word(XD, T.diff - 0.1, T.poly - 0.35, 'Differentiate', BL)}
      {word(XI, T.integ - 0.1, T.poly - 0.2, 'Integrate', YE)}
    </>
  );
};

/* ---------- Fokus auf den gerade berechneten Term ---------- */

const TERMS = T.terms;
const focus = (t: number) =>
  TERMS.map((m, k) => ease(t, m.s - 0.4, 0.35) * (1 - ease(t, (k < 3 ? TERMS[k + 1].s - 0.4 : T.alle - 0.25), 0.35)));
// Deckkraft und Leuchten einer Zelle: col 0 = Vorzeichen, 1 = D, 2 = I
const cellFx = (t: number, col: number, row: number) => {
  const f = focus(t);
  const k = col === 2 ? row - 1 : row;
  const mine = k >= 0 && k < 4 ? f[k] : 0;
  const any = Math.min(1, f.reduce((x, y) => x + y, 0));
  const start = k >= 0 && k < 4 ? [TERMS[k].s, TERMS[k].d, TERMS[k].i][col] : 0;
  const glow = mine * ease(t, start - 0.2, 0.3);
  return {o: 1 - 0.74 * Math.max(0, any - mine), glow};
};

const Cell: React.FC<{x: number; y: number; o: number; glow: number; color: string; children: React.ReactNode}> = ({x, y, o, glow, color, children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity: o, transformOrigin: `${x}px ${y}px`, transform: glow > 0.01 ? `scale(${1 + 0.13 * glow})` : undefined, filter: glow > 0.02 ? `drop-shadow(0 0 ${14 * glow}px ${color})` : undefined}}>{children}</div>
);

/* ---------- Spalte D ---------- */

const row = (nodes: Node[], k: number, base: number, scale?: number): Row => ({nodes, dy: ROW_Y[k] - ROW_Y[base], cx: XD, scale});
const ups = (n: number | string) => a('u', `{}^{${n}}`, BL, {pad: 0});
let _d: MState[][] | null = null;
const dStates = () => {
  if (_d) return _d;
  const L = layoutState(INTEGRAL[1], 520, INT_Y, INT_S).atoms;
  _d = [
    // x³ gleitet aus dem Integral in die erste Zeile
    [
      {at: T.poly - 0.12, dur: 0.01, nodes: [], rows: [{nodes: [a('x', 'x^3', BL)], dy: INT_Y - ROW_Y[0], align: ['x', L.x3.x], scale: INT_S / CS}]},
      {at: T.poly + 0.1, dur: 0.85, nodes: [], rows: [row([a('x', 'x^3', BL)], 0, 0)]},
    ],
    // x³ → 3x²: Kopie gleitet nach unten, dann wandert der Exponent nach vorn und sinkt um eins
    [
      {at: T.d1 - 0.97, dur: 0.01, nodes: [], rows: [row([a('x', 'x', BL), ups(3)], 0, 1)]},
      {at: T.d1 - 0.95, dur: 0.45, nodes: [], rows: [row([a('x', 'x', BL), ups(3)], 1, 1)]},
      {at: T.d1 - 0.35, dur: 0.65, nodes: [], rows: [row([a('c', '3', BL, {from: 'u', arc: 52}), a('x', 'x', BL), ups(2)], 1, 1)]},
    ],
    // 3x² → 2·3x → 6x
    [
      {at: T.d2 - 0.89, dur: 0.01, nodes: [], rows: [row([a('c', '3', BL), a('x', 'x', BL), ups(2)], 1, 2)]},
      {at: T.d2 - 0.87, dur: 0.4, nodes: [], rows: [row([a('c', '3', BL), a('x', 'x', BL), ups(2)], 2, 2)]},
      {at: T.d2 - 0.42, dur: 0.5, nodes: [], rows: [row([a('n', '2', BL, {from: 'u', arc: 52}), a('m', '\\cdot', BL, {delay: 0.35}), a('c', '3', BL), a('x', 'x', BL)], 2, 2)]},
      {at: T.d2 + 0.18, dur: 0.35, nodes: [], into: {n: 'c', m: 'c'}, rows: [row([a('c', '6', BL), a('x', 'x', BL)], 2, 2)]},
    ],
    // 6x → 6·1 → 6
    [
      {at: T.d3 - 0.86, dur: 0.01, nodes: [], rows: [row([a('c', '6', BL), a('x', 'x', BL)], 2, 3)]},
      {at: T.d3 - 0.84, dur: 0.4, nodes: [], rows: [row([a('c', '6', BL), a('x', 'x', BL)], 3, 3)]},
      {at: T.d3 - 0.4, dur: 0.4, nodes: [], rows: [row([a('c', '6', BL), a('m', '\\cdot', BL), a('x', '1', BL)], 3, 3)]},
      {at: T.d3 + 0.15, dur: 0.35, nodes: [], into: {m: 'c', x: 'c'}, rows: [row([a('c', '6', BL)], 3, 3)]},
    ],
    // 6 → 0
    [
      {at: T.d4 - 0.82, dur: 0.01, nodes: [], rows: [row([a('c', '6', BL)], 3, 4)]},
      {at: T.d4 - 0.8, dur: 0.4, nodes: [], rows: [row([a('c', '6', BL)], 4, 4)]},
      {at: T.d4 - 0.2, dur: 0.4, nodes: [], rows: [row([a('c', '0', BL)], 4, 4)]},
    ],
  ];
  return _d;
};

/* ---------- Spalte I ---------- */

const WORK_S = 66;
const workNodes = (full: boolean): Node[] => [
  a('int', '\\textstyle\\int'),
  a('e', 'e', YE, {pad: 0}),
  a('p', '{}^{2}', full ? WH : YE, {pad: 0, glow: full ? 1 : 0}),
  a('q', '{}^{x}', YE, {pad: 0}),
  a('dx', '\\,dx'),
  ...(full ? [a('eq', '='), a('h', tf(1, 2), WH, {from: 'p', arc: 40, glow: 1, delay: 0.15}), a('E', E2, YE, {delay: 0.1}), a('pl', '+', WH, {delay: 0.55}), a('C', 'C', WH, {delay: 0.55})] : []),
];
const FLY1 = T.halb + 1.15; // ½ e^{2x} gleitet in die Tabelle
const WORK: MState[] = [
  {at: T.stammE - 0.3, nodes: workNodes(false)},
  {at: T.halb - 0.35, dur: 0.6, nodes: workNodes(true)},
];
const rowI = (nodes: Node[], k: number, base: number): Row => ({nodes, dy: ROW_Y[k] - ROW_Y[base], cx: XI});
const I_AT = [0, 0, T.i2, T.i3, T.i4];
let _i: MState[][] | null = null;
const iStates = () => {
  if (_i) return _i;
  const L = layoutState(INTEGRAL[1], 520, INT_Y, INT_S).atoms;
  const w = layoutState(WORK[1], 520, SY, WORK_S).atoms;
  const cell = (k: number): Node[] => [...(k > 0 ? [a('h', tf(1, 2 ** k), YE)] : []), a('E', E2, YE)];
  // Kopie gleitet nach unten, davor erscheint ½ ·, dann werden die Brüche multipliziert
  const LEAD = [0, 0, 0.87, 0.62, 0.87];
  const step = (k: number): MState[] => [
    {at: I_AT[k] - LEAD[k] - 0.02, dur: 0.01, nodes: [], rows: [rowI(cell(k - 1), k - 1, k)]},
    {at: I_AT[k] - LEAD[k], dur: 0.4, nodes: [], rows: [rowI(cell(k - 1), k, k)]},
    {at: I_AT[k] - LEAD[k] + 0.4, dur: 0.35, nodes: [], rows: [{...rowI([a('m', tf(1, 2), WH), a('d', '\\cdot', WH), ...cell(k - 1)], k, k), cx: XI - 40}]},
    {at: I_AT[k] + 0.18, dur: 0.35, nodes: [], into: {m: 'h', d: 'h'}, rows: [rowI(cell(k), k, k)]},
  ];
  _i = [
    [
      {at: T.expo - 0.12, dur: 0.01, nodes: [], rows: [{nodes: [a('E', E2, YE)], dy: INT_Y - ROW_Y[0], align: ['E', L.ex.x], scale: INT_S / CS}]},
      {at: T.expo + 0.1, dur: 0.85, nodes: [], rows: [rowI(cell(0), 0, 0)]},
    ],
    [
      {at: FLY1 - 0.12, dur: 0.01, nodes: [], rows: [{nodes: [a('h', tf(1, 2), WH), a('E', E2, YE)], dy: SY - ROW_Y[1], align: ['h', w.h.x], scale: WORK_S / CS}]},
      {at: FLY1, dur: 0.85, nodes: [], rows: [rowI(cell(1), 1, 1)]},
    ],
    step(2),
    step(3),
    step(4),
  ];
  return _i;
};

/* ---------- kleine Schritt-Pfeile neben den Spalten ---------- */

const STEP_D = [T.d1 - 0.95, T.d2 - 0.87, T.d3 - 0.84, T.d4 - 0.8];
const STEP_I = [FLY1 + 0.25, I_AT[2] - 0.87, I_AT[3] - 0.62, I_AT[4] - 0.87];
const StepArrows: React.FC<{t: number}> = ({t}) => {
  const out = hide(t, T.plus - 1.2, 0.5);
  if (out <= 0.01) return null;
  const one = (key: string, x: number, dir: number, k: number, at0: number, color: string, label?: string) => {
    const p = ease(t, at0, 0.5);
    if (p <= 0) return null;
    const y0 = ROW_Y[k] + 16;
    const y1 = ROW_Y[k + 1] - 16;
    const d = `M ${x} ${y0} C ${x + dir * 34} ${y0 + 20}, ${x + dir * 34} ${y1 - 20}, ${x} ${y1}`;
    return (
      <g key={key} opacity={out * 0.9}>
        <path d={d} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} />
        <path d={`M ${x + dir * 17} ${y1 - 17} L ${x} ${y1} L ${x + dir * 20} ${y1 + 5}`} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={clamp(p * 5 - 4)} />
      </g>
    );
  };
  return (
    <>
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        {STEP_D.map((s, k) => one(`d${k}`, 316, -1, k, s, BL))}
        {STEP_I.map((s, k) => one(`i${k}`, 806, 1, k, s, YE))}
      </svg>
      {STEP_I.map((s, k) => {
        const p = show(t, s + 0.1, 0.4) * out;
        return p <= 0.01 ? null : (
          <div key={k} style={{position: 'absolute', left: 868, top: (ROW_Y[k] + ROW_Y[k + 1]) / 2, transform: 'translate(-50%, -50%)', opacity: p}}>
            <Tex tex={`\\cdot\\,${tf(1, 2)}`} size={42} style={{color: WH}} />
          </div>
        );
      })}
    </>
  );
};

/* ---------- Diagonalen ---------- */

const AX0 = XD + 74;
const AX1 = XI - 92;
const ALLE = T.alle;
const Diagonals: React.FC<{t: number}> = ({t}) => {
  const f = focus(t);
  return (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
      {[0, 1, 2, 3].map((k) => {
        const x0 = AX0;
        const y0 = ROW_Y[k] + 8;
        const x1 = AX1;
        const y1 = ROW_Y[k + 1] - 6;
        const hook = ease(t, T.trick + 0.5 + k * 0.13, 0.45) * hide(t, T.di + 0.6, 0.5);
        const guide = ease(t, T.diag - 0.1 + k * 0.22, 0.5);
        const draw = ease(t, TERMS[k].i - 0.55, 0.55);
        const end = ease(t, ALLE + k * 0.12, 0.4);
        const strong = Math.max(hook, draw * Math.max(f[k], 0.38 * (1 - end), end));
        const line = (p: number, o: number, bright: boolean, key: string) => {
          if (p <= 0.001 || o <= 0.01) return null;
          const hx = lerp(x0, x1, p);
          const hy = lerp(y0, y1, p);
          const L = Math.hypot(x1 - x0, y1 - y0);
          const ux = (x1 - x0) / L;
          const uy = (y1 - y0) / L;
          const s = 24;
          const head = `${hx},${hy} ${hx - ux * s - uy * s * 0.52},${hy - uy * s + ux * s * 0.52} ${hx - ux * s + uy * s * 0.52},${hy - uy * s - ux * s * 0.52}`;
          const bx = hx - ux * s * 0.8;
          const by = hy - uy * s * 0.8;
          return (
            <g key={key} opacity={o}>
              {bright ? <line x1={x0} y1={y0} x2={bx} y2={by} stroke={TQ} strokeWidth={22} strokeLinecap="round" opacity={0.13} /> : null}
              {bright ? <line x1={x0} y1={y0} x2={bx} y2={by} stroke={TQ} strokeWidth={13} strokeLinecap="round" opacity={0.22} /> : null}
              <line x1={x0} y1={y0} x2={bx} y2={by} stroke={TQ} strokeWidth={bright ? 6.5 : 4} strokeLinecap="round" strokeDasharray={bright ? undefined : '3 13'} />
              <polygon points={head} fill={TQ} opacity={clamp(p * 6 - 0.6)} />
            </g>
          );
        };
        return (
          <g key={k}>
            {line(guide, 0.42 * (1 - draw) * (guide > 0 ? 1 : 0), false, 'g')}
            {line(Math.max(hook > 0 && t < T.di + 1.2 ? ease(t, T.trick + 0.5 + k * 0.13, 0.45) : 0, draw), strong, true, 's')}
          </g>
        );
      })}
    </svg>
  );
};

/* ---------- Vorzeichen ---------- */

const S_AT = [T.plus - 0.05, ...[0, 1, 2, 3].map((k) => T.wechsel - 0.1 + k * 0.36)];
const Signs: React.FC<{t: number}> = ({t}) => (
  <>
    {ROW_Y.map((y, k) => {
      const p = springOS(clamp((t - S_AT[k]) / 0.5));
      if (p <= 0) return null;
      const fx = cellFx(t, 0, k);
      const g = Math.max(fx.glow, bump(t, S_AT[k], 0.8), bump(t, T.vorz + 0.2 + k * 0.12, 0.8));
      const c = sCol(k);
      return (
        <div key={k} style={{position: 'absolute', left: XS, top: y, width: 66, height: 66, marginLeft: -33, marginTop: -33, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', background: `${c}${g > 0.3 ? '38' : '1f'}`, border: `2px solid ${c}${g > 0.3 ? 'cc' : '66'}`, boxShadow: g > 0.02 ? `0 0 ${26 * g}px ${c}88` : undefined, opacity: fx.o * clamp(p * 1.5), transform: `scale(${(0.5 + 0.5 * p) * (1 + 0.12 * fx.glow)})`}}>
          <svg width={34} height={34} viewBox="-17 -17 34 34">
            <line x1={-13} x2={13} y1={0} y2={0} stroke={c} strokeWidth={5.5} strokeLinecap="round" />
            {SIGN[k] > 0 ? <line x1={0} x2={0} y1={-13} y2={13} stroke={c} strokeWidth={5.5} strokeLinecap="round" /> : null}
          </svg>
        </div>
      );
    })}
  </>
);

/* ---------- Tabelle gesamt ---------- */

const Table: React.FC = () => {
  const t = useSec();
  const out = tableOut(t);
  if (t < T.trick || out >= 1) return null;
  const ring = show(t, T.d4 + 0.05, 0.4) * hide(t, T.rechts + 0.3, 0.5);
  const rp = bump(t, T.d4 + 0.05, 1.1);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transformOrigin: '520px 420px', transform: `translateY(${-190 * out}px) scale(${1 - 0.5 * out})`, opacity: 1 - clamp(out * 1.35)}}>
      <TableFrame t={t} />
      <StepArrows t={t} />
      <Diagonals t={t} />
      {ring > 0.01 ? <div style={{position: 'absolute', left: XD - 42, top: ROW_Y[4] - 42, width: 84, height: 84, boxSizing: 'border-box', borderRadius: 42, border: `4px solid ${BL}`, opacity: ring, transform: `scale(${1.25 - 0.25 * ring + 0.12 * rp})`, boxShadow: `0 0 ${20 + 40 * rp}px ${BL}`}} /> : null}
      <Signs t={t} />
      {dStates().map((st, k) => {
        const fx = cellFx(t, 1, k);
        return (
          <Cell key={`d${k}`} x={XD} y={ROW_Y[k]} o={fx.o} glow={fx.glow} color={BL}>
            <Morph t={t} states={st} cx={XD} cy={ROW_Y[k]} size={CS} />
          </Cell>
        );
      })}
      {iStates().map((st, k) => {
        const fx = cellFx(t, 2, k);
        return (
          <Cell key={`i${k}`} x={XI} y={ROW_Y[k]} o={fx.o} glow={fx.glow} color={YE}>
            <Morph t={t} states={st} cx={XI} cy={ROW_Y[k]} size={CS} />
          </Cell>
        );
      })}
    </div>
  );
};

/* ---------- Lösungsbereich und Ergebnis: ein Morph ---------- */

const POLY: {n?: string; x?: string}[] = [{x: 'x^3'}, {n: '3', x: 'x^2'}, {n: '6', x: 'x'}, {n: '6'}];
const COEF: [string, string][] = [['1', '2'], ['3', '4'], ['6', '8'], ['6', '16']]; // wie multipliziert
const KURZ: [string, string][] = [['1', '2'], ['3', '4'], ['3', '4'], ['3', '8']]; // gekürzt
const sg = (k: number, extra: Partial<Atom> = {}) => a(`s${k}`, sTex(k), sCol(k), {pad: 0.17, ...extra});
const prodL = (k: number, fly = false): Node[] => {
  const m = TERMS[k];
  const dD = fly ? m.d - m.s + 0.05 : 0;
  const dI = fly ? m.i - m.s + 0.05 : 0;
  return [
    ...(POLY[k].n ? [a(`n${k}`, POLY[k].n!, BL, {delay: dD, arcX: fly ? 105 : 0})] : []),
    ...(POLY[k].x ? [a(`x${k}`, POLY[k].x!, BL, {delay: dD, arcX: fly ? 105 : 0})] : []),
    a(`m${k}`, '\\cdot', WH, {delay: dI + 0.1}),
    a(`h${k}`, tf(1, 2 ** (k + 1)), YE, {delay: dI, arcX: fly ? 192 : 0}),
    a(`E${k}`, E2, YE, {delay: dI, arcX: fly ? 192 : 0}),
  ];
};
const termNodes = (k: number, coef: [string, string][] = COEF, gC = 0, gE = 0): Node[] => [
  a(`h${k}`, tf(...coef[k]), WH, {glow: gC}),
  ...(POLY[k].x ? [a(`x${k}`, POLY[k].x!, BL)] : []),
  a(`E${k}`, E2, YE, {glow: gE, arc: k < 2 ? 85 : -85}),
];
const cellRows = (k: number, o: number): Row[] => {
  const scale = CS / SS;
  const d: Node[] = [...(POLY[k].n ? [a(`n${k}`, POLY[k].n!, BL, {o})] : []), ...(POLY[k].x ? [a(`x${k}`, POLY[k].x!, BL, {o})] : [])];
  return [
    {nodes: [sg(k, {o})], dy: ROW_Y[k] - SY, cx: XS, scale},
    {nodes: d, dy: ROW_Y[k] - SY, cx: XD, scale},
    {nodes: [a(`h${k}`, tf(1, 2 ** (k + 1)), YE, {o}), a(`E${k}`, E2, YE, {o})], dy: ROW_Y[k + 1] - SY, cx: XI, scale},
  ];
};
const lines = (n: number, last: 'done' | 'prod' | 'fly'): Row[] => {
  const part = (k: number): Node[] => {
    if (k >= n) return [];
    const cur = k === n - 1 && last !== 'done';
    const sign = k > 0 || cur ? [sg(k, {arcX: cur && last === 'fly' ? -110 : 0})] : [];
    return [...sign, ...(cur ? prodL(k, last === 'fly') : termNodes(k))];
  };
  const A = [...part(0), ...part(1)];
  const B = [...part(2), ...part(3)];
  return [...(A.length ? [{nodes: A, dy: LINE_A - SY, cx: 520}] : []), ...(B.length ? [{nodes: B, dy: LINE_B - SY, cx: 520}] : [])];
};
const KS = 1.14;
const twoLines = (coef: [string, string][], gC = 0, gE = 0): Row[] => [
  {dy: RES_Y - SY, cx: 520, scale: KS, nodes: [...termNodes(0, coef, 0, gE), sg(1), ...termNodes(1, coef, 0, gE)]},
  {dy: RES_Y + 122 - SY, cx: 520, scale: KS, nodes: [sg(2), ...termNodes(2, coef, gC, gE), sg(3), ...termNodes(3, coef, gC, gE)]},
];
const fr = (k: number): Node => frac(`f${k}`, [...(KURZ[k][0] !== '1' || !POLY[k].x ? [a(`N${k}`, KURZ[k][0], WH, {from: `h${k}`})] : []), ...(POLY[k].x ? [a(`x${k}`, POLY[k].x!, BL)] : [])], [a(`d${k}`, KURZ[k][1], WH, {from: `h${k}`})]);
const T_AUS = T.ausk - 0.3;
const T_FRAC = T.ausk + 0.78;
const T_C = T.konst + 0.25;
const final = (withC: boolean): Row[] => [
  {
    dy: RES_Y - SY,
    cx: 520,
    scale: 0.9,
    nodes: [a('E0', E2, YE), a('lp', '\\Big('), fr(0), sg(1), fr(1), sg(2), fr(2), sg(3), fr(3), a('rp', '\\Big)'), ...(withC ? [a('pC', '+', WH, {glow: 0.6}), a('CC', 'C', WH, {glow: 1})] : [])],
  },
];

const SOL: MState[] = (() => {
  const out: MState[] = [];
  TERMS.forEach((m, k) => {
    const into: Record<string, string> = {};
    if (POLY[k].n) into[`n${k}`] = `h${k}`;
    into[`m${k}`] = `h${k}`;
    const before = k > 0 ? lines(k, 'done') : [];
    out.push({at: m.s - 0.35, dur: 0.01, nodes: [], rows: [...before, ...cellRows(k, 0)]});
    out.push({at: m.s - 0.1, dur: 0.01, nodes: [], rows: [...before, ...cellRows(k, 0.95)]});
    out.push({at: m.s - 0.05, dur: 0.8, nodes: [], rows: lines(k + 1, 'fly')});
    out.push({at: m.e - 0.25, dur: 0.6, nodes: [], into, rows: lines(k + 1, 'done')});
  });
  out.push({at: T.kuerz - 0.1, dur: 0.9, nodes: [], rows: twoLines(COEF)});
  out.push({at: T.kuerz + 1.35, dur: 0.5, nodes: [], rows: twoLines(KURZ, 1)});
  out.push({at: T.aus - 0.05, dur: 0.35, nodes: [], rows: twoLines(KURZ, 0, 1)});
  out.push({
    at: T_AUS,
    dur: 0.62,
    nodes: [],
    into: {E1: 'E0', E2: 'E0', E3: 'E0'},
    rows: [
      {
        dy: RES_Y - SY,
        cx: 520,
        scale: 0.99,
        nodes: [a('E0', E2, YE, {glow: 0.7, arc: 85}), a('lp', '\\big(', WH, {delay: 0.68}), ...[0, 1, 2, 3].flatMap((k): Node[] => [...(k ? [sg(k, {delay: 0.32})] : []), a(`h${k}`, tf(...KURZ[k]), WH, {delay: 0.32}), ...(POLY[k].x ? [a(`x${k}`, POLY[k].x!, BL, {delay: 0.32})] : [])]), a('rp', '\\big)', WH, {delay: 0.68})],
      },
    ],
  });
  out.push({at: T_FRAC, dur: 0.55, nodes: [], rows: final(false)});
  out.push({at: T_C, dur: 0.5, nodes: [], rows: final(true)});
  return out;
})();

const Text: React.FC<{y: number; from: number; to: number; color?: string; size?: number; children: React.ReactNode}> = ({y, from, to, color = C.vec, size = 32, children}) => {
  const t = useSec();
  const o = show(t, from, 0.45) * hide(t, to, 0.3);
  return o <= 0.01 ? null : (
    <div style={{position: 'absolute', left: 100, width: 840, top: y, transform: `translateY(-50%) translateY(${(1 - o) * 10}px)`, textAlign: 'center', opacity: o, fontFamily: F.body, fontWeight: 500, fontSize: size, lineHeight: 1.35, color}}>{children}</div>
  );
};
const TexAt: React.FC<{x?: number; y: number; tex: string; from: number; to: number; size: number; color?: string}> = ({x = 520, y, tex, from, to, size, color = WH}) => {
  const t = useSec();
  const o = show(t, from, 0.45) * hide(t, to, 0.3);
  return o <= 0.01 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) translateY(${(1 - o) * 10}px)`, opacity: o, whiteSpace: 'nowrap'}}>
      <Tex tex={tex} size={size} style={{color}} />
    </div>
  );
};

// grüner Rahmen, liegt hinter Integral und Ergebniszeile
const ResultFrame: React.FC = () => {
  const t = useSec();
  const box = show(t, T.box, 0.5) * (1 - ctaOut(t));
  const g = bump(t, T.box, 1.3);
  return (
    <>
      {box > 0.01 ? (
        <div style={{position: 'absolute', left: 104, width: 832, top: RES_INT_Y - 82, height: RES_Y - RES_INT_Y + 190, boxSizing: 'border-box', borderRadius: 28, border: `3px solid rgba(123,234,156,${0.6 + 0.4 * g})`, background: 'rgba(12,34,30,.42)', boxShadow: `0 0 ${26 + 60 * g}px rgba(123,234,156,${0.2 + 0.35 * g})`, opacity: box, transform: `scale(${0.96 + 0.04 * box})`}} />
      ) : null}
    </>
  );
};

const Solution: React.FC = () => {
  const t = useSec();
  const o = 1 - ctaOut(t);
  if (o <= 0.01) return null;
  const work = hide(t, FLY1 + 1.0, 0.4);
  const cL = t > T_C ? layoutState(SOL[SOL.length - 1], 520, SY, SS).atoms.CC : null;
  const cp = bump(t, T_C + 0.25, 1.2);
  const strike = ease(t, T.formel + 0.55, 0.45);
  return (
    <>
      {cL && cp > 0.01 ? <div style={{position: 'absolute', left: cL.x - 44, top: cL.y - 44, width: 88, height: 88, boxSizing: 'border-box', borderRadius: 44, border: '4px solid #fff', boxShadow: '0 0 26px rgba(255,255,255,.55)', opacity: Math.min(1, cp * 1.3) * o, transform: `scale(${1.5 - 0.5 * clamp((t - T_C) / 0.5)})`}} /> : null}
      <Morph t={t} states={WORK} cx={520} cy={SY} size={WORK_S} o={work} />
      <Text y={SY + 78} from={T.halb + 0.75} to={FLY1 + 1.0} size={29}>We leave out the C in the table.</Text>
      <Morph t={t} states={SOL} cx={520} cy={SY} size={SS} o={o} />
      <TexAt y={1140} from={T.kuerz + 0.65} to={T.aus - 0.05} size={46} tex={`\\dfrac{6\\div 2}{8\\div 2}=\\dfrac{3}{4}\\qquad\\dfrac{6\\div 2}{16\\div 2}=\\dfrac{3}{8}`} />
      <Text y={1062} from={T.box + 0.9} to={T.cta - 0.5} size={33}>
        Especially useful for polynomials × exponential or trigonometric functions
      </Text>
      <TexAt y={1205} from={T.formel - 0.35} to={T.cta - 0.5} size={44} color={C.txt2} tex={HOOK[0].tex} />
      {strike > 0 ? <div style={{position: 'absolute', left: 520 - 300, top: 1203, width: 600 * strike, height: 5, borderRadius: 3, background: WH, opacity: 0.85 * hide(t, T.cta - 0.5, 0.3)}} /> : null}
    </>
  );
};

/* ---------- App-Einblendung und CTA (altes Design, wie src/tp) ---------- */

const PILL_Y = 1452;
const AppPill: React.FC = () => {
  const t = useSec();
  const a0 = hide(t, T.cta - 0.4, 0.3);
  if (a0 <= 0.005) return null;
  return (
    <div style={{position: 'absolute', left: 540, top: PILL_Y, transform: 'translate(-50%, -50%)', opacity: a0}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '11px 26px 11px 12px', borderRadius: 999, background: 'rgba(16,18,46,.62)', border: '1.5px solid rgba(255,255,255,.16)', boxShadow: '0 10px 40px rgba(0,0,0,.35)', whiteSpace: 'nowrap'}}>
        <Img src={staticFile('unimathe-logo.webp')} style={{width: 52, height: 52, borderRadius: 12, display: 'block', opacity: t >= T.cta - 0.4 ? 0 : 1}} />
        <span style={{fontFamily: F.display, fontWeight: 800, fontSize: 34, letterSpacing: '-.02em', color: WH}}>UniMath</span>
        <span style={{fontFamily: F.body, fontWeight: 500, fontSize: 27, color: 'rgba(243,244,251,.62)'}}>· App Store &amp; Google Play</span>
      </div>
    </div>
  );
};

const PILL_LOGO_X = 540 - 290 + 12 + 26; // Pille mit „UniMath“ ≈ 580 px breit (gemessen), Innenabstand 12, Logo 52
const LOGO_AT = T.cta - 0.4;
const LogoCta: React.FC = () => {
  const t = useSec();
  if (t < LOGO_AT) return null;
  const k = prog(t, LOGO_AT, 0.75);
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
      <Centered y={400} at={T.cta + 0.1} size={46} weight={700} color={C.txt2}>
        For your next math exam
      </Centered>
      <Centered y={826} at={T.cta + 0.18} size={104}>
        UniMath
      </Centered>
      <div style={{position: 'absolute', left: 0, right: 0, top: 970, display: 'flex', justifyContent: 'center', gap: 10}}>
        {FEATURES.map(([label, a0]) => {
          const p = springOS(clamp((t - a0) / 0.55));
          if (p <= 0) return null;
          return (
            <div key={label} style={{padding: '9px 16px', borderRadius: 999, border: '2px solid rgba(123,234,156,.55)', background: 'rgba(12,30,30,.5)', fontFamily: F.display, fontWeight: 700, fontSize: 25, color: WH, opacity: clamp(p * 1.4), transform: `translateY(${(1 - p) * 16}px) scale(${0.9 + 0.1 * p})`, whiteSpace: 'nowrap'}}>
              <span style={{color: GN, marginRight: 8}}>✓</span>
              {label}
            </div>
          );
        })}
      </div>
      <Centered y={1090} at={T.stores - 0.15} size={44} weight={700} color={WH}>
        On the <span style={{color: C.blue}}>App Store</span> &amp; <span style={{color: GN}}>Google Play</span>
      </Centered>
    </AbsoluteFill>
  );
};

/* ---------- Raster, Untertitel, Blitz ---------- */

const GridBg: React.FC = () => (
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
    {Array.from({length: 17}, (_, i) => (
      <line key={`v${i}`} x1={30 + i * 64} x2={30 + i * 64} y1={0} y2={H} stroke="#A6ADD3" strokeOpacity={i % 4 === 0 ? 0.17 : 0.085} />
    ))}
    {Array.from({length: 30}, (_, i) => (
      <line key={`h${i}`} x1={0} x2={W} y1={32 + i * 64} y2={32 + i * 64} stroke="#A6ADD3" strokeOpacity={i % 4 === 0 ? 0.17 : 0.085} />
    ))}
  </svg>
);

const CUES = SUBTITLES.map(([s0, s1, text], i) => {
  const next = SUBTITLES[i + 1] ? SUBTITLES[i + 1][0] - 0.1 : Infinity;
  return {from: s0 - 0.05, to: Math.min(s1 + 0.3, next), text};
});
const withSup = (s: string) => s.split(/\^\{([^}]+)\}/).map((x, i) => (i % 2 ? <sup key={i} style={{fontSize: '0.72em', lineHeight: 0, verticalAlign: '0.42em'}}>{x}</sup> : x));
const Subtitles: React.FC = () => {
  const t = useSec();
  const c = CUES.find(({from, to}) => t >= from && t < to);
  if (!c || t >= T.cta - 0.1) return null;
  const o = clamp((t - c.from) / 0.12) * clamp((c.to - t) / 0.12);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1396, transform: 'translateY(-100%)', display: 'flex', justifyContent: 'center', opacity: o}}>
      <div style={{maxWidth: 820, padding: '6px 18px', borderRadius: 12, background: 'rgba(7,8,26,.62)', fontFamily: F.body, fontWeight: 500, fontSize: 29, lineHeight: 1.28, color: 'rgba(243,244,251,.88)', textAlign: 'center', textWrap: 'balance'}}>{withSup(c.text)}</div>
    </div>
  );
};

const Flash: React.FC = () => {
  const t = useSec();
  const fl = Math.max(bump(t, T.trick + 0.05, 0.4) * 0.6, bump(t, T.alle, 0.45) * 0.5, bump(t, T.box, 0.45) * 0.8);
  return fl > 0 ? <AbsoluteFill style={{background: C.txt, opacity: 0.07 * fl}} /> : null;
};

/* ---------- Ton ---------- */

const SFX: [number, string, number][] = [
  [0.02, 'click', 0.22],
  ...HOOK.map((h) => [h.at, 'tick', 0.1] as [number, string, number]),
  [T.trick - 0.1, 'whoosh', 0.26],
  [T.trick + 0.35, 'accent_small', 0.2],
  [T.di - 0.05, 'tick', 0.18],
  [T.di + 0.2, 'tick', 0.18],
  [T.poly + 0.1, 'whoosh', 0.14],
  [T.expo + 0.1, 'whoosh', 0.14],
  ...[T.d1 + 0.3, T.d2 + 0.3, T.d3 + 0.25].map((s) => [s, 'tick', 0.18] as [number, string, number]),
  [T.d4, 'click', 0.24],
  [T.halb, 'tick', 0.16],
  [FLY1, 'whoosh', 0.14],
  ...[T.i2, T.i3, T.i4].map((s) => [s + 0.15, 'tick', 0.18] as [number, string, number]),
  ...S_AT.map((s) => [s, 'tick', 0.16] as [number, string, number]),
  [T.trick2 + 0.5, 'rise', 0.1],
  [T.diag - 0.1, 'whoosh', 0.14],
  ...TERMS.map((m) => [m.i - 0.6, 'whoosh', 0.2] as [number, string, number]),
  ...TERMS.map((m) => [m.e, 'click', 0.14] as [number, string, number]),
  [T.alle, 'accent_small', 0.22],
  [T.kuerz - 0.2, 'whoosh', 0.18],
  [T.kuerz + 1.4, 'tick', 0.18],
  [T_AUS, 'whoosh', 0.16],
  [T_C, 'tick', 0.2],
  [T.box, 'lock_hi', 0.36],
  [T.box, 'accent', 0.2],
  [T.cta - 0.1, 'swell', 0.28],
];

/* ---------- Komposition ---------- */

export type DIProps = {music: boolean; voice: boolean; check?: boolean};

// Prüfung: alle Zustände auf Breite und Ränder (60 < x < 940) testen
const checkAll = () => {
  const errs: string[] = [];
  const test = (name: string, sts: MState[], cx: number, cy: number, size: number) =>
    sts.forEach((st, i) => {
      try {
        const L = layoutState(st, cx, cy, size, true);
        const at = Object.values(L.atoms);
        const right = Math.max(...at.map((q) => q.x + q.w / 2));
        const left = Math.min(...at.map((q) => q.x - q.w / 2));
        if (right > 940 || left < 60) errs.push(`${name} ${i} (t=${st.at.toFixed(2)}): Rand ${Math.round(left)}–${Math.round(right)}`);
      } catch (e) {
        errs.push(`${name} ${i} (t=${st.at.toFixed(2)}): ${(e as Error).message}`);
      }
    });
  test('Integral', INTEGRAL, 520, INT_Y, INT_S);
  test('Stammfunktion', WORK, 520, SY, WORK_S);
  test('Lösung', SOL, 520, SY, SS);
  dStates().forEach((s, k) => test(`D${k}`, s, XD, ROW_Y[k], CS));
  iStates().forEach((s, k) => test(`I${k}`, s, XI, ROW_Y[k], CS));
  // Zustände laufen zeitlich vorwärts
  [INTEGRAL, WORK, SOL, ...dStates(), ...iStates()].forEach((sts) => sts.forEach((s, i) => i > 0 && s.at <= sts[i - 1].at && errs.push(`Zeitfolge bei t=${s.at.toFixed(2)}`)));
  if (errs.length) throw new Error('BREITE\n' + errs.join('\n'));
};

export const VideoDI: React.FC<DIProps> = ({music, voice, check}) => {
  useTexFonts();
  const ready = useTexReady();
  if (ready && check) checkAll();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Backdrop gx={540} gy={820} strength={0.85} />
      <GridBg />
      {ready ? (
        <>
          <Table />
          <Hook />
          <ResultFrame />
          <Integral />
          <Solution />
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
