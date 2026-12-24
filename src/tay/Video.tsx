// Aha-Video „Taylorreihe: Sinus aus Potenzen“ (Sprechtext des Nutzers).
// Roter Faden: sin(1) vom Taschenrechner wird mit Teilsummen nachgerechnet, bis alle zehn Stellen stimmen.
// Bausteine (Morph, Untertitel, Logo, Schnitt) aus src/gw/ (Branch video/grenzwert-wurzel-klausur). Mathematik in series.ts.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import 'katex/dist/katex.min.css';
import {C, MARGIN, W} from '../theme';
import {F, useTexFonts} from '../fonts';
import {bump, clamp, easeInCubic, easeInOutCubic, easeOutCubic, easeOutExpo, lerp, prog, sec, springOS} from '../math';
import {Backdrop, Grain, Tex, useSec} from '../ui';
import {MUSIC, SUBTITLES, T, TOTAL, VOICE, VOICE_PIECES} from './timeline';
import {Atom, frac, MState, Morph, Node, shadow, show, useTexReady} from './kit';
import {AM, CO, OK, VI, ease, rgba} from './common';
import {blend, degrees, digits10, exact, Fn, matchLen, SIN1, zoneBlend} from './series';

const SB = '#46AEFF'; // Sinus
const EX = OK; // e^x
const CS = AM; // Kosinus

/* ---------- Kamera ---------- */

type View = {ox: number; oy: number; ux: number; uy: number};
const VD: View = {ox: 540, oy: 990, ux: 118, uy: 200}; // Sinus nah
const VZ: View = {ox: 540, oy: 990, ux: 44, uy: 200}; // herausgezoomt
const VX: View = {ox: 540, oy: 1180, ux: 100, uy: 150}; // e^x und cos
const lerpV = (a: View, b: View, k: number): View => ({ox: lerp(a.ox, b.ox, k), oy: lerp(a.oy, b.oy, k), ux: lerp(a.ux, b.ux, k), uy: lerp(a.uy, b.uy, k)});
const viewAt = (t: number): View => {
  const z = ease(t, T.fuehren + 0.1, T.exakt - T.fuehren + 0.2);
  const x = ease(t, T.faszin, 1.5);
  return lerpV(lerpV(VD, VZ, z), VX, x);
};
const Y_TOP = 600;
const yBottom = (v: View) => Math.min(1436, v.oy + 1.45 * v.uy);

/* ---------- Zustand der Sinus-Teilsumme ---------- */

// Schritte: [Grad, Beginn, Dauer] (Grad 45 = „unendlich oft“, im Bild nicht vom Sinus zu unterscheiden)
const ACC = [9, 11, 13, 15, 17, 19, 21, 23, 25];
const accT0 = T.prozess - 0.35;
const accD = T.exakt - 0.25 - accT0;
const STEPS: [number, number, number][] = [
  [1, T.istX, 0.01],
  [3, T.fak3 + 0.35, 2.0],
  [5, T.naehert - 0.5, 1.7],
  [7, T.jeder + 0.5, 1.5],
  ...ACC.map((d, k): [number, number, number] => {
    const t0 = accT0 + accD * Math.pow(k / ACC.length, 0.62);
    const t1 = accT0 + accD * Math.pow((k + 1) / ACC.length, 0.62);
    return [d, t0, Math.min(0.5, (t1 - t0) * 0.85)];
  }),
  [45, T.exakt - 0.1, 0.7],
];
const polyState = (t: number) => {
  let d0 = -1;
  let d1 = -1;
  let s = 0;
  for (const [d, at, dur] of STEPS) {
    if (t < at) break;
    d0 = d1;
    d1 = d;
    s = easeInOutCubic(clamp((t - at) / dur));
  }
  return {d0, d1, s};
};
const accDeg = (t: number) => {
  let d = 0;
  for (const [deg, at] of STEPS) if (t >= at && deg >= 9 && deg <= 25) d = deg;
  return d;
};
const LOCK = STEPS.find(([d]) => d === 13)!;
const tLock = LOCK[1] + LOCK[2] * 0.6;

/* ---------- Kurven ---------- */

const pathOf = (v: View, f: (x: number) => number, xmin = -Infinity, xmax = Infinity, step = 3) => {
  let d = '';
  let pen = false;
  for (let px = -20; px <= W + 20; px += step) {
    const x = (px - v.ox) / v.ux;
    if (x < xmin || x > xmax) {
      pen = false;
      continue;
    }
    const y = v.oy - v.uy * f(x);
    const yy = Math.max(-400, Math.min(2400, y));
    d += `${pen ? 'L' : 'M'}${px.toFixed(1)},${yy.toFixed(1)}`;
    pen = Math.abs(y) < 5000;
  }
  return d;
};
// Fläche zwischen zwei Kurven
const bandOf = (v: View, f: (x: number) => number, g: (x: number) => number, xmin: number, xmax: number) => {
  const xs: number[] = [];
  for (let px = -20; px <= W + 20; px += 4) {
    const x = (px - v.ox) / v.ux;
    if (x >= xmin && x <= xmax) xs.push(px);
  }
  if (xs.length < 2) return '';
  const cl = (y: number) => Math.max(-400, Math.min(2400, y));
  const top = xs.map((px) => `${px},${cl(v.oy - v.uy * f((px - v.ox) / v.ux)).toFixed(1)}`);
  const bot = xs.reverse().map((px) => `${px},${cl(v.oy - v.uy * g((px - v.ox) / v.ux)).toFixed(1)}`);
  return `M${top.join('L')}L${bot.join('L')}Z`;
};

const Glow: React.FC<{d: string; color: string; w?: number; o?: number; glow?: number; dash?: string}> = ({d, color, w = 5, o = 1, glow = 1, dash}) =>
  o <= 0.01 || !d ? null : (
    <g opacity={o}>
      {glow > 0 ? <path d={d} fill="none" stroke={color} strokeWidth={w * 4} strokeOpacity={0.12 * glow} strokeLinecap="round" strokeLinejoin="round" /> : null}
      <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} />
    </g>
  );

/* ---------- Bühne ---------- */

const Graph: React.FC = () => {
  const t = useSec();
  const v = viewAt(t);
  const oG = show(t, T.zoom + 0.15, 0.7) * lerp(1, 0.24, ease(t, T.cta, 1.0));
  if (oG <= 0.01) return null;
  const yb = yBottom(v);
  const reveal = ease(t, T.zoom + 0.2, 1.4); // Kurven wachsen vom Ursprung nach außen
  const xr = reveal * 30;
  const fasz = ease(t, T.faszin, 0.8); // Sinus-Werkzeuge treten zurück
  const sinO = lerp(1, 0.55, fasz) * lerp(1, 1.0, 0);

  // Sinus-Teilsumme
  const {d0, d1, s} = polyState(t);
  const polyF = (x: number) => blend('sin', d0, d1, s, x);
  const lineGrow = ease(t, T.istX, 1.1) * 30;
  const polyO = d1 >= 1 ? 1 - fasz : 0;
  const R = d1 >= 1 ? zoneBlend('sin', d0, d1, s) : 0;
  const zoneO = show(t, T.naehe + 0.3, 0.8) * (1 - fasz) * (1 - ease(t, T.exakt + 0.2, 0.8) * 0.6);
  const shadeO = show(t, T.weiter + 0.2, 0.6) * (1 - ease(t, T.exakt - 0.1, 0.8)) * (1 - fasz);
  const shadeR = ease(t, T.weiter + 0.2, 2.2) * 30;
  const merged = ease(t, T.exakt - 0.1, 0.8);

  // Zeitraffer im Hook
  const tz0 = T.zeitraffer;
  const tzN = 13;
  const tzStep = 0.11;
  const tzO = show(t, tz0, 0.2) * (1 - ease(t, T.beginnen - 0.45, 0.4));
  const tzK = Math.min(tzN - 1, Math.max(0, Math.floor((t - tz0) / tzStep)));

  // e^x und cos
  const expStart = T.expo;
  const cosStart = T.kosinus;
  const expDeg = Math.min(14, Math.floor(Math.max(0, t - expStart - 0.25) / 0.13));
  const cosDeg = Math.min(26, 2 * Math.floor(Math.max(0, t - cosStart - 0.25) / 0.16));
  const expO = show(t, expStart, 0.5);
  const cosO = show(t, cosStart, 0.5);
  const expPolyO = expO * (1 - ease(t, expStart + 0.25 + 15 * 0.13, 0.6));
  const cosPolyO = cosO * (1 - ease(t, cosStart + 0.25 + 14 * 0.16, 0.6));
  // Finale: Fäden aller Teilsummen
  const fin = ease(t, T.kompliziert, 1.6);
  const finO = fin * (1 - ease(t, T.cta, 0.8) * 0.5);

  const ticks: number[] = [];
  const step = v.ux > 70 ? 1 : 2;
  for (let k = -30; k <= 30; k += step) if (k !== 0) ticks.push(k);
  const axO = lerp(0.55, 0.4, fasz);

  return (
    <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: oG}}>
      <defs>
        <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1920" gradientUnits="userSpaceOnUse">
          <stop offset={(Y_TOP - 10) / 1920} stopColor="#fff" stopOpacity={0} />
          <stop offset={(Y_TOP + 60) / 1920} stopColor="#fff" stopOpacity={1} />
          <stop offset={(yb - 50) / 1920} stopColor="#fff" stopOpacity={1} />
          <stop offset={yb / 1920} stopColor="#fff" stopOpacity={0} />
        </linearGradient>
        <mask id="stage" maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={1920}>
          <rect x={0} y={0} width={W} height={1920} fill="url(#fade)" />
        </mask>
      </defs>
      <g mask="url(#stage)">
        {/* Deckungszone */}
        {zoneO > 0.01 && R > 0 ? (
          <g opacity={zoneO}>
            <rect x={v.ox - R * v.ux} y={Y_TOP} width={2 * R * v.ux} height={yb - Y_TOP} fill={rgba(OK, 0.07)} />
            <line x1={v.ox - R * v.ux} y1={Y_TOP} x2={v.ox - R * v.ux} y2={yb} stroke={rgba(OK, 0.35)} strokeWidth={2} strokeDasharray="6 10" />
            <line x1={v.ox + R * v.ux} y1={Y_TOP} x2={v.ox + R * v.ux} y2={yb} stroke={rgba(OK, 0.35)} strokeWidth={2} strokeDasharray="6 10" />
          </g>
        ) : null}
        {/* Achsen */}
        <g opacity={axO}>
          <line x1={0} y1={v.oy} x2={W} y2={v.oy} stroke={C.txt2} strokeWidth={2} />
          <line x1={v.ox} y1={Y_TOP} x2={v.ox} y2={yb} stroke={C.txt2} strokeWidth={2} />
          {ticks.map((k) => (
            <line key={k} x1={v.ox + k * v.ux} y1={v.oy - 7} x2={v.ox + k * v.ux} y2={v.oy + 7} stroke={C.txt2} strokeWidth={2} />
          ))}
          {[-1, 1].map((k) => (
            <line key={`y${k}`} x1={v.ox - 7} y1={v.oy - k * v.uy} x2={v.ox + 7} y2={v.oy - k * v.uy} stroke={C.txt2} strokeWidth={2} />
          ))}
        </g>
        {/* Unterschied */}
        {shadeO > 0.01 && d1 >= 1 ? <path d={bandOf(v, polyF, Math.sin, -shadeR, shadeR)} fill={rgba(CO, 0.12)} opacity={shadeO} /> : null}
        {/* Fäden im Finale */}
        {finO > 0.01
          ? (['sin', 'cos', 'exp'] as Fn[]).map((f) => {
              const ds = f === 'sin' ? degrees('sin', 23) : f === 'cos' ? degrees('cos', 22).filter((d) => d >= 2) : degrees('exp', 8).filter((d) => d >= 1);
              const col = f === 'sin' ? SB : f === 'cos' ? CS : EX;
              return ds.map((d, k) => {
                const a = clamp(fin * ds.length - k);
                return a > 0.01 ? <Glow key={`${f}${d}`} d={pathOf(v, (x) => blend(f, -1, d, 1, x), -30, 30, 4)} color={col} w={2} o={0.28 * a * finO} glow={0} /> : null;
              });
            })
          : null}
        {/* Sinus */}
        <Glow d={pathOf(v, Math.sin, -xr, xr)} color={SB} w={6} o={sinO} glow={1 + merged} />
        {/* Zeitraffer im Hook */}
        {tzO > 0.01
          ? Array.from({length: tzK + 1}, (_, k) => (
              <Glow key={`tz${k}`} d={pathOf(v, (x) => blend('sin', -1, 2 * k + 1, 1, x))} color={k === tzK ? VI : C.txt} w={k === tzK ? 4 : 2} o={tzO * (k === tzK ? 1 : 0.18)} glow={k === tzK ? 1 : 0} />
            ))
          : null}
        {/* Teilsumme */}
        {polyO > 0.01 && d1 >= 1 ? <Glow d={pathOf(v, polyF, -lineGrow, lineGrow)} color={lerpColor(CO, SB, merged)} w={5} o={polyO * (1 - 0.5 * merged)} glow={1} /> : null}
        {/* e^x */}
        {expO > 0.01 ? <Glow d={pathOf(v, Math.exp)} color={EX} w={6} o={expO * (t >= expStart + 0.25 ? 1 : 0.35)} glow={1} /> : null}
        {expPolyO > 0.01 ? <Glow d={pathOf(v, (x) => blend('exp', -1, expDeg, 1, x))} color={C.txt} w={3.5} o={expPolyO} glow={0.5} /> : null}
        {/* cos */}
        {cosO > 0.01 ? <Glow d={pathOf(v, Math.cos)} color={CS} w={6} o={cosO} glow={1} /> : null}
        {cosPolyO > 0.01 ? <Glow d={pathOf(v, (x) => blend('cos', -1, cosDeg, 1, x))} color={C.txt} w={3.5} o={cosPolyO} glow={0.5} /> : null}
      </g>
      {/* Punkte bei x = 1 */}
      <Dots t={t} v={v} polyF={polyF} polyOn={d1 >= 1} fasz={fasz} />
    </svg>
  );
};

const lerpColor = (a: string, b: string, k: number) => {
  const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const A = h(a);
  const B = h(b);
  return `rgb(${A.map((x, i) => Math.round(lerp(x, B[i], k))).join(',')})`;
};

const Dots: React.FC<{t: number; v: View; polyF: (x: number) => number; polyOn: boolean; fasz: number}> = ({t, v, polyF, polyOn, fasz}) => {
  const o = show(t, T.graph + 0.6, 0.5) * (1 - fasz);
  if (o <= 0.01) return null;
  const x = v.ox + v.ux;
  const ys = v.oy - v.uy * Math.sin(1);
  const yp = v.oy - v.uy * polyF(1);
  const po = polyOn ? show(t, T.istX + 0.5, 0.4) : 0;
  const lockFl = bump(t, tLock, 0.5);
  return (
    <g opacity={o}>
      <line x1={x} y1={v.oy} x2={x} y2={Math.min(ys, po > 0 ? Math.max(Y_TOP + 20, yp) : ys)} stroke={C.txt2} strokeWidth={2} strokeDasharray="5 7" />
      <text x={x} y={v.oy + 40} textAnchor="middle" fontFamily={F.mono} fontSize={26} fill={C.txt2}>
        1
      </text>
      {po > 0.01 && yp > Y_TOP ? <circle cx={x} cy={yp} r={10} fill={CO} opacity={po} /> : null}
      <circle cx={x} cy={ys} r={11 + 6 * lockFl} fill={SB} />
      <circle cx={x} cy={ys} r={22 + 20 * lockFl} fill="none" stroke={SB} strokeOpacity={0.35 + 0.5 * lockFl} strokeWidth={2} />
    </g>
  );
};

/* ---------- Deckungszone: Grenzen und Beschriftung ---------- */

const ZoneLabels: React.FC = () => {
  const t = useSec();
  const v = viewAt(t);
  const {d0, d1, s} = polyState(t);
  const o = show(t, T.naehe + 0.5, 0.6) * (1 - ease(t, T.exakt + 0.2, 0.5));
  if (o <= 0.01 || d1 < 1) return null;
  const R = zoneBlend('sin', d0, d1, s);
  const big = R > 30;
  const xs = [clamp(v.ox - R * v.ux, 150, 540), clamp(v.ox + R * v.ux, 540, 820)];
  const word = show(t, T.naehe + 0.9, 0.6) * (1 - ease(t, T.fuehren, 0.5));
  const tol = show(t, T.bereich, 0.5) * (1 - ease(t, T.fuehren, 0.5));
  const num = (x: number) => x.toFixed(2).toString();
  return (
    <>
      {!big
        ? xs.map((x, i) => (
            <div key={i} style={{position: 'absolute', left: x + (i === 0 ? -10 : 10), top: v.oy + 22, transform: i === 0 ? 'translateX(-100%)' : 'none', fontFamily: F.mono, fontWeight: 600, fontSize: 26, color: OK, opacity: o, textShadow: shadow}}>
              {i === 0 ? '−' : ''}
              {num(R)}
            </div>
          ))
        : null}
      {word > 0.01 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1196, textAlign: 'center', opacity: word * o, fontFamily: F.display, fontWeight: 700, fontSize: 30, color: OK, textShadow: shadow}}>
          nearly identical
          {tol > 0.01 ? <span style={{fontFamily: F.mono, fontWeight: 500, fontSize: 22, color: C.txt2, marginLeft: 16, opacity: tol}}>error &lt; 0.01</span> : null}
        </div>
      ) : null}
    </>
  );
};

/* ---------- Rechner (Hook) ---------- */

const KEYS = ['sin', 'cos', 'tan', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', '.', '( )', '='];
const PRESS: [string, number][] = [
  ['sin', 0.0],
  ['1', 0.42],
  ['( )', 0.78],
  ['=', T.ergebnis - 0.3],
];
const CAL = {x: 230, y: 520, w: 620, h: 860};
const Calculator: React.FC = () => {
  const t = useSec();
  const z = easeInCubic(clamp((t - T.zoom) / 0.85));
  if (z >= 1) return null;
  const appear = springOS(clamp((t + 0.25) / 0.5));
  const typed = t >= PRESS[2][1] ? 'sin(1)' : t >= PRESS[1][1] ? 'sin(1' : 'sin(';
  const res = clamp((t - T.ergebnis) / 0.45);
  const nRes = Math.round(res * SIN1.length);
  const ox = 540;
  const oy = CAL.y + 180;
  return (
    <div style={{position: 'absolute', inset: 0, transformOrigin: `${ox}px ${oy}px`, transform: `scale(${(0.94 + 0.06 * appear) * (1 + 5 * z)})`, opacity: (1 - z) * clamp(appear * 1.5)}}>
      <div style={{position: 'absolute', left: CAL.x, top: CAL.y, width: CAL.w, height: CAL.h, borderRadius: 48, background: 'linear-gradient(160deg, #1B1E3C 0%, #10122A 100%)', border: '2px solid rgba(166,173,211,.18)', boxShadow: '0 40px 120px rgba(0,0,0,.55), 0 0 80px rgba(75,43,230,.25)'}} />
      {/* Anzeige */}
      <div style={{position: 'absolute', left: CAL.x + 36, top: CAL.y + 36, width: CAL.w - 72, height: 250, borderRadius: 26, background: '#050614', border: '2px solid rgba(70,174,255,.25)', boxShadow: 'inset 0 0 40px rgba(70,174,255,.12)'}}>
        <div style={{position: 'absolute', left: 26, top: 18, fontFamily: F.mono, fontWeight: 600, fontSize: 22, letterSpacing: '.1em', color: SB}}>RAD</div>
        <div style={{position: 'absolute', left: 26, top: 60, fontFamily: F.mono, fontWeight: 500, fontSize: 50, color: C.txt}}>
          {typed}
          {res <= 0 && Math.floor(t * 2.4) % 2 === 0 ? <span style={{color: SB}}>|</span> : null}
        </div>
        <div style={{position: 'absolute', right: 26, top: 146, fontFamily: F.mono, fontWeight: 600, fontSize: 64, color: SB, textShadow: `0 0 ${18 + 30 * bump(t, T.ergebnis + 0.5, 0.8)}px rgba(70,174,255,.6)`}}>
          {res > 0 ? SIN1.slice(0, Math.max(1, nRes)) : ''}
        </div>
      </div>
      {/* Tasten */}
      {KEYS.map((k, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const kw = (CAL.w - 72 - 3 * 18) / 4;
        const x = CAL.x + 36 + col * (kw + 18);
        const y = CAL.y + 318 + row * 104;
        const p = PRESS.find(([key]) => key === k);
        const hit = p ? bump(t, p[1] + 0.12, 0.35) : 0;
        const fn = i < 3;
        const op = col === 3;
        return (
          <div key={k} style={{position: 'absolute', left: x, top: y, width: kw, height: 86, borderRadius: 24, background: hit > 0 ? rgba(SB, 0.25 + 0.45 * hit) : fn ? 'rgba(70,174,255,.10)' : op ? 'rgba(255,194,71,.10)' : 'rgba(166,173,211,.08)', border: `2px solid ${hit > 0 ? SB : 'rgba(166,173,211,.14)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.display, fontWeight: 700, fontSize: fn ? 34 : 40, color: fn ? SB : op ? AM : C.txt, transform: `scale(${1 - 0.06 * hit})`}}>
            {k}
          </div>
        );
      })}
    </div>
  );
};

/* ---------- Formeln ---------- */

const a = (id: string, tex: string, color?: string, extra: Partial<Atom> = {}): Atom => ({id, tex, color, ...extra});
const term = (k: number, color: string, glow = 0): Node[] => [a(`o${k}`, k % 4 === 3 ? '-' : '+', color, {glow}), frac(`f${k}`, [a(`n${k}`, `x^{${k}}`, color, {glow})], [a(`d${k}`, `${k}!`, color, {glow})], {color})];
const head = (sin: number, g = 0): Node[] => [a('fx', sin ? '\\sin x' : 'f(x)', sin ? SB : C.txt, {glow: g}), a('eq', '=', C.txt, {glow: g})];
const FY = 440;
const FS = 56;
const SIN_STATES: MState[] = [
  {at: T.fx, nodes: [a('fx', 'f(x)')]},
  {at: T.istX, nodes: [...head(0), a('x1', 'x', CO)]},
  {at: T.x3, nodes: [...head(0), a('x1', 'x', CO), ...term(3, VI, 1)]},
  {at: T.kruemmen, nodes: [...head(0), a('x1', 'x', CO), ...term(3, VI, 0.3)]},
  {at: T.x5, nodes: [...head(0), a('x1', 'x', CO), ...term(3, CO), ...term(5, VI, 1)]},
  {at: T.naehert, nodes: [...head(0), a('x1', 'x', CO), ...term(3, CO), ...term(5, VI, 0.3)]},
  {at: T.jeder, nodes: [...head(0), a('x1', 'x', CO), ...term(3, CO), ...term(5, CO), ...term(7, VI, 1)]},
  {at: T.prozess - 0.35, scale: 0.86, nodes: [...head(0), a('x1', 'x', CO), ...term(3, CO), ...term(5, CO), ...term(7, CO), a('dots', '+\\cdots', VI, {glow: 1, pad: 0.18})]},
  {at: T.exakt, dur: 0.7, scale: 0.86, nodes: [...head(1, 1), a('x1', 'x', SB, {glow: 0.6}), ...term(3, SB, 0.6), ...term(5, SB, 0.6), ...term(7, SB, 0.6), a('dots', '+\\cdots', SB, {glow: 0.6, pad: 0.18})]},
  {at: T.exakt + 1.0, scale: 0.86, nodes: [...head(1), a('x1', 'x', SB), ...term(3, SB), ...term(5, SB), ...term(7, SB), a('dots', '+\\cdots', SB, {pad: 0.18})]},
  {at: T.faszin, dur: 1.0, scale: 0.8, nodes: [...head(1), a('x1', 'x', SB), ...term(3, SB), ...term(5, SB), ...term(7, SB), a('dots', '+\\cdots', SB, {pad: 0.18})]},
];
// Operatoren leuchten bei „einfache Rechenoperationen“
const opsGlow = (nodes: Node[], g: number): Node[] =>
  nodes.map((n) => ('num' in n ? {...n, num: n.num.map((m) => ({...(m as Atom)})), den: n.den.map((m) => ({...(m as Atom)}))} : ['+', '-', '+\\cdots'].includes(n.tex) ? {...n, glow: g, color: n.tex === '+\\cdots' ? n.color : C.txt} : n));
const withOps = (states: MState[], at: number): MState[] => {
  const last = states[states.length - 1];
  return [...states, {at, dur: 0.5, scale: last.scale, nodes: opsGlow(last.nodes, 1)}, {at: at + 1.6, dur: 0.8, scale: last.scale, nodes: last.nodes}];
};
const SIN_ALL = withOps(SIN_STATES, T.rechenop);

const EXP_NODES: Node[] = [a('ex', 'e^x', EX), a('eq', '=', C.txt), a('c0', '1', EX), a('p1', '+', EX), a('c1', 'x', EX), a('p2', '+', EX), frac('f2', [a('n2', 'x^2', EX)], [a('d2', '2!', EX)], {color: EX}), a('p3', '+', EX), frac('f3', [a('n3', 'x^3', EX)], [a('d3', '3!', EX)], {color: EX}), a('dots', '+\\cdots', EX, {pad: 0.18})];
const EXP_STATES = withOps([{at: T.expo, dur: 0.6, scale: 0.8, nodes: EXP_NODES}], T.rechenop + 0.15);
const COS_NODES: Node[] = [a('cx', '\\cos x', CS), a('eq', '=', C.txt), a('c0', '1', CS), a('m2', '-', CS), frac('f2', [a('n2', 'x^2', CS)], [a('d2', '2!', CS)], {color: CS}), a('p4', '+', CS), frac('f4', [a('n4', 'x^4', CS)], [a('d4', '4!', CS)], {color: CS}), a('m6', '-', CS), frac('f6', [a('n6', 'x^6', CS)], [a('d6', '6!', CS)], {color: CS}), a('dots', '+\\cdots', CS, {pad: 0.18})];
const COS_STATES = withOps([{at: T.kosinus, dur: 0.6, scale: 0.8, nodes: COS_NODES}], T.rechenop + 0.3);

// gerade hinzukommender Term im Zeitraffer und danach die Reihe als Summe
const AccTerm: React.FC = () => {
  const t = useSec();
  const d = accDeg(t);
  const o = show(t, accT0, 0.3) * (1 - ease(t, T.exakt - 0.2, 0.4));
  if (o <= 0.01 || d === 0) return null;
  const sign = d % 4 === 3 ? '-' : '+';
  const [, at] = STEPS.find(([deg]) => deg === d)!;
  const pop = 1 + 0.12 * (1 - clamp((t - at) / 0.2));
  return (
    <div style={{position: 'absolute', left: 540, top: 580, transform: `translate(-50%, -50%) scale(${pop})`, opacity: o, whiteSpace: 'nowrap', textShadow: `0 0 22px ${VI}, ${shadow}`}}>
      <Tex tex={`${sign}\\,\\frac{x^{${d}}}{${d}!}`} size={50} style={{color: VI}} />
    </div>
  );
};

const SumLine: React.FC = () => {
  const t = useSec();
  const o = show(t, T.taylorWort - 0.15, 0.6) * (1 - ease(t, T.faszin, 0.5));
  if (o <= 0.01) return null;
  return (
    <>
      <div style={{position: 'absolute', left: 540, top: 590, transform: `translate(-50%, -50%) translateY(${(1 - o) * 14}px)`, opacity: o, whiteSpace: 'nowrap', textShadow: shadow}}>
        <Tex tex={`= \\displaystyle\\sum_{k=0}^{\\infty} \\frac{(-1)^k\\, x^{2k+1}}{(2k+1)!}`} size={44} style={{color: SB}} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 316, textAlign: 'center', opacity: o, fontFamily: F.display, fontWeight: 800, fontSize: 46, letterSpacing: '-.02em', color: C.txt, textShadow: `0 0 26px ${rgba(SB, 0.7)}, ${shadow}`}}>Taylor series</div>
    </>
  );
};

const Formulas: React.FC = () => {
  const t = useSec();
  const out = 1 - ease(t, T.cta - 0.1, 0.6);
  const up = ease(t, T.faszin, 1.0);
  return (
    <>
      <Morph t={t} states={SIN_ALL} cy={lerp(FY, 380, up)} size={FS} o={out} />
      <Morph t={t} states={EXP_STATES} cy={488} size={FS} o={out} />
      <Morph t={t} states={COS_STATES} cy={596} size={FS} o={out} />
      <AccTerm />
      <SumLine />
    </>
  );
};

// kleine Potenz-Zeile beim Zeitraffer im Hook
const TeaserRow: React.FC = () => {
  const t = useSec();
  const o = show(t, T.potenzen - 0.2, 0.5) * (1 - ease(t, T.beginnen - 0.45, 0.4));
  if (o <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 540, top: 450, transform: `translate(-50%, -50%) translateY(${(1 - o) * 12}px)`, opacity: o, whiteSpace: 'nowrap', textShadow: `0 0 20px ${VI}, ${shadow}`}}>
      <Tex tex={'x,\\quad x^3,\\quad x^5,\\quad x^7,\\quad \\dots'} size={56} style={{color: VI}} />
    </div>
  );
};

/* ---------- Anzeige: sin(1) gegen f(1) ---------- */

const Readout: React.FC = () => {
  const t = useSec();
  const o = show(t, T.graph + 0.5, 0.6) * (1 - ease(t, T.faszin - 0.2, 0.6));
  if (o <= 0.01) return null;
  const {d0, d1, s} = polyState(t);
  const pv = d1 >= 1 ? blend('sin', d0, d1, s, 1) : NaN;
  const ps = Number.isNaN(pv) ? '' : digits10(pv);
  const m = matchLen(ps, SIN1);
  const po = show(t, T.istX + 0.4, 0.5);
  const done = ps === SIN1;
  const fl = bump(t, tLock, 0.6);
  const row = (label: string, color: string, body: React.ReactNode, y: number, oo: number) =>
    oo <= 0.01 ? null : (
      <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', opacity: oo * o, fontFamily: F.mono, fontWeight: 600, fontSize: 36, whiteSpace: 'pre', textShadow: shadow}}>
        <span style={{color, width: 150, textAlign: 'right'}}>{label}</span>
        <span style={{color: C.txt2}}> = </span>
        <span style={{width: 290}}>{body}</span>
      </div>
    );
  return (
    <>
      {row('sin(1)', SB, <span style={{color: SB}}>{SIN1}</span>, 1300, 1)}
      {row(
        t >= T.exakt + 0.2 ? 'series' : 'f(1)',
        CO,
        <>
          <span style={{color: OK, textShadow: fl > 0 ? `0 0 ${20 * fl}px ${OK}` : undefined}}>{ps.slice(0, m)}</span>
          <span style={{color: C.txt}}>{ps.slice(m)}</span>
          {done ? <span style={{color: OK, marginLeft: 14, fontFamily: F.display, opacity: show(t, tLock, 0.3)}}>✓</span> : null}
        </>,
        1352,
        po,
      )}
    </>
  );
};

/* ---------- Logo, CTA ---------- */

const LogoMark: React.FC = () => {
  const t = useSec();
  const a0 = show(t, 3.2, 0.7);
  if (a0 <= 0) return null;
  const k = prog(t, T.cta + 0.2, 1.0);
  const size = lerp(56, 240, k);
  const cx = lerp(W - MARGIN - 34 - 28, 540, k);
  const cy0 = lerp(336, 700, k);
  const glint = clamp((t - 3.2) / 1.1);
  return (
    <div style={{position: 'absolute', left: cx - size / 2, top: cy0 - size / 2, width: size, height: size, opacity: a0 * lerp(0.85, 1, k)}}>
      <Img src={staticFile('unimathe-logo.webp')} style={{width: size, height: size, borderRadius: size * 0.223, boxShadow: `0 ${10 + 20 * k}px ${30 + 60 * k}px rgba(30,139,219,${0.25 + 0.2 * k})`, display: 'block'}} />
      {glint > 0 && glint < 1 ? (
        <div style={{position: 'absolute', inset: 0, borderRadius: size * 0.223, background: `linear-gradient(115deg, rgba(255,255,255,0) ${glint * 140 - 40}%, rgba(255,255,255,.55) ${glint * 140 - 20}%, rgba(255,255,255,0) ${glint * 140}%)`}} />
      ) : null}
    </div>
  );
};

const Centered: React.FC<{y: number; at: number; size: number; color?: string; weight?: number; children: React.ReactNode}> = ({y: Y, at: at0, size, color = C.txt, weight = 800, children}) => {
  const t = useSec();
  const p = easeOutExpo(clamp((t - at0) / 0.5));
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: Y, textAlign: 'center', fontFamily: F.display, fontWeight: weight, fontSize: size, letterSpacing: weight >= 800 ? '-.035em' : '-.01em', color, opacity: p, transform: `translateY(${(1 - p) * 24}px)`, textShadow: shadow}}>
      {children}
    </div>
  );
};

const Outro: React.FC = () => {
  const t = useSec();
  if (t < T.cta) return null;
  return (
    <AbsoluteFill>
      <Centered y={420} at={T.cta + 0.1} size={46} weight={700} color={C.txt2}>
        Understand higher math
      </Centered>
      <Centered y={846} at={T.unimathe - 0.3} size={104}>
        UniMath
      </Centered>
      <Centered y={980} at={T.ios - 0.15} size={44} weight={700} color={C.txt}>
        For <span style={{color: SB}}>iOS</span> &amp; <span style={{color: EX}}>Android</span>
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
  if (!c) return null;
  const o = clamp((t - c.from) / 0.12) * clamp((c.to - t) / 0.12);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1450, display: 'flex', justifyContent: 'center', opacity: o}}>
      <div style={{maxWidth: 820, padding: '8px 18px', borderRadius: 12, background: 'rgba(7,8,26,.62)', fontFamily: F.body, fontWeight: 500, fontSize: 30, lineHeight: 1.3, color: 'rgba(243,244,251,.88)', textAlign: 'center', textWrap: 'balance'}}>{c.text}</div>
    </div>
  );
};

const Flash: React.FC = () => {
  const t = useSec();
  const fl = Math.max(bump(t, tLock, 0.4) * 0.5, bump(t, T.exakt + 0.3, 0.5) * 0.7);
  return fl > 0 ? <AbsoluteFill style={{background: C.txt, opacity: 0.07 * fl}} /> : null;
};

/* ---------- Ton ---------- */

const SFX: [number, string, number][] = [
  [0.0, 'click', 0.3],
  [PRESS[1][1] + 0.1, 'click', 0.26],
  [PRESS[2][1] + 0.1, 'click', 0.26],
  [PRESS[3][1] + 0.1, 'click', 0.3],
  [T.ergebnis + 0.05, 'accent_small', 0.22],
  [T.zoom - 0.05, 'whoosh', 0.34],
  [T.zeitraffer - 0.1, 'rise', 0.22],
  [T.zeitraffer + 13 * 0.11, 'accent_small', 0.2],
  [T.istX, 'whoosh', 0.2],
  [T.x3, 'click', 0.26],
  [T.fak3 + 0.35, 'whoosh', 0.2],
  [T.x5, 'click', 0.26],
  [T.naehert - 0.5, 'whoosh', 0.2],
  [T.jeder, 'click', 0.26],
  ...STEPS.filter(([d]) => d >= 9 && d <= 25).map(([, at]) => [at, 'tick', 0.18] as [number, string, number]),
  [tLock, 'accent_small', 0.26],
  [T.exakt - 0.1, 'accent', 0.28],
  [T.taylorWort - 0.15, 'swell', 0.22],
  [T.faszin, 'whoosh', 0.24],
  [T.expo + 0.2, 'rise', 0.18],
  [T.kosinus + 0.2, 'rise', 0.18],
  [T.rechenop, 'accent_small', 0.2],
  [T.cta, 'swell', 0.3],
  [T.ios, 'tick', 0.2],
  [T.android, 'tick', 0.2],
];

/* ---------- Komposition ---------- */

export type TAYProps = {music: boolean; voice: boolean};

export const VideoTAY: React.FC<TAYProps> = ({music, voice}) => {
  useTexFonts();
  const ready = useTexReady();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Backdrop gx={540} gy={1000} strength={0.85} />
      <Graph />
      {ready ? (
        <>
          <ZoneLabels />
          <Readout />
          <Formulas />
          <TeaserRow />
        </>
      ) : null}
      <Calculator />
      <Outro />
      <LogoMark />
      <Subtitles />
      <Flash />
      <Grain />
      {SFX.map(([t0, name, vol], i) => (
        <Sequence key={`sfx-${i}`} from={sec(Math.max(0, t0))} durationInFrames={sec(3.5)} layout="none">
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol * (voice ? 0.55 : 0.8)} />
        </Sequence>
      ))}
      {music ? <Audio src={staticFile(MUSIC)} volume={voice ? 0.2 : 0.5} /> : null}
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

export const TAY_TOTAL = TOTAL;
