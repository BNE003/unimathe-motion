// Klausurvideo „Integral durch Symmetrie“ (Mathe 2): ∫₀¹ x⁵/(x⁵+(1−x)⁵) dx = 1/2 ohne Stammfunktion.
// Weg: Rätsel mit drei Antworten → echte Kurve im Einheitsquadrat → Spiegelung an x = 1/2 → Werte an jeder Stelle
// addieren → gelbe Streifen füllen das Quadrat → Rechnung → 2I = 1 → Exponent 100.
// Kurven, Flächen, Strecken und Zahlen kommen aus symmetry.ts.
// Farben: Blau = f(x), Gelb = f(1−x), Türkis = Achse und Hilfslinien, Grün = Ergebnis, sonst Weiß.
import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import 'katex/dist/katex.min.css';
import {C, H, W} from '../theme';
import {F, useTexFonts} from '../fonts';
import {bump, clamp, easeInOutCubic, easeOutCubic, lerp, sec, springOS} from '../math';
import {Backdrop, Grain, Tex, useSec} from '../ui';
import {A as SA, E as SE, MUSIC, T, V, VOICE, VOICE_PIECES} from './timeline';
import {Atom, atomAt, frac, hide, layoutState, MAX_W, mix, MState, Morph, Node, rgba, Row, shadow, show, useTexReady} from './kit';
import {ease} from './common';
import {AppPill, Cta, GridBg, LogoCta, Subtitles} from './shell';
import {EXPONENTS, f, N0, samples, show3, STOPS} from './symmetry';

/* ---------- Farben, Helfer ---------- */

const BL = '#55ADFF';
const YE = C.eig;
const TQ = '#2FF3EE';
const GN = '#7BEA9C';
const WH = C.txt;
const CX = 520;
const tq = (s: string) => `\\textcolor{${TQ}}{${s}}`;

type P2 = {x: number; y: number};
const a = (id: string, tex: string, color: string = WH, extra: Partial<Atom> = {}): Atom => ({id, tex, color, ...extra});
const ctaOut = (t: number) => ease(t, T.cta - 0.5, 0.35);

// Verlauf mit weichen Übergängen: [Zeit, neuer Wert, Dauer]
type Key = [number, number, number?];
const kv = (t: number, v0: number, keys: Key[]) => keys.reduce((v, [at, to, d]) => (t <= at ? v : lerp(v, to, easeInOutCubic(clamp((t - at) / (d ?? 0.5))))), v0);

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
const Line: React.FC<{y: number; o: number; size?: number; color?: string; weight?: number; children: React.ReactNode}> = ({y, o, size = 38, color = C.vec, weight = 500, children}) =>
  o <= 0.01 ? null : <div style={{position: 'absolute', left: CX - 440, width: 880, top: y, transform: `translateY(-50%) translateY(${(1 - o) * 12}px)`, opacity: o, textAlign: 'center', whiteSpace: 'nowrap', fontFamily: F.body, fontWeight: weight, fontSize: size, color, textShadow: shadow}}>{children}</div>;

/* ---------- Lage des Einheitsquadrats ---------- */

type Box = {x: number; y: number; s: number}; // linke obere Ecke, Seitenlänge; beide Achsen haben denselben Maßstab
type BKey = {at: number; dur?: number; b: Box};
const BIG: Box = {x: 200, y: 545, s: 640};
const SMALL: Box = {x: 390, y: 318, s: 270};
const BXS: BKey[] = [
  {at: -1, b: {x: 200, y: 555, s: 640}},
  {at: T.ers, dur: 0.8, b: {x: 225, y: 632, s: 590}},
  {at: T.gleich, dur: 0.85, b: {x: 118, y: 770, s: 340}},
  {at: T.zusammen, dur: 0.85, b: BIG},
  {at: T.rech, dur: 0.85, b: SMALL},
  {at: T.quad, dur: 0.85, b: {x: 250, y: 385, s: 510}},
  {at: T.erg - 0.1, dur: 0.85, b: SMALL},
  {at: T.twist, dur: 0.85, b: {x: 205, y: 566, s: 630}},
];
const YOFF = 464; // Abstand der gelben Kopie, solange beide Flächen nebeneinander stehen
const boxAt = (t: number, yellow = false): Box => {
  let k = 0;
  BXS.forEach((q, i) => {
    if (t >= q.at) k = i;
  });
  const q = BXS[k];
  const p = BXS[Math.max(0, k - 1)];
  const e = k === 0 ? 1 : easeInOutCubic(clamp((t - q.at) / (q.dur ?? 0.8)));
  const off = (i: number) => (yellow && BXS[i].at === T.gleich ? YOFF : 0);
  return {x: lerp(p.b.x + off(Math.max(0, k - 1)), q.b.x + off(k), e), y: lerp(p.b.y, q.b.y, e), s: lerp(p.b.s, q.b.s, e)};
};
const at = (b: Box, x: number, y: number): P2 => ({x: b.x + x * b.s, y: b.y + (1 - y) * b.s});

/* ---------- Exponent n(t) ---------- */

const NT = [T.n10, T.n25, T.n50, T.n100];
const ND = 0.5;
const expo = (t: number) => Math.exp(kv(t, Math.log(N0), NT.map((q, i): Key => [q, Math.log(EXPONENTS[i + 1]), ND])));

/* ---------- Bewegungen der gelben Kopie ---------- */

const FLIP = 1.6;
const flip = (t: number) => Math.PI * easeInOutCubic(clamp((t - T.klapp) / FLIP)); // 0 = Original, π = gespiegelt
const WAVE = 1.15; // Laufzeit der Welle von links nach rechts
const LIFT = 0.95;
const lift = (t: number, x: number) => easeInOutCubic(clamp((t - T.welle - clamp((x - 0.3) / 0.62) * WAVE) / LIFT));
const NS = 40; // Streifen
const gapPx = (t: number) => kv(t, 0, [[T.streifen, 1, 0.45], [T.voll, 0, 0.35]]);

const pts = (p: P2[]) => p.map((q) => `${q.x.toFixed(2)},${q.y.toFixed(2)}`).join(' ');

/* ---------- Achsen ---------- */

const Axes: React.FC<{b: Box; o: number; grow?: number; full?: number}> = ({b, o, grow = 1, full = 0}) => {
  if (o <= 0.01) return null;
  const k = b.s / 640;
  const o0 = at(b, 0, 0);
  const ex = (b.s + 46 * k) * grow;
  const lab = Math.max(24, 40 * k);
  const la = clamp(grow * 2 - 1);
  const c = at(b, 1, 1);
  return (
    <>
      <Svg o={o}>
        <g stroke={C.vec} strokeLinecap="round" fill="none">
          {[1, 2, 3].map((i) => (
            <g key={i} strokeOpacity={0.16 * la} strokeWidth={1.5}>
              <line x1={at(b, i / 4, 0).x} x2={at(b, i / 4, 0).x} y1={o0.y} y2={c.y} />
              <line x1={o0.x} x2={c.x} y1={at(b, 0, i / 4).y} y2={at(b, 0, i / 4).y} />
            </g>
          ))}
          <path d={`M ${o0.x} ${c.y} H ${c.x} V ${o0.y}`} strokeOpacity={(0.45 + 0.4 * full) * la} strokeWidth={2 + 2 * full} strokeDasharray={full > 0.5 ? undefined : '4 10'} stroke={full > 0.5 ? WH : C.vec} />
          <line x1={o0.x} y1={o0.y} x2={o0.x + ex} y2={o0.y} strokeWidth={3.5} />
          <line x1={o0.x} y1={o0.y} x2={o0.x} y2={o0.y - ex} strokeWidth={3.5} />
          <path d={`M ${o0.x + ex - 12} ${o0.y - 9} l 12 9 l -12 9`} strokeWidth={3.5} strokeOpacity={la} />
          <path d={`M ${o0.x - 9} ${o0.y - ex + 12} l 9 -12 l 9 12`} strokeWidth={3.5} strokeOpacity={la} />
        </g>
      </Svg>
      <Num x={o0.x - 24 * Math.max(k, 0.7)} y={o0.y + 30 * Math.max(k, 0.75)} tex="0" size={lab} color={C.vec} o={o * la} />
      <Num x={c.x} y={o0.y + 32 * Math.max(k, 0.75)} tex="1" size={lab} color={WH} o={o * la} />
      <Num x={o0.x - 28 * Math.max(k, 0.75)} y={c.y} tex="1" size={lab} color={WH} o={o * la} />
    </>
  );
};

/* ---------- Kurven und Flächen ---------- */

const Plot: React.FC = () => {
  const t = useSec();
  const n = expo(t);
  const xs = useMemo(() => samples(n), [n]);
  const o = 1 - ctaOut(t);
  if (t < T.schau || o <= 0.01) return null;
  const b = boxAt(t);
  const y = boxAt(t, true);
  const k = b.s / 640;
  const lw = Math.max(4, 7 * k);
  const draw = easeInOutCubic(clamp((t - T.kurve) / 1.9));
  const fill = easeInOutCubic(clamp((t - T.blau) / 1.2));
  const th = flip(t);
  const flat = th >= Math.PI - 1e-6;
  const strips = t >= T.streifen;
  const done = t >= T.voll + 0.35;

  // Blau
  const vis = xs.filter((x) => x <= draw);
  if (draw > 0 && draw < 1) vis.push(draw);
  const blueLine = vis.map((x) => at(b, x, f(x, n)));
  const fx = xs.filter((x) => x <= fill);
  if (fill > 0 && fill < 1) fx.push(fill);
  const blueArea = fill > 0 ? [at(b, 0, 0), ...fx.map((x) => at(b, x, f(x, n))), at(b, fx[fx.length - 1], 0)] : [];
  const flash = Math.max(bump(t, T.voll + 0.2, 1.1), bump(t, T.ii - 0.05, 0.8) * 0.7, bump(t, T.zwei, 1.0) * 0.5);
  const blueO = kv(t, 0.5, [[T.kopie, 0.26, 0.5], [T.gleich, 0.5, 0.6], [T.zusammen + 0.3, 0.12, 0.6], [T.streifen, 0.62, 0.45], [T.voll, 0.66, 0.3]]) + 0.22 * flash;

  // Gelb: umklappen um x = 1/2, wie eine Buchseite (leichte Perspektive), danach senkrecht nach oben
  const pose = (x: number, v: number): P2 => {
    if (th <= 0 || flat) return at(y, flat ? 1 - x : x, v);
    const u = (x - 0.5) * Math.cos(th);
    const z = (x - 0.5) * Math.sin(th);
    const s = 1 / (1 - 0.2 * z);
    return at(y, 0.5 + u * s, 0.5 + (v - 0.5) * s);
  };
  const yIn = ease(t, T.kopie, 0.5);
  const yO = kv(t, 0, [[T.kopie, 0.42, 0.5], [T.gleich, 0.5, 0.6], [T.zusammen + 0.3, 0.12, 0.6], [T.streifen, 0.72, 0.45], [T.voll, 0.66, 0.3]]) + 0.22 * flash;
  const g = gapPx(t) * 5 * k;
  const lifted = (x: number) => (strips ? lift(t, x) * f(x, n) : 0);
  // gelbe Kurve: in der Endlage über x geschrieben, y = f(1−x) + Anhebung
  const yelLine = strips ? xs.map((x) => at(y, x, f(1 - x, n) + lifted(x))) : xs.map((x) => pose(x, f(x, n)));
  const yelArea = strips ? [] : [pose(0, 0), ...yelLine, pose(1, 0)];
  const slices =
    strips && !done
      ? Array.from({length: NS}, (_, i) => {
          const x0 = i / NS;
          const x1 = (i + 1) / NS;
          const inner = [x0, ...xs.filter((x) => x > x0 && x < x1), x1];
          const mid = at(y, (x0 + x1) / 2, 0).x;
          const w = (1 / NS) * y.s;
          const sq = (p: P2): P2 => ({x: mid + (p.x - mid) * ((w - g) / w), y: p.y});
          return [...inner.map((x) => sq(at(y, x, lifted(x)))), ...inner.slice().reverse().map((x) => sq(at(y, x, f(1 - x, n) + lifted(x))))];
        })
      : [];
  const top = done ? [...xs.map((x) => at(b, x, f(x, n))), at(b, 0, 1)] : [];
  const lineO = kv(t, 1, [[T.voll, 0.0, 0.4]]);
  const fullK = ease(t, T.voll, 0.4);
  const grow = easeInOutCubic(clamp((t - T.schau - 0.35) / 0.9));
  const two = kv(t, 0, [[T.gleich + 0.1, 1, 0.5], [T.zusammen + 0.35, 0, 0.4]]);
  const head = blueLine[blueLine.length - 1];
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <Axes b={b} o={1} grow={grow} full={fullK} />
      <Axes b={y} o={two} />
      <Svg>
        <defs>
          <linearGradient id="gb" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#6FBCFF" />
            <stop offset="1" stopColor="#2F86E6" />
          </linearGradient>
          <linearGradient id="gy" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#FFD27A" />
            <stop offset="1" stopColor="#F0A92B" />
          </linearGradient>
        </defs>
        {blueArea.length ? <polygon points={pts(blueArea)} fill="url(#gb)" fillOpacity={clamp(blueO)} /> : null}
        {yelArea.length && yO > 0.01 ? <polygon points={pts(yelArea)} fill="url(#gy)" fillOpacity={clamp(yO)} /> : null}
        {slices.map((s, i) => (
          <polygon key={i} points={pts(s)} fill="url(#gy)" fillOpacity={clamp(yO)} />
        ))}
        {top.length ? <polygon points={pts(top)} fill="url(#gy)" fillOpacity={clamp(yO)} /> : null}
        {yIn > 0.01 && lineO > 0.01 ? <polyline points={pts(yelLine)} fill="none" stroke={YE} strokeWidth={lw} strokeLinejoin="round" strokeLinecap="round" opacity={yIn * lineO} style={{filter: `drop-shadow(0 0 ${10 * k}px ${rgba(YE, 0.8)})`}} /> : null}
        {blueLine.length > 1 ? <polyline points={pts(blueLine)} fill="none" stroke={fullK > 0.5 ? '#EAF5FF' : BL} strokeWidth={lw} strokeLinejoin="round" strokeLinecap="round" style={{filter: `drop-shadow(0 0 ${10 * k}px ${rgba(BL, 0.9)})`}} /> : null}
        {draw > 0.002 && draw < 1 && head ? <circle cx={head.x} cy={head.y} r={12} fill="#fff" style={{filter: `drop-shadow(0 0 16px ${BL})`}} /> : null}
        {flash > 0.01 ? <rect x={b.x} y={b.y} width={b.s} height={b.s} fill="none" stroke="#fff" strokeWidth={5 + 6 * flash} opacity={flash} style={{filter: 'drop-shadow(0 0 22px #fff)'}} /> : null}
      </Svg>
      <PlotLabels />
    </div>
  );
};

const PlotLabels: React.FC = () => {
  const t = useSec();
  const b = boxAt(t);
  const y = boxAt(t, true);
  const k = b.s / 640;
  // Durchgangspunkte beim Zeichnen
  const dots: [number, number, number][] = [[0, 0, T.kurve], [0.5, 0.5, T.kurve + 0.95], [1, 1, T.kurve + 1.85]];
  const dO = hide(t, T.ers, 0.4);
  // I in Blau
  const iB = show(t, T.labelI, 0.5);
  const iO = kv(t, 1, [[T.zusammen, 0, 0.35], [T.voll + 0.35, 1, 0.5]]);
  const iY = kv(t, 0, [[T.klapp + FLIP - 0.15, 1, 0.45], [T.zusammen, 0, 0.35], [T.voll + 0.35, 1, 0.5]]);
  const g = Math.max(bump(t, T.labelI, 1.0), bump(t, T.gleich + 1.1, 1.4) * 0.8, bump(t, T.sub + 0.3, 1.4), bump(t, T.ii, 1.0));
  // Beschriftung im Twist: beide Flächen bleiben 1/2
  const half = ease(t, T.twist + 0.5, 0.4);
  const size = Math.max(54, 118 * k);
  const pB = at(b, 0.75, 0.31);
  const pY = at(y, 0.25, 0.31);
  const full = t > T.voll;
  const pB2 = at(b, 0.74, 0.3);
  const pY2 = at(y, 0.26, 0.7);
  const cB = full ? pB2 : pB;
  const cY = full ? pY2 : pY;
  const defO = show(t, T.labelI + 0.5, 0.45) * hide(t, T.ers - 0.1, 0.3);
  const nameO = kv(t, 0, [[T.klapp + FLIP - 0.2, 1, 0.45], [T.gleich - 0.15, 0, 0.3], [T.zusammen + 0.8, 1, 0.4], [T.linie - 0.1, 0, 0.3]]);
  const nB = at(b, 0.83, 0.72);
  const nY = at(y, 0.2, 0.72);
  // Achse
  const ax = ease(t, T.geo + 0.05, 0.6) * hide(t, T.gleich, 0.35);
  const pair = show(t, T.geo + 0.6, 0.4) * hide(t, T.klapp + 0.2, 0.35);
  const p0 = at(b, 0.2, 0);
  const p1 = at(b, 0.8, 0);
  const top = at(b, 0.5, 1);
  const bot = at(b, 0.5, 0);
  const run = ease(t, T.geo + 0.7, 0.7);
  const eq = show(t, T.gleich + 0.75, 0.4) * hide(t, T.zusammen - 0.05, 0.25);
  // Seitenlängen
  const side = show(t, T.quad + 0.8, 0.45) * hide(t, T.erg - 0.2, 0.3);
  const sideG = bump(t, T.int1 - 0.2, 1.4);
  return (
    <>
      <Svg o={dO}>
        {dots.map(([x, v, t0], i) => {
          const p = at(b, x, v);
          const s = springOS(clamp((t - t0) / 0.5));
          return s > 0 ? <circle key={i} cx={p.x} cy={p.y} r={11 * s} fill={C.bg} stroke={BL} strokeWidth={5} /> : null;
        })}
      </Svg>
      <Num x={at(b, 0.5, 0.5).x + 118} y={at(b, 0.5, 0.5).y + 4} tex="(\tfrac12,\tfrac12)" size={38} color={C.vec} o={show(t, T.kurve + 1.0, 0.4) * hide(t, T.blau + 0.25, 0.3)} />
      <Num x={cB.x} y={cB.y - (defO > 0 ? 34 * defO : 0)} tex="I" size={size} o={iB * iO * (1 - half)} glow={g} />
      <Num x={cY.x} y={cY.y} tex="I" size={size} o={iY * (1 - half)} glow={g} />
      <Num x={cB.x} y={cB.y + 62} tex="=\int_0^1\! f(x)\,dx" size={40} o={defO} />
      <Num x={cB.x} y={cB.y} tex="I=\tfrac12" size={82} o={half} />
      <Num x={cY.x} y={cY.y} tex="I=\tfrac12" size={82} o={half} />
      <Num x={nB.x} y={nB.y} tex="f(x)" size={44} color={BL} o={nameO} />
      <Num x={nY.x} y={nY.y} tex="f(1-x)" size={44} color={YE} o={nameO} />
      <Num x={520} y={at(b, 0, 0.5).y} tex="=" size={86} o={eq} glow={bump(t, T.gleich + 1.1, 1.2)} />
      <Svg o={ax > 0 ? 1 : 0}>
        <line x1={bot.x} y1={bot.y - 2} x2={bot.x} y2={lerp(bot.y - 2, top.y - 22, ease(t, T.geo + 0.05, 0.6))} stroke={TQ} strokeWidth={5} strokeDasharray="16 13" strokeLinecap="round" opacity={hide(t, T.gleich, 0.35)} style={{filter: `drop-shadow(0 0 9px ${TQ})`}} />
        <g opacity={pair}>
          <path d={`M ${p0.x} ${p0.y - 14} Q ${bot.x} ${p0.y - 150} ${p1.x} ${p1.y - 14}`} fill="none" stroke={TQ} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray={`${run} 1`} />
          <circle cx={p0.x} cy={p0.y} r={11} fill={TQ} />
          <circle cx={p1.x} cy={p1.y} r={11 * clamp(run * 3 - 2)} fill={TQ} />
        </g>
      </Svg>
      <Num x={bot.x} y={bot.y + 40} tex="\tfrac12" size={44} color={TQ} o={ax} />
      <Num x={p0.x} y={p0.y + 40} tex="x" size={46} color={TQ} o={pair} />
      <Num x={p1.x} y={p1.y + 40} tex="1-x" size={46} color={TQ} o={pair * clamp(run * 3 - 2)} />
      {/* Seitenlängen 1 und 1, die Zahl steht mitten in der Maßlinie */}
      <Svg o={side}>
        <g stroke={WH} strokeWidth={3.5} strokeLinecap="round" opacity={0.6 + 0.4 * sideG}>
          {[[0, 0.5 - 0.07], [0.5 + 0.07, 1]].map(([u, v], i) => (
            <g key={i}>
              <line x1={b.x + b.s + 54} x2={b.x + b.s + 54} y1={b.y + u * b.s} y2={b.y + v * b.s} />
              <line x1={b.x + u * b.s} x2={b.x + v * b.s} y1={b.y - 46} y2={b.y - 46} />
              <line x1={b.x + b.s + 43} x2={b.x + b.s + 65} y1={b.y + i * b.s} y2={b.y + i * b.s} />
              <line x1={b.x + i * b.s} x2={b.x + i * b.s} y1={b.y - 57} y2={b.y - 35} />
            </g>
          ))}
        </g>
      </Svg>
      <Num x={b.x + b.s + 54} y={b.y + b.s / 2} tex="1" size={52} o={side} glow={sideG} />
      <Num x={b.x + b.s / 2} y={b.y - 46} tex="1" size={52} o={side} glow={sideG} />
    </>
  );
};

/* ---------- Szene 4: Werte an einer Stelle addieren ---------- */

// dunkler Grund hinter den Zahlen, damit die Kurven nicht durch die Ziffern laufen
const Chip: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (o <= 0.01 ? null : <div style={{position: 'absolute', left: x - 72, top: y - 32, width: 144, height: 64, borderRadius: 18, background: 'rgba(9,10,32,.82)', opacity: o}} />);
const STOP = [T.s1, T.s2, T.s3];
// Zeiten innerhalb eines Halts; der erste ist langsamer
const ST = [
  {b: 0, y: 0.45, up: 1.15, d: 0.75, sum: 1.85},
  {b: 0, y: 0.2, up: 0.55, d: 0.6, sum: 1.1},
  {b: 0, y: 0.18, up: 0.5, d: 0.55, sum: 1.0},
];
const sweepX = (t: number) =>
  kv(t, 0, [
    [T.linie, STOPS[0], T.s1 - T.linie - 0.05],
    [T.s2 - 0.5, STOPS[1], 0.45],
    [T.s3 - 0.5, STOPS[2], 0.45],
    [T.lauf, 0.92, 0.75],
    [T.lauf + 0.75, 0.06, 1.05],
  ]);
const Sweep: React.FC = () => {
  const t = useSec();
  const o = show(t, T.linie - 0.1, 0.3) * hide(t, T.streifen - 0.05, 0.3);
  if (o <= 0.01) return null;
  const b = boxAt(t);
  const x = sweepX(t);
  const px = at(b, x, 0).x;
  const y0 = b.y + b.s;
  const fb = f(x);
  const fy = f(1 - x);
  let k = -1;
  STOP.forEach((s, i) => {
    if (t >= s - 0.35) k = i; // erst nach dem Ausblenden der vorigen Strecke
  });
  const live = t >= T.lauf;
  let gb = 1;
  let gy = 1;
  let up = 1;
  let vO = 0;
  if (!live && k >= 0) {
    const s = STOP[k];
    const q = ST[k];
    const out = k < 2 ? hide(t, STOP[k + 1] - 0.55, 0.2) : 1;
    gb = ease(t, s + q.b, 0.4) * out;
    gy = ease(t, s + q.y, 0.45) * out;
    up = ease(t, s + q.up, q.d);
    vO = out;
  } else if (!live) {
    gb = gy = up = 0;
  }
  if (t < T.s1) gb = gy = up = 0;
  const hb = fb * b.s * gb;
  const hy = fy * b.s * gy;
  const yb = y0 - up * fb * b.s; // Fuß der gelben Strecke
  const wy = lerp(44, 34, up);
  const wb = lerp(22, 34, up);
  const touch = live ? 1 : k >= 0 && t >= STOP[k] ? bump(t, STOP[k] + ST[k].up + ST[k].d - 0.08, 0.7) : 0;
  const lab = (i: number) => (k >= 0 ? show(t, STOP[k] + (i ? ST[k].y : ST[k].b) + 0.2, 0.3) : 0) * vO * (live ? hide(t, T.lauf - 0.1, 0.2) : 1);
  const kk = Math.max(0, k);
  const Lx = k >= 0 && t >= T.linie ? STOPS[kk] : 0;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <Svg>
        <line x1={px} x2={px} y1={y0 + 12} y2={b.y - 16} stroke={TQ} strokeWidth={4} strokeLinecap="round" style={{filter: `drop-shadow(0 0 9px ${TQ})`}} />
        <line x1={b.x} x2={b.x + b.s} y1={b.y} y2={b.y} stroke="#fff" strokeWidth={3 + 4 * touch} opacity={0.35 + 0.65 * touch} style={{filter: `drop-shadow(0 0 ${14 * touch}px #fff)`}} />
        {hy > 0.5 ? <rect x={px - wy / 2} y={yb - hy} width={wy} height={hy} rx={5} fill={YE} style={{filter: `drop-shadow(0 0 10px ${rgba(YE, 0.6)})`}} /> : null}
        {hb > 0.5 ? <rect x={px - wb / 2} y={y0 - hb} width={wb} height={hb} rx={5} fill={BL} style={{filter: `drop-shadow(0 0 10px ${rgba(BL, 0.6)})`}} /> : null}
        <circle cx={px} cy={y0 - fb * b.s} r={9} fill="#fff" stroke={BL} strokeWidth={5} opacity={up > 0.05 ? 0 : 1} />
        <circle cx={px} cy={y0 - fy * b.s} r={9} fill="#fff" stroke={YE} strokeWidth={5} opacity={up > 0.05 ? 0 : 1} />
      </Svg>
      <Chip x={px - 100} y={Math.min(y0 - 36, y0 - hb / 2)} o={lab(0)} />
      <Chip x={px + 102} y={Math.min(y0 - 36 - up * fb * b.s, yb - hy / 2)} o={lab(1)} />
      <Num x={px - 100} y={Math.min(y0 - 36, y0 - hb / 2)} tex={show3(f(Lx))} size={48} color={BL} o={lab(0)} />
      <Num x={px + 102} y={Math.min(y0 - 36 - up * fb * b.s, yb - hy / 2)} tex={show3(f(1 - Lx))} size={48} color={YE} o={lab(1)} />
      <Num x={px} y={y0 + 46} tex={live || Math.abs(x - Lx) > 1e-3 ? 'x' : `x=${`${Lx}`.replace('.', '{,}')}`} size={46} color={TQ} />
    </div>
  );
};

/* ---------- Formelzeile, die Atom für Atom entsteht ---------- */

type Src = P2 & {s: number};
const Assemble: React.FC<{nodes: Node[]; y: number; size: number; cx?: number; at: Record<string, number>; src?: Record<string, Src>; o?: number; dur?: number; glow?: Record<string, number>}> = ({nodes, y, size, cx = CX, at: when, src = {}, o = 1, dur = 0.55, glow = {}}) => {
  const t = useSec();
  if (o <= 0.01) return null;
  const L = layoutState({at: 0, nodes}, cx, y, size).atoms;
  return (
    <>
      {Object.entries(L).map(([id, q]) => {
        const t0 = when[id];
        if (t0 === undefined || t < t0) return null;
        const c = q.a.color ?? WH;
        const s = src[id];
        const g = glow[id] ? bump(t, glow[id], 0.8) : 0;
        if (!s) return <Num key={id} x={q.x} y={q.y + (1 - show(t, t0, 0.35)) * 12} tex={q.a.tex} size={size} color={c} o={show(t, t0, 0.35) * o} glow={g} />;
        const e = easeInOutCubic(clamp((t - t0) / dur));
        return <Num key={id} x={lerp(s.x, q.x, e)} y={lerp(s.y, q.y, e)} tex={q.a.tex} size={size} color={c} k={lerp(s.s / size, 1, e)} o={clamp((t - t0) / 0.12) * o} glow={Math.max(g, Math.sin(Math.PI * e) * 0.6)} />;
      })}
    </>
  );
};
const HY1 = 346;
const HY2 = 436;
const HS1 = 52;
const HS2 = 68;
const dec = (v: number) => `${v}`.replace('.', '{,}');
const headA = (i: number): Node[] => [a('fb', `f(${dec(STOPS[i])})`, BL), a('p', '+'), a('fy', `f(${dec(+(1 - STOPS[i]).toFixed(1))})`, YE)];
const headB = (i: number): Node[] => [a('q', i === 1 ? '=' : '\\approx', WH, {pad: 0.2}), a('vb', show3(f(STOPS[i])), BL), a('p', '+'), a('vy', show3(f(1 - STOPS[i])), YE), a('e', '='), a('one', '1')];
const Heads: React.FC = () => {
  const t = useSec();
  if (t < T.s1 - 0.1 || t > T.lauf + 0.5) return null;
  const b = BIG;
  const y0 = b.y + b.s;
  return (
    <>
      {STOP.map((s, i) => {
        const q = ST[i];
        const o = hide(t, i < 2 ? STOP[i + 1] - 0.25 : T.lauf - 0.05, 0.2);
        const px = at(b, STOPS[i], 0).x;
        const hb = f(STOPS[i]) * b.s;
        const hy = f(1 - STOPS[i]) * b.s;
        const sum = s + q.sum;
        return (
          <React.Fragment key={i}>
            <Assemble nodes={headA(i)} y={HY1} size={HS1} at={{fb: s + q.b + 0.1, p: s + q.y, fy: s + q.y + 0.1}} o={o} />
            <Assemble
              nodes={headB(i)}
              y={HY2}
              size={HS2}
              at={{q: s + q.y + 0.1, vb: s + q.b + 0.45, p: s + q.y + 0.45, vy: s + q.y + 0.45, e: sum, one: sum + 0.05}}
              src={{vb: {x: px - 100, y: Math.min(y0 - 36, y0 - hb / 2), s: 48}, vy: {x: px + 102, y: Math.min(y0 - 36, y0 - hy / 2), s: 48}}}
              glow={{one: sum + 0.05}}
              o={o}
            />
          </React.Fragment>
        );
      })}
    </>
  );
};

/* ---------- Integral, Funktion, Ersetzung (Szenen 1–3) ---------- */

const abs = (nodes: Node[], y: number, s: number, cy0: number, size0: number, cx = CX): Row => ({nodes, dy: y - cy0, scale: s / size0, cx});
const pw = (n: number) => `^{${n}}`;
const X = (n = N0) => `x${pw(n)}`;
const M = (n = N0) => `(1-x)${pw(n)}`;
const den = (n: number = N0, id = 'd'): Node[] => [a(`${id}1`, X(n)), a(`${id}p`, '+', WH, {pad: 0.15}), a(`${id}2`, M(n))];
const INT = '\\displaystyle\\int_0^1';
const IY = 545;
const IS = 69;
const blueRow = (): Node[] => [a('f', 'f(x)', BL), a('e', '='), frac('F', [a('n', X(), BL)], den())];
const inner = (s: string) => `(1-${s})^5`;
// gelbe Zeile: Zähler, linker und rechter Teil des Nenners
const yelRow = (arg: string, n: string, d1: string, d2: string, extra: Partial<Atom> = {}, g2 = 0): Node[] => [
  a('gf', `f(${arg})`, YE, {from: 'f', ...extra}),
  a('ge', '=', WH, {from: 'e'}),
  frac('G', [a('gn', n, YE, {from: 'n', ...extra})], [a('g1', d1, WH, {from: 'd1', ...extra}), a('gp', '+', WH, {from: 'dp', pad: 0.15}), a('g2', d2, WH, {from: 'd2', ...extra, glow: g2})]),
];
const HB = 376;
const HG = 500;
const HS = 46;
const rows2 = (g: Node[]): Row[] => [abs(blueRow(), HB, HS, IY, IS), abs(g, HG, HS, IY, IS)];
const FQ: MState[] = [
  {at: -1, nodes: [a('I', 'I'), a('e', '='), a('int', INT), frac('F', [a('n', X())], den()), a('dx', '\\,dx')]},
  {at: T.schau, dur: 0.8, nodes: [], rows: [abs([a('f', 'f(x)', BL, {from: 'I'}), a('e', '='), frac('F', [a('n', X(), BL)], den())], 428, 70, IY, IS)]},
  {at: T.ers, dur: 0.75, nodes: [], rows: rows2(yelRow(tq('x'), `${tq('x')}^5`, `${tq('x')}^5`, inner(tq('x'))))},
  {at: T.neu, dur: 0.6, nodes: [], rows: rows2(yelRow(tq('1-x'), `(${tq('1-x')})^5`, `(${tq('1-x')})^5`, inner(`(${tq('1-x')})`)))},
  {at: T.auf1, dur: 0.6, nodes: [], rows: rows2(yelRow('1-x', '(1-x)^5', '(1-x)^5', tq('(1-1+x)^5'), {}, 0.7))},
  {at: T.auf2, dur: 0.6, nodes: [], rows: rows2(yelRow('1-x', '(1-x)^5', '(1-x)^5', 'x^5', {}, 0.5))},
  {at: T.geo, dur: 0.5, nodes: [], rows: rows2(yelRow('1-x', '(1-x)^5', '(1-x)^5', 'x^5'))},
];
const Formula: React.FC = () => {
  const t = useSec();
  if (t > T.zusammen + 0.5) return null;
  const sh = (t - 0.5) / 1.1;
  const so = clamp((t - T.keine) / 0.45);
  const stO = show(t, T.stamm, 0.45) * hide(t, T.schau - 0.15, 0.3);
  return (
    <>
      <div style={{position: 'absolute', left: 0, width: 1040, top: 312, textAlign: 'center', fontFamily: F.mono, fontWeight: 600, fontSize: 36, letterSpacing: '.1em', color: WH, opacity: 1 - ease(t, T.schau - 0.15, 0.35)}}>MATHE 2 KLAUSURAUFGABE</div>
      <Morph t={t} states={FQ} cx={CX} cy={IY} size={IS} o={hide(t, T.zusammen - 0.05, 0.35)} />
      {sh > 0 && sh < 1 ? <div style={{position: 'absolute', left: 100, top: 420, width: 840, height: 250, opacity: Math.sin(Math.PI * sh) * 0.8, maskImage: 'linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent)', background: `radial-gradient(130px 150px at ${easeInOutCubic(sh) * 840}px 50%, rgba(255,255,255,.2), rgba(255,255,255,0))`}} /> : null}
      <Line y={820} o={stO} size={40}>
        Stammfunktion
      </Line>
      <Num x={CX} y={915} tex="F(x)=\;?" size={96} o={stO * (1 - 0.45 * so)} />
      <Svg o={stO}>
        <line x1={345} y1={952} x2={lerp(345, 700, easeOutCubic(so))} y2={lerp(952, 872, easeOutCubic(so))} stroke={WH} strokeWidth={7} strokeLinecap="round" opacity={so > 0 ? 1 : 0} />
      </Svg>
    </>
  );
};

/* ---------- Antworten und Countdown ---------- */

const OPT: {l: string; tex: string}[] = [
  {l: 'A', tex: '\\frac{1}{5}'},
  {l: 'B', tex: '\\frac{1}{2}'},
  {l: 'C', tex: '1'},
];
const Options: React.FC<{y: number; from: number; step: number; out: number; solve?: number}> = ({y, from, step, out, solve}) => {
  const t = useSec();
  if (t < from || t > out + 0.6) return null;
  return (
    <>
      {OPT.map((q, i) => {
        const inn = springOS(clamp((t - from - i * step) / 0.55));
        const ou = ease(t, out + i * 0.06, 0.3);
        const s = solve ? ease(t, solve, 0.4) : 0;
        const right = i === 1;
        const c = right ? mix(C.vec, GN, s) : C.vec;
        const g = right && solve ? bump(t, solve, 1.2) : 0;
        const o = clamp(inn * 1.5) * (1 - ou) * (right ? 1 : 1 - 0.6 * s);
        const ck = solve && right ? springOS(clamp((t - solve - 0.12) / 0.5)) : 0;
        return o > 0.01 ? (
          <div key={i} style={{position: 'absolute', left: 250 + i * 270 - 121, top: y - 118, width: 242, height: 236, boxSizing: 'border-box', borderRadius: 34, border: `${3 + 1.5 * s * (right ? 1 : 0)}px solid ${rgba(c, right ? lerp(0.55, 1, s) : 0.55)}`, background: right && s > 0 ? `rgba(18,44,40,${0.72})` : 'rgba(20,22,52,.72)', boxShadow: right ? `0 0 ${20 * s + 60 * g}px ${rgba(GN, 0.3 * s + 0.35 * g)}` : 'none', opacity: o, transform: `perspective(900px) rotateX(${(1 - inn) * -80 + ou * 80}deg) scale(${1 + 0.06 * g})`}}>
            <div style={{position: 'absolute', left: 18, top: 16, width: 56, height: 56, borderRadius: 28, background: rgba(c, 0.22), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.display, fontWeight: 800, fontSize: 34, color: right ? mix(WH, GN, s) : WH}}>{q.l}</div>
            <Num x={128} y={128} tex={q.tex} size={i === 2 ? 100 : 82} color={right ? mix(WH, GN, s) : WH} />
            {ck > 0 ? (
              <svg width={64} height={64} viewBox="-32 -32 64 64" style={{position: 'absolute', right: 12, top: 12, overflow: 'visible', transform: `scale(${ck})`}}>
                <circle r={27} fill={GN} />
                <path d="M -12 1 l 8 9 l 16 -19" fill="none" stroke="#0B2A20" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : null}
          </div>
        ) : null;
      })}
    </>
  );
};
const RING = 3;
const Countdown: React.FC = () => {
  const t = useSec();
  const o = show(t, T.ring - 0.35, 0.35) * hide(t, T.ring + RING + 0.02, 0.2);
  if (o <= 0.01) return null;
  const p = clamp((t - T.ring) / RING);
  const n = Math.max(1, 3 - Math.floor(p * 3 - 1e-6));
  const loc = ((t - T.ring) % 1 + 1) % 1;
  const pop = t < T.ring ? 0 : Math.max(0, 1 - loc / 0.3);
  const r = 74;
  const U = 2 * Math.PI * r;
  return (
    <>
      <Svg o={o}>
        <circle cx={CX} cy={1165} r={r} fill="rgba(16,18,46,.5)" stroke="rgba(166,173,211,.25)" strokeWidth={9} />
        <circle cx={CX} cy={1165} r={r} fill="none" stroke={TQ} strokeWidth={9} strokeLinecap="round" strokeDasharray={`${U * (1 - p)} ${U}`} transform={`rotate(-90 ${CX} 1165)`} style={{filter: `drop-shadow(0 0 ${8 + 10 * pop}px ${TQ})`}} />
      </Svg>
      <div style={{position: 'absolute', left: CX - 100, width: 200, top: 1165, transform: `translateY(-50%) scale(${1 + 0.16 * pop})`, textAlign: 'center', opacity: o, fontFamily: F.display, fontWeight: 800, fontSize: 82, lineHeight: 1, color: WH}}>{n}</div>
    </>
  );
};

/* ---------- Szene 5: Rechnung ---------- */

const EY = 700;
const ES = 76;
const EF = 58;
const EY2 = 900;
const sumRow = (extra: Node[] = []): Node[] => [a('fb', 'f(x)', BL), a('pl', '+'), a('fy', 'f(1-x)', YE), ...extra];
const glowD = (g: number): Partial<Atom> => ({glow: g});
const PP = {pad: 0.15};
const twoFracs = (swap: boolean, g: number, gn = 0, dn?: number): Node[] => [
  frac('P', [a('n1', X(), BL, {...glowD(gn), from: 'fb'})], [a('p1', X(), WH, glowD(g)), a('pp', '+', WH, {...glowD(g), ...PP}), a('p2', M(), WH, glowD(g))]),
  a('mid', '+'),
  frac('Q', [a('n2', M(), YE, {...glowD(gn), from: 'fy'})], swap ? [a('q1', X(), WH, {...glowD(g), arc: dn ?? 8}), a('qp', '+', WH, {...glowD(g), ...PP, arc: dn}), a('q2', M(), WH, {...glowD(g), arc: dn ?? -64})] : [a('q2', M()), a('qp', '+', WH, PP), a('q1', X())]),
];
const oneFrac = (gn: number, gd: number): Node[] => [frac('P', [a('n1', X(), BL, glowD(gn)), a('mid', '+', WH, {...glowD(gn), ...PP}), a('n2', M(), YE, glowD(gn))], [a('p1', X(), WH, glowD(gd)), a('pp', '+', WH, {...glowD(gd), ...PP}), a('p2', M(), WH, glowD(gd))])];
const R1 = (extra?: Node[]) => abs(sumRow(extra), EY, ES, EY, ES);
const R2 = (n: Node[], s = EF) => abs(n, EY2, s, EY, ES);
const EQ: MState[] = [
  {at: T.lauf + 0.15, nodes: [], rows: [abs(sumRow([a('e', '='), a('one', '1')]), 425, ES, EY, ES)]},
  {at: T.rech, dur: 0.85, nodes: [], rows: [R1()]},
  {at: T.brueche, dur: 0.75, nodes: [], rows: [R1(), R2(twoFracs(false, 0))]},
  {at: T.tausch, dur: 0.6, nodes: [], rows: [R1(), R2(twoFracs(true, 0))]},
  {at: T.tausch + 0.62, dur: 0.35, nodes: [], rows: [R1(), R2(twoFracs(true, 0.8, 0, -84))]},
  {at: T.plus, dur: 0.85, into: {q1: 'p1', qp: 'pp', q2: 'p2'}, nodes: [], rows: [R1(), R2(oneFrac(0, 0), 84)]},
  {at: T.zaehler, dur: 0.35, nodes: [], rows: [R1(), R2(oneFrac(1, 0), 84)]},
  {at: T.nenner, dur: 0.35, nodes: [], rows: [R1(), R2(oneFrac(1, 1), 84)]},
  {at: T.eins - 0.25, dur: 0.6, into: {n1: 'one', mid: 'one', n2: 'one', p1: 'one', pp: 'one', p2: 'one'}, nodes: [], rows: [abs(sumRow([a('e', '='), a('one', '1', WH, {glow: 1, delay: 0.25})]), 800, 78, EY, ES)]},
  {at: T.sub, dur: 0.7, nodes: [], rows: [abs(sumRow([a('e', '='), a('one', '1')]), 676, 56, EY, ES)]},
];
const Calc: React.FC = () => {
  const t = useSec();
  // auf dem Weg nach unten kurz ausgeblendet, damit die Zeile nicht über das schrumpfende Quadrat läuft
  const o = hide(t, T.quad - 0.05, 0.35) * kv(t, 1, [[T.rech - 0.05, 0, 0.22], [T.rech + 0.6, 1, 0.3]]);
  if (t < EQ[0].at || o <= 0.01) return null;
  return <Morph t={t} states={EQ} cx={CX} cy={EY} size={ES} o={o} />;
};

// Substitution u = 1−x: das Minus tauscht die Grenzen zurück
const SY = 830;
const SY2 = 1010;
const SS = 74;
const IN = (id: string): Atom => a(id, '\\displaystyle\\int', WH, {pad: 0.33});
const S0 = T.sub;
const s2 = S0 + 1.5;
const s3 = S0 + 2.75;
const s4 = S0 + 3.75;
const lhs = (): Node[] => [IN('i1'), a('f1', 'f(1-x)', YE), a('dx1', '\\,dx')];
const rhs = (minus: boolean): Node[] => [a('eq', '='), ...(minus ? [a('mi', '-', WH, {pad: 0.1, color: TQ})] : []), IN('i2'), a('f2', 'f(u)', BL), a('du', '\\,du')];
const SQ: MState[] = [
  {at: S0 + 0.25, nodes: [], rows: [abs(lhs(), SY, SS, SY, SS)]},
  {at: s2, dur: 0.6, nodes: [], rows: [abs(lhs(), SY, SS, SY, SS), abs(rhs(true), SY2, SS, SY, SS)]},
  {at: s3, dur: 0.6, nodes: [], rows: [abs(lhs(), SY, SS, SY, SS), abs(rhs(false), SY2, SS, SY, SS)]},
  {at: s4, dur: 0.55, nodes: [], rows: [abs([...lhs(), a('eI', '=', WH, {pad: 0.4, delay: 0.3}), a('I1', 'I', WH, {delay: 0.35})], SY, SS, SY, SS), abs([...rhs(false), a('eJ', '=', WH, {pad: 0.4, delay: 0.3}), a('I2', 'I', WH, {delay: 0.35})], SY2, SS, SY, SS)]},
];
const Lim: React.FC<{id: string; swap: number; o: number; color?: string}> = ({id, swap, o, color = WH}) => {
  const t = useSec();
  const p = atomAt(SQ, t, id, CX, SY, SS);
  if (!p || o <= 0.01) return null;
  // swap = 0: unten 0, oben 1; swap = 1: unten 1, oben 0. Dazwischen laufen beide Zahlen im Kreis aneinander vorbei.
  const hi = {x: p.x + SS * 0.5, y: p.y - SS * 0.72};
  const lo = {x: p.x + SS * 0.16, y: p.y + SS * 0.86};
  const side = Math.sin(Math.PI * swap) * 26;
  return (
    <>
      <Num x={lerp(lo.x, hi.x, swap) - side} y={lerp(lo.y, hi.y, swap)} tex="0" size={42} color={color} o={o} />
      <Num x={lerp(hi.x, lo.x, swap) + side} y={lerp(hi.y, lo.y, swap)} tex="1" size={42} color={color} o={o} />
    </>
  );
};
const Subst: React.FC = () => {
  const t = useSec();
  const o = hide(t, T.quad - 0.05, 0.35);
  if (t < S0 || o <= 0.01) return null;
  const sw = 1 - easeInOutCubic(clamp((t - s3 - 0.05) / 0.6));
  const act = ease(t, s2, 0.3) * (1 - ease(t, s3 + 0.9, 0.4));
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      <Morph t={t} states={SQ} cx={CX} cy={SY} size={SS} />
      <Lim id="i1" swap={0} o={show(t, S0 + 0.25, 0.45)} />
      <Lim id="i2" swap={sw} o={show(t, s2, 0.45)} color={mix(WH, TQ, act)} />
      <Num x={CX} y={1165} tex={`u=1-x,\\qquad du=-dx`} size={54} color={TQ} o={show(t, S0 + 0.75, 0.45) * hide(t, s4 + 0.05, 0.35)} />
      <Line y={1165} o={show(t, s4 + 0.35, 0.4)} size={42} color={WH} weight={600}>
        Beide Flächen sind gleich groß.
      </Line>
    </div>
  );
};

/* ---------- Szene 6 und 7: 2I = 1, Ergebnis, Exponent 100 ---------- */

const GY = 1100;
const GS = 100;
const RY = 742;
const RS = 67;
const hf = (): Node => frac('hf', [a('h1', '1', GN)], [a('h2', '2', GN)], {color: GN});
const full = (n: number, y: number, s: number, d = 1): Row[] => [abs([a('int', INT, WH, {from: 'I'}), frac('F', [a('n', X(n), WH, {delay: 0.4 * d})], den(n).map((q) => ({...q, delay: 0.4 * d}) as Atom), {delay: 0.18 * d}), a('dx', '\\,dx', WH, {delay: 0.45 * d}), a('eq', '='), hf()], y, s, GY, GS)];
const TY = 410;
const TS = 59;
const GQ: MState[] = [
  {at: T.ii + 0.35, dur: 0.1, nodes: [a('I', 'I', BL), a('pl', '+'), a('J', 'I', YE)]},
  {at: T.int1, dur: 0.55, nodes: [a('I', 'I', BL), a('pl', '+'), a('J', 'I', YE), a('eq', '=', WH, {delay: 0.3}), a('h1', '\\displaystyle\\int_0^1\\! 1\\,dx', WH, {delay: 0.35})]},
  {at: T.eins2, dur: 0.5, nodes: [a('I', 'I', BL), a('pl', '+'), a('J', 'I', YE), a('eq', '='), a('h1', '1')]},
  {at: T.zwei, dur: 0.6, into: {J: 'I', pl: 'I'}, nodes: [a('h2', '2', WH), a('I', 'I'), a('eq', '='), a('h1', '1')]},
  {at: T.halb, dur: 0.65, nodes: [a('I', 'I'), a('eq', '='), frac('hf', [a('h1', '1', GN, {glow: 0.8})], [a('h2', '2', GN, {glow: 0.8, arc: -70})], {color: GN})]},
  {at: T.erg, dur: 0.85, nodes: [], rows: full(5, RY, RS)},
  {at: T.twist, dur: 0.8, nodes: [], rows: full(5, TY, TS, 0)},
  ...NT.map((q, i): MState => ({at: q, dur: ND, nodes: [], rows: full(EXPONENTS[i + 1], TY, TS, 0)})),
];
const Fly: React.FC<{tex: string; color: string; from: Src; to: Src; at: number; dur?: number}> = ({tex, color, from, to, at: t0, dur = 0.7}) => {
  const t = useSec();
  const q = (t - t0) / dur;
  if (q <= 0 || q >= 1) return null;
  const e = easeInOutCubic(q);
  const size = Math.max(from.s, to.s);
  return <Num x={lerp(from.x, to.x, e)} y={lerp(from.y, to.y, e)} tex={tex} size={size} color={mix(WH, color, e)} k={lerp(from.s, to.s, e) / size} glow={Math.sin(Math.PI * e) * 0.8} o={clamp(q / 0.15)} />;
};
const OPT_AT = T.erg + 1.15;
const SOLVE = T.erg + 2.05;
const Result: React.FC = () => {
  const t = useSec();
  const o = 1 - ctaOut(t);
  if (t < T.ii - 0.4 || o <= 0.01) return null;
  const q = BXS[5].b;
  const L = layoutState(GQ[0], CX, GY, GS).atoms;
  const R = layoutState(GQ[5], CX, GY, GS);
  const xs = Object.values(R.atoms);
  const x0 = Math.min(...xs.map((p) => p.x - p.w / 2)) - 34;
  const x1 = Math.max(...xs.map((p) => p.x + p.w / 2)) + 34;
  const bx = show(t, T.erg + 0.8, 0.45) * hide(t, T.twist - 0.05, 0.25);
  const g = bump(t, T.erg + 0.8, 1.2);
  const pB = at(q, 0.74, 0.3);
  const pY = at(q, 0.26, 0.7);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity: o}}>
      {bx > 0.01 ? <div style={{position: 'absolute', left: x0, width: x1 - x0, top: RY - 100, height: 206, boxSizing: 'border-box', borderRadius: 34, border: `4px solid ${rgba(GN, 0.7 + 0.3 * g)}`, background: 'rgba(12,34,30,.42)', boxShadow: `0 0 ${24 + 60 * g}px ${rgba(GN, 0.2 + 0.35 * g)}`, opacity: bx, transform: `scale(${0.96 + 0.04 * bx})`}} /> : null}
      <Fly tex="I" color={BL} from={{x: pB.x, y: pB.y, s: 100}} to={{x: L.I.x, y: L.I.y, s: GS}} at={T.ii - 0.3} />
      <Fly tex="I" color={YE} from={{x: pY.x, y: pY.y, s: 100}} to={{x: L.J.x, y: L.J.y, s: GS}} at={T.ii - 0.3} />
      <Morph t={t} states={GQ} cx={CX} cy={GY} size={GS} />
      <Options y={1018} from={OPT_AT} step={0.14} out={T.twist - 0.15} solve={SOLVE} />
      <Line y={1284} o={show(t, T.gilt - 0.2, 0.45)} size={40} color={WH} weight={600}>
        Gilt für jeden positiven Exponenten.
      </Line>
    </div>
  );
};

/* ---------- Blitz, Ton ---------- */

const Flash: React.FC = () => {
  const t = useSec();
  const fl = Math.max(bump(t, T.voll + 0.3, 0.5), bump(t, T.erg + 0.8, 0.4) * 0.6, bump(t, T.n100 + 0.4, 0.4) * 0.5);
  return fl > 0 ? <AbsoluteFill style={{background: C.txt, opacity: 0.08 * fl}} /> : null;
};

type S3 = [number, string, number];
const SFX: S3[] = [
  [0.02, 'click', 0.2],
  ...[0, 1, 2].map((i): S3 => [T.cards + i * 0.22, 'click', 0.2]),
  ...[0, 1, 2].map((i): S3 => [T.ring + i, 'tick', 0.3]),
  [T.ring + RING, 'accent_small', 0.24],
  [T.zu, 'whoosh', 0.14],
  [T.keine, 'collapse', 0.14],
  [T.schau + 0.1, 'whoosh', 0.16],
  [T.kurve, 'rise', 0.12],
  [T.blau + 0.1, 'whoosh', 0.14],
  [T.labelI, 'click', 0.18],
  [T.ers + 0.1, 'whoosh', 0.12],
  [T.neu + 0.2, 'click', 0.2],
  [T.auf1 + 0.2, 'tick', 0.16],
  [T.auf2 + 0.3, 'click', 0.2],
  [T.geo + 0.1, 'whoosh', 0.12],
  [T.klapp + 0.2, 'whoosh', 0.3],
  [T.klapp + FLIP - 0.15, 'lock', 0.22],
  [T.gleich + 0.1, 'whoosh', 0.14],
  [T.gleich + 1.1, 'accent_small', 0.16],
  [T.zusammen + 0.1, 'whoosh', 0.12],
  ...STOP.flatMap((s, i): S3[] => [[s + ST[i].b, 'tick', 0.14], [s + ST[i].y, 'tick', 0.14], [s + ST[i].up + ST[i].d - 0.05, 'click', 0.26]]),
  [T.lauf, 'whoosh', 0.12],
  [T.streifen, 'tick', 0.16],
  [T.welle, 'rise', 0.22],
  [T.welle + 0.5, 'whoosh', 0.2],
  [T.voll + 0.2, 'lock_hi', 0.4],
  [T.rech + 0.1, 'whoosh', 0.12],
  [T.brueche + 0.1, 'whoosh', 0.1],
  [T.tausch + 0.6, 'tick', 0.16],
  [T.plus + 0.7, 'click', 0.22],
  [T.zaehler, 'tick', 0.14],
  [T.nenner, 'tick', 0.14],
  [T.eins + 0.2, 'lock', 0.28],
  [s2 + 0.1, 'tick', 0.14],
  [s3 + 0.2, 'whoosh', 0.14],
  [s4 + 0.2, 'click', 0.2],
  [T.quad + 0.1, 'whoosh', 0.14],
  [T.ii + 0.35, 'click', 0.2],
  [T.eins2 + 0.2, 'tick', 0.16],
  [T.zwei + 0.3, 'click', 0.18],
  [T.halb + 0.4, 'lock', 0.28],
  [T.erg + 0.1, 'whoosh', 0.14],
  [T.erg + 0.8, 'lock_hi', 0.34],
  ...[0, 1, 2].map((i): S3 => [OPT_AT + i * 0.14, 'click', 0.14]),
  [SOLVE + 0.05, 'accent', 0.24],
  [T.twist + 0.1, 'whoosh', 0.14],
  ...NT.map((q, i): S3 => [q + 0.1, 'tick', 0.16 + 0.03 * i]),
  [T.n100 + 0.4, 'lock_hi', 0.28],
  [T.cta - 0.1, 'swell', 0.28],
];

/* ---------- Prüfung und Komposition ---------- */

export type SYProps = {music: boolean; voice: boolean; check?: boolean};

const checkAll = () => {
  const errs: string[] = [];
  const all: [string, MState[], number, number][] = [
    ['Formel', FQ, IY, IS],
    ['Rechnung', EQ, EY, ES],
    ['Substitution', SQ, SY, SS],
    ['Ergebnis', GQ, GY, GS],
    ...[0, 1, 2].flatMap((i): [string, MState[], number, number][] => [[`Kopf ${i}`, [{at: 0, nodes: headA(i)}], HY1, HS1], [`Kopf ${i}b`, [{at: 0, nodes: headB(i)}], HY2, HS2]]),
  ];
  all.forEach(([name, sts, cy, size]) =>
    sts.forEach((st, i) => {
      const L = layoutState(st, CX, cy, size);
      const v = [...Object.values(L.atoms), ...Object.values(L.bars)];
      const right = Math.max(...v.map((q) => q.x + q.w / 2));
      const left = Math.min(...v.map((q) => q.x - q.w / 2));
      if (right > 936 || left < 90 || L.width > MAX_W) errs.push(`${name} ${i} (t=${st.at.toFixed(2)}): Rand ${Math.round(left)}–${Math.round(right)}`);
      const p = sts[i - 1];
      if (p && st.at < p.at + (p.dur ?? 0.6) * 0.95) errs.push(`${name} ${i}: Übergang bei t=${st.at.toFixed(2)} beginnt vor dem Ende des vorigen`);
    }),
  );
  BXS.forEach((q, i) => {
    const r = q.b.x + (q.at === T.gleich ? YOFF : 0) + q.b.s;
    if (q.b.x < 90 || r > 940 || q.b.y < 310 || q.b.y + q.b.s > 1225) errs.push(`Quadrat ${i}: ${q.b.x}–${r}, unten ${q.b.y + q.b.s}`);
    if (i && q.at < BXS[i - 1].at + (BXS[i - 1].dur ?? 0)) errs.push(`Quadrat ${i} startet zu früh`);
  });
  const order: [string, number, number][] = [
    ['Countdown vor Karten zu', T.ring + RING, T.zu + 0.05],
    ['Kurve vor Fläche', T.kurve + 1.9, T.blau + 0.4],
    ['Umklappen vor Trennen', T.klapp + FLIP, T.gleich],
    ['Halt 1', T.s1 + ST[0].sum + 0.4, T.s2 - 0.5],
    ['Halt 2', T.s2 + ST[1].sum + 0.2, T.s3 - 0.4],
    ['Halt 3', T.s3 + ST[2].sum + 0.2, T.lauf + 0.1],
    ['Lauf vor Streifen', T.lauf + 1.8, T.streifen],
    ['Welle vor Schließen', T.welle + WAVE + LIFT, T.voll],
    ['voll vor Rechnung', T.voll + 1.0, T.rech],
    ['Substitution', s4 + 0.9, T.quad],
    ['Antwort B', SOLVE + 1.0, T.twist],
    ['Exponent', T.n100 + ND, T.gilt],
  ];
  order.forEach(([n, x, y]) => {
    if (x > y + 1e-6) errs.push(`${n}: ${x.toFixed(2)} > ${y.toFixed(2)}`);
  });
  if (errs.length) throw new Error('PRUEFUNG: ' + errs.join(' ; '));
};

const Stage: React.FC = () => (
  <>
    <Plot />
    <Sweep />
    <Heads />
    <Formula />
    <Options y={905} from={T.cards} step={0.22} out={T.zu} />
    <Countdown />
    <Calc />
    <Subst />
    <Result />
  </>
);

export const VideoSY: React.FC<SYProps> = ({music, voice, check}) => {
  useTexFonts();
  const ready = useTexReady();
  if (ready && check) checkAll();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Backdrop gx={540} gy={860} strength={0.85} />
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
