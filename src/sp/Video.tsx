// Aha-Video „St.-Petersburg-Paradoxon“ (Sprechtext des Nutzers wörtlich).
// Roter Faden: die goldene Münze. Hook → Baum der Würfe → Erwartungswert 1 + 1 + 1 + … = ∞ → harter Schnitt:
// Verteilung und 100 simulierte Spieler → Bernoullis Nutzenkurve → ∞ → Münze und Schlussfrage.
// Bausteine (Morph, Untertitel, Logo, Schnitt) aus src/tay/. Mathematik mit Prüfungen in game.ts.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import 'katex/dist/katex.min.css';
import {C, MARGIN, W} from '../theme';
import {F, useTexFonts} from '../fonts';
import {bump, clamp, easeInOutCubic, easeOutCubic, easeOutExpo, lerp, prog, sec} from '../math';
import {Backdrop, Grain, Tex, useSec} from '../ui';
import {HOLD, MUSIC, SUBTITLES, T, TOTAL, VOICE, VOICE_PIECES} from './timeline';
import {atomAt, frac, layoutState, MState, Morph, Node, shadow, show, useTexReady} from './kit';
import {CO, OK, VI, ease, rgba} from './common';
import {BARS, COUNT2, COUNT8, DU_POOR_S, DU_RICH_S, euro, P_MAX8, pay, PLAYERS, util} from './game';

const GOLD = '#F5C451';
const GOLD_L = '#FFE6A3';
const GOLD_D = '#9A6A14';
const KOPF = OK; // Kopf: grün
const ZAHL = '#46AEFF'; // Zahl: blau
const PROB = VI; // Wahrscheinlichkeit: violett

const fmtInt = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/* ---------- Münze ---------- */

// Münze, die sich um die senkrechte Achse dreht (ang in rad). Rand als Zylinderstück, Vorderseite mit Verlauf.
const Coin: React.FC<{id: string; x: number; y: number; r: number; ang: number; tilt?: number; o?: number; glow?: number}> = ({id, x, y, r, ang, tilt = -8, o = 1, glow = 0}) => {
  if (o <= 0.01 || r < 1) return null;
  const c = Math.cos(ang);
  const s = Math.sin(ang);
  const rx = Math.max(r * 0.04, r * Math.abs(c));
  const off = r * 0.14 * s; // Randbreite in der Ansicht
  const fx = x + off / 2; // Mitte der sichtbaren Seite
  const bx = x - off / 2;
  const kopf = c >= 0;
  const lo = Math.min(fx, bx);
  const hi = Math.max(fx, bx);
  const sheen = 0.18 + 0.3 * Math.abs(Math.sin(ang * 1.0 + 0.6));
  const g = `cg-${id}`;
  const h = `ch-${id}`;
  return (
    <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o, filter: glow > 0.02 ? `drop-shadow(0 0 ${18 + 40 * glow}px rgba(245,196,81,${0.35 + 0.4 * glow}))` : 'drop-shadow(0 12px 24px rgba(0,0,0,.5))'}}>
      <defs>
        <linearGradient id={g} x1={0.15 + 0.3 * s} y1="0" x2={0.85 - 0.3 * s} y2="1">
          <stop offset="0" stopColor={GOLD_L} />
          <stop offset="0.45" stopColor={GOLD} />
          <stop offset="1" stopColor="#B57E1C" />
        </linearGradient>
        <linearGradient id={h} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C8901F" />
          <stop offset="0.5" stopColor={GOLD_D} />
          <stop offset="1" stopColor="#5E3F08" />
        </linearGradient>
      </defs>
      <g transform={`rotate(${tilt} ${x} ${y})`}>
        {/* Rand */}
        <ellipse cx={bx} cy={y} rx={rx} ry={r} fill={`url(#${h})`} />
        <rect x={lo} y={y - r} width={hi - lo} height={2 * r} fill={`url(#${h})`} />
        {Array.from({length: 9}, (_, k) => {
          const yy = y - r * 0.85 + (k * r * 1.7) / 8;
          return <line key={k} x1={lo} x2={hi} y1={yy} y2={yy} stroke="rgba(255,230,160,.18)" strokeWidth={Math.max(0.6, r * 0.012)} />;
        })}
        {/* Seite */}
        <ellipse cx={fx} cy={y} rx={rx} ry={r} fill={`url(#${g})`} />
        <ellipse cx={fx} cy={y} rx={rx * 0.84} ry={r * 0.84} fill="none" stroke={GOLD_D} strokeOpacity={0.55} strokeWidth={r * 0.045} />
        <g transform={`translate(${fx} ${y}) scale(${(rx / r) * r * 0.64} ${r * 0.64})`}>
          {kopf ? (
            <>
              {/* geprägter Kopf: heller Grat oben links, dunkle Fläche, Schatten unten rechts */}
              <g transform="translate(-0.035 -0.035)" fill="#FFF3C9" opacity={0.85}>
                <circle cx={0} cy={-0.32} r={0.31} />
                <path d="M -0.64 0.7 C -0.64 0.2 -0.31 0.04 0 0.04 C 0.31 0.04 0.64 0.2 0.64 0.7 Z" />
              </g>
              <g transform="translate(0.03 0.03)" fill="#4A3105" opacity={0.6}>
                <circle cx={0} cy={-0.32} r={0.31} />
                <path d="M -0.64 0.7 C -0.64 0.2 -0.31 0.04 0 0.04 C 0.31 0.04 0.64 0.2 0.64 0.7 Z" />
              </g>
              <g fill="#7E560C">
                <circle cx={0} cy={-0.32} r={0.31} />
                <path d="M -0.64 0.7 C -0.64 0.2 -0.31 0.04 0 0.04 C 0.31 0.04 0.64 0.2 0.64 0.7 Z" />
              </g>
            </>
          ) : (
            <>
              <text x={-0.035} y={0.005} textAnchor="middle" dominantBaseline="central" fontFamily={F.display} fontWeight={800} fontSize={1.45} fill="#FFF3C9" opacity={0.85}>
                2
              </text>
              <text x={0} y={0.04} textAnchor="middle" dominantBaseline="central" fontFamily={F.display} fontWeight={800} fontSize={1.45} fill="#7E560C">
                2
              </text>
            </>
          )}
        </g>
        <ellipse cx={fx - rx * 0.25} cy={y - r * 0.3} rx={rx * 0.5} ry={r * 0.42} fill="#fff" opacity={sheen * 0.35} />
      </g>
    </svg>
  );
};

/* ---------- Hook ---------- */

const AMOUNTS: [number, string][] = [
  [0.2, '100 €'],
  [0.65, '1.000 €'],
  [1.1, '1.000.000 €'],
  [T.unendlich, '∞ €'],
];
const TOSS = T.werfen + 0.05; // Münzwurf in den Baum
const TOSS_D = 1.0;

const Hook: React.FC = () => {
  const t = useSec();
  const out = 1 - ease(t, T.werfen - 0.1, 0.45);
  if (out <= 0.01) return null;
  let cur = -1;
  AMOUNTS.forEach(([at], i) => {
    if (t >= at) cur = i;
  });
  const items: React.ReactNode[] = [];
  if (cur >= 0) {
    const [at, txt] = AMOUNTS[cur];
    const p = easeOutExpo(clamp((t - at) / 0.35));
    const inf = cur === 3;
    const size = inf ? 230 : cur === 2 ? 112 : 124;
    items.push(
      <div key="amt" style={{position: 'absolute', left: 0, right: 0, top: 1010, transform: `translateY(-50%) scale(${0.8 + 0.2 * p})`, textAlign: 'center', fontFamily: F.display, fontWeight: 800, fontSize: size, letterSpacing: '-.03em', color: GOLD, opacity: p * out, textShadow: `0 0 ${inf ? 60 : 24}px rgba(245,196,81,.55), ${shadow}`}}>
        {txt}
      </div>,
    );
  }
  const lab = show(t, T.unendlich + 0.25, 0.5);
  // Preisschilder
  const pill = (x: number, at: number, txt: string, k: string) => {
    const p = easeOutExpo(clamp((t - at) / 0.45));
    if (p <= 0.01) return null;
    return (
      <div key={k} style={{position: 'absolute', left: x, top: 1330, transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * p})`, opacity: p * out, textAlign: 'center'}}>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 28, color: C.txt2, marginBottom: 10, letterSpacing: '.04em', textTransform: 'uppercase'}}>Eintritt</div>
        <div style={{padding: '14px 30px', borderRadius: 22, border: `2.5px solid ${rgba(GOLD, 0.7)}`, background: 'rgba(30,24,8,.55)', fontFamily: F.display, fontWeight: 800, fontSize: 54, color: C.txt, whiteSpace: 'nowrap', boxShadow: `0 0 30px ${rgba(GOLD, 0.18)}`}}>{txt}</div>
      </div>
    );
  };
  return (
    <>
      {items}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1150, textAlign: 'center', fontFamily: F.body, fontWeight: 600, fontSize: 38, color: C.txt2, opacity: lab * out}}>durchschnittlicher Gewinn</div>
      {pill(320, T.million, '1.000.000 € ?', 'p1')}
      {pill(770, T.zwanzig, '20 € ?', 'p2')}
    </>
  );
};

// Funkeln um die Münze
const Sparkles: React.FC = () => {
  const t = useSec();
  const o = show(t, 0.1, 0.8) * (1 - ease(t, T.werfen - 0.1, 0.4));
  if (o <= 0.01) return null;
  return (
    <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: 18}, (_, i) => {
        const a = i * 2.39996;
        const rr = 230 + 120 * ((i * 37) % 10) / 10;
        const tw = 0.5 + 0.5 * Math.sin(t * (2 + (i % 5) * 0.6) + i);
        return <circle key={i} cx={540 + rr * Math.cos(a + t * 0.08)} cy={640 + rr * 0.8 * Math.sin(a + t * 0.08)} r={2 + 2.5 * tw} fill={GOLD_L} opacity={o * tw * 0.7} />;
      })}
    </svg>
  );
};

/* ---------- Baum der Würfe ---------- */

const D = 170; // Abstand der Würfe in Weltkoordinaten
const SPINE = 640;
const LEAF_P = 190; // Wahrscheinlichkeit
const LEAF_G = 370; // Auszahlung
const LV = Array.from({length: 10}, (_, i) => i + 1);
const nodeY = (k: number) => (k - 1) * D;
const leafY = (k: number) => (k - 1) * D + D * 0.5;

// Zeiten je Ebene: Knoten, Kopf-Ast, Betrag, Zahl-Ast zum nächsten Wurf
const RAPID0 = T.zehnten;
const RSTEP = (T.tausend + 0.1 - T.zehnten) / 7;
const LT = LV.map((k) => {
  if (k === 1) return {node: TOSS + TOSS_D, leaf: T.kopf1 + 0.15, pay: T.zwei, z: T.zahl, d: 0.4};
  if (k === 2) return {node: T.zahl + 0.45, leaf: T.kopf2 + 0.1, pay: T.vier, z: T.dritten - 0.2, d: 0.4};
  if (k === 3) return {node: T.dritten + 0.2, leaf: T.dritten + 0.35, pay: T.acht, z: T.zehnten - 0.15, d: 0.35};
  const n0 = RAPID0 + (k - 4) * RSTEP;
  return {node: n0, leaf: n0 + 0.04, pay: n0 + 0.1, z: n0 + 0.08, d: 0.16};
});

type Cam = {camY: number; z: number; cx: number; y0: number};
const CAM0: Cam = {camY: 0, z: 1.15, cx: SPINE, y0: 600};
const CAM_R: Cam = {camY: 9 * D - 480 / 1.15, z: 1.15, cx: SPINE, y0: 600};
const CAM_FIT: Cam = {camY: 0, z: 0.6, cx: 540 + (SPINE - 425) * 0.6, y0: 400};
const CAM_EW: Cam = {camY: 0, z: 0.56, cx: 540 + (SPINE - 425) * 0.56, y0: 520};
const CAMS: [number, Cam][] = [
  [0, CAM0],
  [T.zehnten, CAM0],
  [T.tausend + 0.35, CAM_R],
  [T.endet + 0.1, CAM_R],
  [T.ersten + 0.4, CAM_FIT],
  [T.fair, CAM_FIT],
  [T.fair + 0.8, CAM_EW],
];
const camAt = (t: number): Cam => {
  let i = 0;
  while (i < CAMS.length - 1 && t >= CAMS[i + 1][0]) i++;
  if (i === CAMS.length - 1) return CAMS[i][1];
  const [t0, a] = CAMS[i];
  const [t1, b] = CAMS[i + 1];
  const e = easeInOutCubic(clamp((t - t0) / (t1 - t0)));
  return {camY: lerp(a.camY, b.camY, e), z: lerp(a.z, b.z, e), cx: lerp(a.cx, b.cx, e), y0: lerp(a.y0, b.y0, e)};
};
const scr = (c: Cam, wx: number, wy: number) => ({x: c.cx + (wx - SPINE) * c.z, y: c.y0 + (wy - c.camY) * c.z});

const paySize = (k: number) => 46 + 2.4 * k;
const probTex = (k: number) => `\\tfrac{1}{${pay(k)}}`;

const FLY0 = T.wahrsch - 0.05; // Blätter fliegen in die Formel
const FLY_D = 0.85;
const flyAt = (k: number) => FLY0 + 0.13 * (k - 1);

const Tree: React.FC = () => {
  const t = useSec();
  if (t < TOSS - 0.1) return null;
  const o = 1 - ease(t, FLY0 - 0.05, 0.45);
  if (o <= 0.01) return null;
  const c = camAt(t);
  const dim = lerp(1, 0.5, ease(t, T.fair, 0.6));
  const lines: React.ReactNode[] = [];
  const labels: React.ReactNode[] = [];
  const coins: React.ReactNode[] = [];
  const glowAll = bump(t, T.ersten + 0.1, 1.1);
  LV.forEach((k) => {
    const L = LT[k - 1];
    if (t < L.node - 0.05) return;
    const n = scr(c, SPINE, nodeY(k));
    // Kopf-Ast
    const fk = easeOutCubic(clamp((t - L.leaf) / L.d));
    if (fk > 0) {
      const lf = scr(c, LEAF_G + 120, leafY(k));
      const ex = lerp(n.x, lf.x, fk);
      const ey = lerp(n.y, lf.y, fk);
      lines.push(<line key={`k${k}`} x1={n.x} y1={n.y} x2={ex} y2={ey} stroke={KOPF} strokeWidth={Math.max(2.5, 6 * c.z)} strokeLinecap="round" opacity={0.9} />);
      if (glowAll > 0) lines.push(<line key={`kg${k}`} x1={n.x} y1={n.y} x2={ex} y2={ey} stroke={KOPF} strokeWidth={22 * c.z} strokeLinecap="round" opacity={0.2 * glowAll} />);
    }
    // Zahl-Ast zum nächsten Wurf
    const fz = easeOutCubic(clamp((t - L.z) / (k >= 4 ? 0.14 : 0.4)));
    if (fz > 0) {
      const nx = scr(c, SPINE, nodeY(k) + (k === 10 ? D * 0.55 : D));
      lines.push(<line key={`z${k}`} x1={n.x} y1={n.y} x2={n.x} y2={lerp(n.y, nx.y, fz)} stroke={ZAHL} strokeWidth={Math.max(2.5, 6 * c.z)} strokeLinecap="round" strokeDasharray={k === 10 ? `${10 * c.z} ${10 * c.z}` : undefined} opacity={0.9} />);
    }
    // Münze am Knoten
    const ln = clamp((t - L.node) / 0.5);
    coins.push(<Coin key={`c${k}`} id={`n${k}`} x={n.x} y={n.y} r={44 * c.z * (0.6 + 0.4 * easeOutExpo(ln))} ang={(1 - easeOutCubic(ln)) * 3 * Math.PI + 0.22 * Math.sin(t * 1.4 + k)} tilt={-6} o={clamp(ln * 3)} />);
    // Beschriftung Kopf/Zahl beim ersten Wurf
    if (k === 1) {
      const ok1 = show(t, L.leaf + 0.15, 0.4) * (1 - ease(t, T.endet, 0.5));
      const oz1 = show(t, L.z + 0.15, 0.4) * (1 - ease(t, T.endet, 0.5));
      const pk = scr(c, (SPINE + LEAF_G + 120) / 2 - 10, (nodeY(1) + leafY(1)) / 2 - 34);
      const pz = scr(c, SPINE + 62, nodeY(1) + D * 0.5);
      labels.push(<div key="lk" style={{position: 'absolute', left: pk.x, top: pk.y, transform: 'translate(-50%,-50%) rotate(15deg)', fontFamily: F.body, fontWeight: 700, fontSize: 30 * c.z, color: KOPF, opacity: ok1, textShadow: shadow}}>Kopf</div>);
      labels.push(<div key="lz" style={{position: 'absolute', left: pz.x, top: pz.y, transform: 'translate(0,-50%)', fontFamily: F.body, fontWeight: 700, fontSize: 30 * c.z, color: ZAHL, opacity: oz1, textShadow: shadow}}>Zahl</div>);
    }
    // Wurf-Nummer
    const on = show(t, L.node + 0.1, 0.4) * (k <= 3 ? 1 : 0.8);
    const pn = scr(c, SPINE + 62, nodeY(k));
    labels.push(<div key={`w${k}`} style={{position: 'absolute', left: pn.x, top: pn.y, transform: 'translate(0,-50%)', fontFamily: F.mono, fontWeight: 600, fontSize: 26 * c.z, color: C.txt2, opacity: on, whiteSpace: 'nowrap'}}>{`${k}. Wurf`}</div>);
    // Blatt: Wahrscheinlichkeit und Auszahlung
    const op = show(t, L.pay - 0.05, 0.35);
    const flown = k <= 4 && t >= flyAt(k);
    if (op > 0 && !flown) {
      const pg = scr(c, LEAF_G, leafY(k));
      const pp = scr(c, LEAF_P, leafY(k));
      const hi = k === 10 ? bump(t, T.tausend + 0.05, 1.0) : 0;
      const gl = Math.max(hi, glowAll * 0.6);
      labels.push(
        <div key={`g${k}`} style={{position: 'absolute', left: pg.x, top: pg.y, transform: `translate(-50%,-50%) scale(${(0.7 + 0.3 * op) * (1 + 0.12 * hi)})`, fontFamily: F.display, fontWeight: 800, fontSize: paySize(k) * c.z, color: GOLD, opacity: op, whiteSpace: 'nowrap', textShadow: gl > 0.02 ? `0 0 ${14 + 30 * gl}px ${rgba(GOLD, 0.8)}, ${shadow}` : shadow}}>
          {euro(pay(k))}
        </div>,
      );
      labels.push(
        <div key={`p${k}`} style={{position: 'absolute', left: pp.x, top: pp.y, transform: 'translate(-50%,-50%)', opacity: op * lerp(1, 0.55, (k - 1) / 9), whiteSpace: 'nowrap', textShadow: shadow}}>
          <Tex tex={probTex(k)} size={Math.max(16, (40 - 1.2 * k) * c.z)} style={{color: PROB}} />
        </div>,
      );
    }
    // ×2 beim Verdoppeln
    if (k === 1) {
      const o2 = show(t, T.verdoppeln, 0.4) * (1 - ease(t, T.zehnten, 0.5));
      const p2 = scr(c, SPINE - 70, nodeY(1) + D * 0.62);
      labels.push(<div key="x2" style={{position: 'absolute', left: p2.x, top: p2.y, transform: `translate(-50%,-50%) scale(${0.7 + 0.3 * o2 + 0.15 * bump(t, T.verdoppeln, 0.6)})`, fontFamily: F.display, fontWeight: 800, fontSize: 46 * c.z, color: GOLD, opacity: o2, textShadow: shadow}}>×2</div>);
    }
  });
  // Fortsetzung nach dem zehnten Wurf
  const od = show(t, LT[9].z + 0.15, 0.4);
  const pd = scr(c, SPINE, nodeY(10) + D * 0.85);
  labels.push(<div key="dots" style={{position: 'absolute', left: pd.x, top: pd.y, transform: 'translate(-50%,-50%)', fontFamily: F.display, fontWeight: 800, fontSize: 52 * c.z, color: ZAHL, opacity: od}}>⋮</div>);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o * dim}}>
      <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {lines}
      </svg>
      {coins}
      {labels}
    </div>
  );
};

/* ---------- Hauptmünze: Hook, Wurf, Schluss ---------- */

const ROOT = {x: CAM0.cx, y: CAM0.y0};
const MainCoin: React.FC = () => {
  const t = useSec();
  const items: React.ReactNode[] = [];
  // Hook: dreht sich, Kamera zoomt heran
  if (t < TOSS + TOSS_D) {
    const zoom = easeOutCubic(clamp(t / 2.2));
    const r0 = lerp(120, 185, zoom);
    const spin = t * 2.6;
    if (t < TOSS) {
      items.push(<Coin key="h" id="main" x={540} y={640} r={r0} ang={spin} tilt={-10} glow={0.25 + 0.5 * bump(t, T.unendlich, 1.2)} />);
    } else {
      const e = clamp((t - TOSS) / TOSS_D);
      const x = lerp(540, ROOT.x, easeInOutCubic(e));
      const y = lerp(640, ROOT.y, e) - Math.sin(Math.PI * e) * 220;
      const r = lerp(185, 44 * CAM0.z, easeInOutCubic(e));
      items.push(<Coin key="h" id="main" x={x} y={y} r={r} ang={TOSS * 2.6 + e * 22} tilt={-10 + 10 * e} glow={0.2} o={1 - clamp((e - 0.92) / 0.08)} />);
    }
  }
  // Schluss: Münze kehrt zurück
  const back = T.kann + 0.6;
  if (t >= back) {
    const p = easeOutExpo(clamp((t - back) / 1.0));
    const settle = easeOutCubic(clamp((t - back) / (T.ende + 0.3 - back)));
    items.push(<Coin key="e" id="end" x={540} y={760} r={150 * (0.6 + 0.4 * p)} ang={6 * Math.PI * (1 - settle) + 0.15 * Math.sin(t * 1.2)} tilt={-10} o={p} glow={0.35} />);
  }
  return <>{items}</>;
};

/* ---------- Erwartungswert ---------- */

const FY = 780;
const FS = 60;
type Mode = 'h' | 'p' | 'm' | 'o';
const termNodes = (k: number, mode: Mode): Node[] => {
  if (mode === 'o') return [{id: `o${k}`, tex: '1', color: GOLD, glow: 0.4}];
  const hid = mode === 'h' ? 0 : 1;
  const m = mode === 'm';
  return [
    frac(`f${k}`, [{id: `n${k}`, tex: '1', color: PROB, o: hid}], [{id: `d${k}`, tex: String(pay(k)), color: m ? CO : PROB, glow: m ? 0.8 : 0, o: hid}], {color: PROB, o: hid}),
    {id: `c${k}`, tex: '\\cdot', color: C.txt2, o: hid},
    {id: `g${k}`, tex: String(pay(k)), color: m ? CO : GOLD, glow: m ? 0.8 : 0, o: hid},
  ];
};
const sumRow = (modes: Mode[]) => {
  const out: Node[] = [];
  modes.forEach((m, i) => {
    if (i > 0) out.push({id: `p${i}`, tex: '+', color: C.txt2});
    out.push(...termNodes(i + 1, m));
  });
  const h = modes.every((m) => m === 'h') ? 0 : 1; // vor der Landung der Blätter unsichtbar
  out.push({id: 'p4', tex: '+', color: C.txt2, o: h}, {id: 'dots', tex: '\\cdots', color: C.txt2, o: h});
  out.forEach((n) => {
    if ('tex' in n && n.id.startsWith('p') && n.id !== 'p4') n.o = h;
  });
  return [
    {nodes: [{id: 'E', tex: 'E(X)', o: h}, {id: 'eq', tex: '=', o: h}] as Node[], dy: -78},
    {nodes: out, dy: 34},
  ];
};
const ONE = (k: number) => ({[`n${k}`]: `o${k}`, [`d${k}`]: `o${k}`, [`c${k}`]: `o${k}`, [`g${k}`]: `o${k}`});
const LAND = flyAt(4) + FLY_D;
const SC = 0.78;
const EW_STATES: MState[] = [
  {at: FLY0, nodes: [], rows: sumRow(['h', 'h', 'h', 'h']), scale: SC},
  {at: LAND - 0.25, nodes: [], rows: sumRow(['p', 'p', 'p', 'p']), scale: SC, dur: 0.3},
  {at: T.zweiEuro + 0.15, nodes: [], rows: sumRow(['m', 'p', 'p', 'p']), scale: SC, dur: 0.35},
  {at: T.einen1, nodes: [], rows: sumRow(['o', 'p', 'p', 'p']), scale: SC, into: ONE(1), dur: 0.55},
  {at: T.vierEuro + 0.15, nodes: [], rows: sumRow(['o', 'm', 'p', 'p']), scale: SC, dur: 0.35},
  {at: T.wieder, nodes: [], rows: sumRow(['o', 'o', 'p', 'p']), scale: SC, into: ONE(2), dur: 0.55},
  {at: T.jeder + 0.4, nodes: [], rows: sumRow(['o', 'o', 'm', 'm']), scale: SC, dur: 0.35},
  {at: T.einen3 - 0.1, nodes: [{id: 'E', tex: 'E(X)'}, {id: 'eq', tex: '='}, ...sumRow(['o', 'o', 'o', 'o'])[1].nodes], scale: 0.88, into: {...ONE(3), ...ONE(4)}, dur: 0.6},
  {
    at: T.inf,
    nodes: [{id: 'E', tex: 'E(X)'}, {id: 'eq', tex: '='}, {id: 'inf', tex: '\\infty', color: GOLD, glow: 1}],
    scale: 1.6,
    into: {o1: 'inf', o2: 'inf', o3: 'inf', o4: 'inf', p1: 'inf', p2: 'inf', p3: 'inf', p4: 'inf', dots: 'inf'},
    dur: 0.5,
  },
];
const MARKS: [number, number, number][] = [
  // [Term, Markierung, Eins]
  [1, T.zweiEuro + 0.15, T.einen1],
  [2, T.vierEuro + 0.15, T.wieder],
  [3, T.jeder + 0.4, T.einen3 - 0.1],
  [4, T.jeder + 0.5, T.einen3 - 0.1],
];

const Header: React.FC = () => {
  const t = useSec();
  const out = t >= T.cut ? 0 : 1;
  const o1 = show(t, T.fair + 0.1, 0.4) * (1 - ease(t, T.ew - 0.1, 0.3));
  const o2 = show(t, T.ew, 0.4) * out;
  const o3 = show(t, T.wahrsch - 0.3, 0.4) * out;
  const line = (y: number, o: number, node: React.ReactNode, k: string) =>
    o <= 0.01 ? null : (
      <div key={k} style={{position: 'absolute', left: 0, right: 0, top: y, transform: `translateY(-50%) translateY(${(1 - o) * 12}px)`, textAlign: 'center', opacity: o, whiteSpace: 'nowrap'}}>
        {node}
      </div>
    );
  return (
    <>
      {line(350, o1, <span style={{fontFamily: F.display, fontWeight: 800, fontSize: 58, color: C.txt, textShadow: shadow}}>Fairer Eintrittspreis?</span>, 'a')}
      {line(350, o2, <span style={{fontFamily: F.display, fontWeight: 800, fontSize: 58, color: GOLD, textShadow: shadow}}>Erwartungswert</span>, 'b')}
      {line(432, o3, <Tex tex={`\\textcolor{${GOLD}}{\\text{Gewinn}} \\cdot \\textcolor{${PROB}}{\\text{Wahrscheinlichkeit}}`} size={40} style={{color: C.txt2}} />, 'c')}
    </>
  );
};

const Formula: React.FC = () => {
  const t = useSec();
  if (t < FLY0 - 0.1 || t >= T.cut) return null;
  const items: React.ReactNode[] = [];
  // fliegende Blätter (Baum → Formel)
  const c = camAt(FLY0);
  const L0 = layoutState(EW_STATES[1], 540, FY, FS);
  [1, 2, 3, 4].forEach((k) => {
    const e = clamp((t - flyAt(k)) / FLY_D);
    if (e <= 0 || t > LAND + 0.1) return;
    const ee = easeInOutCubic(e);
    const fadeOut = 1 - clamp((t - LAND + 0.25) / 0.3);
    const sp = scr(c, LEAF_P, leafY(k));
    const sg = scr(c, LEAF_G, leafY(k));
    const bar = L0.bars[`f${k}`];
    const g = L0.atoms[`g${k}`];
    const arc = Math.sin(Math.PI * ee) * 60;
    const fsP = lerp((40 - 1.2 * k) * c.z, FS * SC * 0.95, ee);
    items.push(
      <div key={`fp${k}`} style={{position: 'absolute', left: lerp(sp.x, bar.x, ee), top: lerp(sp.y, bar.y, ee) - arc, transform: 'translate(-50%,-50%)', opacity: fadeOut, whiteSpace: 'nowrap', textShadow: shadow}}>
        <Tex tex={`\\frac{1}{${pay(k)}}`} size={fsP} style={{color: PROB}} />
      </div>,
    );
    items.push(
      <div key={`fg${k}`} style={{position: 'absolute', left: lerp(sg.x, g.x, ee), top: lerp(sg.y, g.y, ee) - arc, transform: 'translate(-50%,-50%)', opacity: fadeOut, whiteSpace: 'nowrap', fontFamily: F.display, fontWeight: 800, fontSize: lerp(paySize(k) * c.z, FS * SC * 1.05, ee), color: GOLD, textShadow: shadow}}>
        {fmtInt(pay(k))}
        <span style={{opacity: 1 - ee}}>{' €'}</span>
      </div>,
    );
  });
  // Streichungen: Nenner gegen Gewinn
  MARKS.forEach(([k, m, one]) => {
    if (t < m + 0.1 || t > one + 0.3) return;
    const f = easeOutExpo(clamp((t - m - 0.1) / 0.3)) * (1 - clamp((t - one) / 0.25));
    ['d', 'g'].forEach((p) => {
      const q = atomAt(EW_STATES, t, `${p}${k}`, 540, FY, FS);
      if (!q) return;
      const w = q.w * 0.75;
      items.push(<div key={`s${p}${k}`} style={{position: 'absolute', left: q.x - w / 2, top: q.y, width: w * f, height: 5, borderRadius: 3, background: CO, boxShadow: `0 0 12px ${CO}`, transform: 'rotate(-28deg)', transformOrigin: 'left center', opacity: f}} />);
    });
  });
  // „= 1 €“-Beitrag unter dem Term
  MARKS.slice(0, 2).forEach(([k, , one]) => {
    const o = show(t, one + 0.2, 0.35) * (1 - ease(t, T.jeder, 0.4));
    const q = atomAt(EW_STATES, t, `o${k}`, 540, FY, FS);
    if (!q || o <= 0.01) return;
    items.push(<div key={`e${k}`} style={{position: 'absolute', left: q.x, top: q.y + 74, transform: 'translate(-50%,-50%)', fontFamily: F.display, fontWeight: 700, fontSize: 32, color: GOLD, opacity: o, whiteSpace: 'nowrap', textShadow: shadow}}>1{' €'}</div>);
  });
  return (
    <>
      <Morph t={t} states={EW_STATES} cy={FY} size={FS} />
      {items}
    </>
  );
};

// Teilsummen: jede Münze ist ein Summand 1, die Kamera zoomt heraus
const GRID_T0 = T.unendlichViele - 0.1;
const GRID_T1 = T.inf - 0.25;
const Grid: React.FC = () => {
  const t = useSec();
  if (t < GRID_T0 || t > T.inf + 0.7) return null;
  const e = Math.pow(clamp((t - GRID_T0) / (GRID_T1 - GRID_T0)), 1.25);
  const n = Math.min(4096, Math.round(4 * Math.pow(2, 10 * e)));
  const side = Math.ceil(Math.sqrt(n));
  const ext = 500;
  const cell = Math.min(96, ext / side);
  const collapse = easeInOutCubic(clamp((t - T.inf) / 0.5));
  const o = show(t, GRID_T0, 0.4) * (1 - collapse);
  const cy = 1165;
  const dots: React.ReactNode[] = [];
  const rows = Math.ceil(n / side);
  for (let i = 0; i < n; i++) {
    const col = i % side;
    const row = Math.floor(i / side);
    const x = 540 + (col - (side - 1) / 2) * cell;
    const y = cy + (row - (rows - 1) / 2) * cell;
    const xx = lerp(x, 540, collapse);
    const yy = lerp(y, FY, collapse);
    dots.push(<circle key={i} cx={xx} cy={yy} r={cell * 0.38} fill={GOLD} stroke={GOLD_D} strokeWidth={Math.max(0.5, cell * 0.05)} />);
    if (cell > 40)
      dots.push(
        <text key={`t${i}`} x={xx} y={yy + 1} textAnchor="middle" dominantBaseline="central" fontFamily={F.display} fontWeight={800} fontSize={cell * 0.42} fill={GOLD_D}>
          1
        </text>,
      );
  }
  return (
    <>
      <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
        {dots}
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 878, transform: 'translateY(-50%)', textAlign: 'center', opacity: o, whiteSpace: 'nowrap'}}>
        <Tex tex={`\\text{Summe der ersten } ${fmtInt(n).replace(/\./g, '{.}')} \\text{ Summanden} = \\textcolor{${GOLD}}{${fmtInt(n).replace(/\./g, '{.}')}}`} size={36} style={{color: C.txt2}} />
      </div>
    </>
  );
};

/* ---------- Widerspruch ---------- */

const INF0 = (() => {
  const q = layoutState(EW_STATES[EW_STATES.length - 1], 540, FY, FS).atoms.inf;
  return q ? {x: q.x, y: q.y} : {x: 640, y: FY};
})();
const BigInf: React.FC = () => {
  const t = useSec();
  if (t < T.cut || t > T.paradox + 0.6) return null;
  const a = easeInOutCubic(clamp((t - T.cut - 0.25) / 0.9));
  const b = easeInOutCubic(clamp((t - T.millionEintritt + 0.15) / 0.7));
  const d = easeInOutCubic(clamp((t - T.aber - 0.2) / 0.8));
  let x = lerp(INF0.x, 540, a);
  let y = lerp(INF0.y, 800, a);
  let s = lerp(FS * 1.6, 240, a);
  x = lerp(x, 800, b);
  s = lerp(s, 190, b);
  x = lerp(x, 410, d);
  y = lerp(y, 372, d);
  s = lerp(s, 86, d);
  const o = 1 - ease(t, T.paradox, 0.5);
  const oE = show(t, T.aber + 0.7, 0.4) * o;
  return (
    <>
      <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', opacity: o, textShadow: `0 0 ${30 + 30 * (1 - d)}px ${rgba(GOLD, 0.6)}, ${shadow}`}}>
        <Tex tex="\infty" size={s} style={{color: GOLD}} />
      </div>
      {oE > 0.01 ? (
        <div style={{position: 'absolute', left: 340, top: 372, transform: 'translate(-100%,-50%)', opacity: oE, whiteSpace: 'nowrap', textShadow: shadow}}>
          <Tex tex="E(X) =" size={56} style={{color: C.txt}} />
        </div>
      ) : null}
    </>
  );
};

const MillionPill: React.FC = () => {
  const t = useSec();
  const p = easeOutExpo(clamp((t - T.millionEintritt) / 0.5));
  const o = p * (1 - ease(t, T.haelfte - 0.3, 0.4));
  if (o <= 0.01) return null;
  const q = show(t, T.aber + 0.3, 0.4);
  const shake = Math.sin(t * 40) * 4 * bump(t, T.aber + 0.4, 0.6);
  return (
    <>
      <div style={{position: 'absolute', left: 340 + shake, top: 800, transform: `translate(-50%,-50%) scale(${0.85 + 0.15 * p})`, opacity: o, textAlign: 'center'}}>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 28, color: C.txt2, marginBottom: 10, letterSpacing: '.04em', textTransform: 'uppercase'}}>Eintritt</div>
        <div style={{padding: '14px 28px', borderRadius: 22, border: `2.5px solid ${rgba(GOLD, 0.7)}`, background: 'rgba(30,24,8,.55)', fontFamily: F.display, fontWeight: 800, fontSize: 56, color: C.txt, whiteSpace: 'nowrap'}}>
          1.000.000{' €'}
          <span style={{color: GOLD, opacity: q}}> ?</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: 640, top: 838, transform: 'translate(-50%,-50%)', opacity: o * (1 - q), textShadow: shadow}}>
        <Tex tex="<" size={84} style={{color: C.txt2}} />
      </div>
    </>
  );
};

// Balkendiagramm der Verteilung
const BASE = 1010;
const BAR_H = 380 / 0.5; // Höhe pro Wahrscheinlichkeit
const BAR_X = (i: number) => 200 + i * 124;
const BAR_W = 96;
const Chart: React.FC = () => {
  const t = useSec();
  const o = show(t, T.haelfte - 0.2, 0.4) * (1 - ease(t, T.paradox, 0.5));
  if (o <= 0.01) return null;
  const items: React.ReactNode[] = [];
  const hl = (i: number) => {
    if (i === 0) return Math.max(show(t, T.zweiEuro2 - 0.1, 0.4), show(t, T.sieben, 0.4));
    if (i === 1) return show(t, T.sieben + 0.25, 0.4);
    if (i === 2) return show(t, T.sieben + 0.55, 0.4);
    return 0;
  };
  const dimOthers = show(t, T.komma, 0.5);
  BARS.forEach((b, i) => {
    const g = easeOutCubic(clamp((t - T.haelfte - 0.1 * i) / 0.6));
    const h = b.p * BAR_H * g;
    const x = BAR_X(i);
    const k = hl(i);
    const col = k > 0.01 ? KOPF : GOLD;
    const od = i >= 3 ? 1 - 0.55 * dimOthers : 1;
    items.push(
      <div key={`b${i}`} style={{position: 'absolute', left: x - BAR_W / 2, top: BASE - h, width: BAR_W, height: h, borderRadius: '10px 10px 0 0', background: `linear-gradient(180deg, ${rgba(col, 0.95)}, ${rgba(col, 0.45)})`, boxShadow: k > 0.01 ? `0 0 ${30 * k}px ${rgba(KOPF, 0.5)}` : undefined, opacity: od}} />,
    );
    const ol = show(t, T.haelfte + 0.1 * i + 0.3, 0.4) * od;
    items.push(<div key={`l${i}`} style={{position: 'absolute', left: x, top: BASE - h - 30, transform: 'translate(-50%,-50%)', fontFamily: F.display, fontWeight: 700, fontSize: i < 3 ? 34 : 28, color: k > 0.01 ? KOPF : C.txt, opacity: ol, whiteSpace: 'nowrap', textShadow: shadow}}>{b.label}</div>);
    items.push(<div key={`e${i}`} style={{position: 'absolute', left: x, top: BASE + 34, transform: 'translate(-50%,-50%)', fontFamily: F.display, fontWeight: 800, fontSize: 34, color: GOLD, opacity: ol, whiteSpace: 'nowrap'}}>{euro(b.pay)}</div>);
  });
  // weitere Beträge
  items.push(<div key="more" style={{position: 'absolute', left: BAR_X(5), top: BASE - 20, transform: 'translate(-50%,-50%)', fontFamily: F.display, fontWeight: 800, fontSize: 40, color: C.txt2, opacity: show(t, T.haelfte + 0.7, 0.4)}}>…</div>);
  // Grundlinie
  items.push(<div key="base" style={{position: 'absolute', left: 130, top: BASE, width: 760, height: 3, background: rgba(C.txt2, 0.6), opacity: show(t, T.haelfte - 0.1, 0.4)}} />);
  // Klammer über den ersten drei Balken
  const kb = easeOutExpo(clamp((t - T.komma + 0.1) / 0.5));
  if (kb > 0.01) {
    const x0 = BAR_X(0) - BAR_W / 2;
    const x1 = BAR_X(2) + BAR_W / 2;
    const yb = BASE - 0.5 * BAR_H - 88;
    items.push(
      <svg key="br" width={W} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: kb}}>
        <path d={`M${x0},${yb + 22} L${x0},${yb} L${x1},${yb} L${x1},${yb + 22}`} fill="none" stroke={KOPF} strokeWidth={4} strokeLinejoin="round" />
      </svg>,
    );
    items.push(
      <div key="brl" style={{position: 'absolute', left: (x0 + x1) / 2 + 40, top: yb - 44, transform: `translate(-50%,-50%) scale(${0.9 + 0.1 * kb})`, opacity: kb, whiteSpace: 'nowrap', textShadow: shadow, fontFamily: F.display, fontWeight: 700, fontSize: 34, color: C.txt2}}>
        50 % + 25 % + 12,5 % = <span style={{color: KOPF, fontSize: 46, fontWeight: 800}}>{`${String(P_MAX8 * 100).replace('.', ',')} %`}</span>
      </div>,
    );
  }
  return <div style={{position: 'absolute', inset: 0, opacity: o}}>{items}</div>;
};

// 100 simulierte Spieler (Stichprobe aus game.ts)
const PL_T0 = T.haelfte + 0.4;
const PL_STEP = 0.022;
const Players: React.FC = () => {
  const t = useSec();
  const o = show(t, PL_T0 - 0.2, 0.4) * (1 - ease(t, T.paradox, 0.5));
  if (o <= 0.01) return null;
  const h2 = show(t, T.zweiEuro2, 0.4) * (1 - ease(t, T.sieben, 0.3));
  const h8 = show(t, T.hoechstens, 0.4);
  const dots: React.ReactNode[] = [];
  PLAYERS.forEach((k, i) => {
    const p = easeOutExpo(clamp((t - PL_T0 - i * PL_STEP) / 0.3));
    if (p <= 0) return;
    const col = i % 25;
    const row = Math.floor(i / 25);
    const x = 168 + col * 31;
    const y = 1158 + row * 34;
    const isG = (k === 1 && h2 > 0) || (k <= 3 && h8 > 0);
    const kk = k === 1 ? Math.max(h2, h8) : k <= 3 ? h8 : 0;
    const fill = isG ? KOPF : GOLD;
    const dim = k > 3 ? 1 - 0.5 * h8 : k > 1 ? 1 - 0.5 * h2 : 1;
    dots.push(<circle key={i} cx={x} cy={y - (1 - p) * 20} r={11 + 2 * kk} fill={fill} opacity={p * dim} stroke={isG ? 'none' : GOLD_D} strokeWidth={1.5} />);
  });
  const all = PL_T0 + 100 * PL_STEP;
  const ol = show(t, PL_T0, 0.4);
  const c2 = show(t, T.zweiEuro2, 0.4) * (1 - ease(t, T.hoechstens - 0.2, 0.3));
  const c8 = show(t, T.hoechstens, 0.4);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1112, textAlign: 'center', transform: 'translateY(-50%)', fontFamily: F.body, fontWeight: 600, fontSize: 30, color: C.txt2, opacity: ol}}>100 simulierte Spieler</div>
      <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {dots}
      </svg>
      {t > all - 0.5 ? (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 1320, textAlign: 'center', transform: 'translateY(-50%)', fontFamily: F.display, fontWeight: 700, fontSize: 38, color: C.txt, opacity: c2}}>
            <span style={{color: KOPF}}>{COUNT2}</span> von 100: nur 2{' €'}
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 1320, textAlign: 'center', transform: 'translateY(-50%)', fontFamily: F.display, fontWeight: 700, fontSize: 38, color: C.txt, opacity: c8}}>
            <span style={{color: KOPF}}>{COUNT8}</span> von 100: höchstens 8{' €'}
          </div>
        </>
      ) : null}
    </div>
  );
};

// Gegenüberstellung oben rechts
const Versus: React.FC = () => {
  const t = useSec();
  const o = show(t, T.hoechstens + 0.35, 0.5) * (1 - ease(t, T.paradox, 0.5));
  if (o <= 0.01) return null;
  return (
    <>
      <div style={{position: 'absolute', left: 560, top: 372, transform: 'translate(-50%,-50%)', fontFamily: F.body, fontWeight: 600, fontSize: 30, color: C.txt2, opacity: o}}>vs.</div>
      <div style={{position: 'absolute', left: 750, top: 372, transform: `translate(-50%,-50%) scale(${0.9 + 0.1 * o})`, opacity: o, textAlign: 'center', whiteSpace: 'nowrap'}}>
        <div style={{fontFamily: F.display, fontWeight: 700, fontSize: 28, color: KOPF}}>87,5 % der Spiele</div>
        <div style={{fontFamily: F.display, fontWeight: 800, fontSize: 56, color: KOPF, textShadow: `0 0 24px ${rgba(KOPF, 0.4)}`}}>≤ 8{' €'}</div>
      </div>
    </>
  );
};

/* ---------- Auflösung: Bernoulli ---------- */

const Title: React.FC = () => {
  const t = useSec();
  const p = easeOutExpo(clamp((t - T.sankt + 0.1) / 0.6));
  const o = p * (1 - ease(t, T.vielleicht - 0.2, 0.5));
  if (o <= 0.01) return null;
  const up = easeInOutCubic(clamp((t - T.bernoulli + 0.1) / 0.8));
  const y = lerp(760, 340, up);
  const s = lerp(84, 46, up);
  const ob = show(t, T.bernoulli + 0.4, 0.5) * o;
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: y, transform: `translateY(-50%) scale(${0.92 + 0.08 * p})`, textAlign: 'center', fontFamily: F.display, fontWeight: 800, fontSize: s, lineHeight: 1.05, letterSpacing: '-.03em', color: C.txt, opacity: o, textShadow: `0 0 ${40 * (1 - up)}px ${rgba(GOLD, 0.35)}, ${shadow}`}}>
        {up < 0.5 ? (
          <>
            St.-Petersburg-
            <br />
            <span style={{color: GOLD}}>Paradoxon</span>
          </>
        ) : (
          <>
            St.-Petersburg-<span style={{color: GOLD}}>Paradoxon</span>
          </>
        )}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 408, transform: 'translateY(-50%)', textAlign: 'center', fontFamily: F.body, fontWeight: 600, fontSize: 32, color: C.txt2, opacity: ob}}>Daniel Bernoulli, 1738</div>
    </>
  );
};

// Nutzenkurve u(w) = ln(1 + w/1000 €)
const OX = 190;
const OY = 1280;
const WMAX = 1_200_000;
const PXW = 710 / WMAX;
const PXU = 96;
const px = (w: number) => OX + w * PXW;
const py = (u: number) => OY - u * PXU;
const NPT = 240;
// Abtastung dicht bei 0, wo die Kurve steil ist
const CURVE = Array.from({length: NPT}, (_, i) => {
  const w = WMAX * Math.pow(i / (NPT - 1), 4);
  return {x: px(w), y: py(util(w))};
});
// Lemniskate (∞) als Ziel der Verwandlung
const LEM = Array.from({length: NPT}, (_, i) => {
  const s = Math.PI / 2 + (2 * Math.PI * i) / (NPT - 1);
  const d = 1 + Math.sin(s) ** 2;
  return {x: 540 + (300 * Math.cos(s)) / d, y: 800 + (300 * Math.sin(s) * Math.cos(s)) / d};
});
const MORPH0 = T.vielleicht + 0.3;
const MORPH_D = 1.8;

const Utility: React.FC = () => {
  const t = useSec();
  if (t < T.bernoulli || t > TOTAL) return null;
  const oAx = show(t, T.bernoulli + 0.5, 0.6) * (1 - ease(t, MORPH0, 0.6));
  const oLin = show(t, T.linear - 0.1, 0.5) * (1 - ease(t, T.tausendEuro, 0.6)) * oAx;
  const draw = easeInOutCubic(clamp((t - T.linear - 0.4) / 1.4));
  const m = easeInOutCubic(clamp((t - MORPH0) / MORPH_D));
  const glow = bump(t, T.unendlich2 + 0.1, 1.6);
  const shrink = easeInOutCubic(clamp((t - T.kann) / 0.9));
  const oC = (1 - shrink) * (draw > 0 ? 1 : 0);
  const items: React.ReactNode[] = [];
  if (oAx > 0.01) {
    items.push(<path key="ax" d={`M${OX},${OY} L${OX + 730},${OY} M${OX},${OY} L${OX},${py(7.4)}`} stroke={rgba(C.txt2, 0.8)} strokeWidth={3} fill="none" opacity={oAx} />);
    items.push(<path key="ar" d={`M${OX + 730},${OY - 9} L${OX + 744},${OY} L${OX + 730},${OY + 9} M${OX - 9},${py(7.4) + 14} L${OX},${py(7.4)} L${OX + 9},${py(7.4) + 14}`} stroke={rgba(C.txt2, 0.8)} strokeWidth={3} fill="none" opacity={oAx} />);
    items.push(<line key="tk" x1={px(1e6)} x2={px(1e6)} y1={OY - 8} y2={OY + 8} stroke={rgba(C.txt2, 0.8)} strokeWidth={3} opacity={oAx} />);
  }
  if (oLin > 0.01) items.push(<line key="lin" x1={OX} y1={OY} x2={px(WMAX)} y2={py(util(WMAX))} stroke={C.txt2} strokeWidth={3} strokeDasharray="12 10" opacity={oLin} />);
  if (oC > 0.01) {
    const n = Math.max(2, Math.round(NPT * draw));
    const pts = Array.from({length: n}, (_, i) => {
      const a = CURVE[i];
      const b = LEM[i];
      const k = lerp(1, 0.5, shrink);
      const x = lerp(a.x, b.x, m);
      const y = lerp(a.y, b.y, m);
      return `${(540 + (x - 540) * k).toFixed(1)},${(800 + (y - 800) * k).toFixed(1)}`;
    });
    const d = `M${pts.join('L')}`;
    items.push(<path key="cg" d={d} fill="none" stroke={GOLD} strokeWidth={22 + 30 * glow} strokeOpacity={(0.12 + 0.2 * glow) * oC} strokeLinecap="round" strokeLinejoin="round" />);
    items.push(<path key="c" d={d} fill="none" stroke={GOLD} strokeWidth={lerp(6, 12, m)} strokeLinecap="round" strokeLinejoin="round" opacity={oC} />);
  }
  // Markierungen: +1.000 € beim Millionär und bei jemandem ohne Vermögen
  const oR = show(t, T.millionaer - 0.1, 0.5) * oAx;
  const oP = show(t, T.nichts, 0.5) * oAx;
  if (oR > 0.01) items.push(<circle key="mr" cx={px(1e6)} cy={py(util(1e6))} r={16} fill="none" stroke={C.txt} strokeWidth={3} opacity={oR} />);
  if (oP > 0.01) {
    items.push(<line key="mp" x1={OX - 16} x2={OX - 16} y1={py(0)} y2={py(util(1000))} stroke={KOPF} strokeWidth={8} strokeLinecap="round" opacity={oP} />);
    items.push(<line key="mp2" x1={OX - 26} x2={OX - 6} y1={py(util(1000))} y2={py(util(1000))} stroke={KOPF} strokeWidth={4} opacity={oP} />);
  }
  const lab = (x: number, y: number, o: number, main: React.ReactNode, sub: string, col: string, k: string) =>
    o <= 0.01 ? null : (
      <div key={k} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translateY(${(1 - o) * 10}px)`, opacity: o, textAlign: 'center', whiteSpace: 'nowrap', textShadow: shadow}}>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 28, color: C.txt2}}>{sub}</div>
        <div style={{fontFamily: F.display, fontWeight: 800, fontSize: 40, color: col}}>{main}</div>
      </div>
    );
  return (
    <>
      <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {items}
      </svg>
      {oAx > 0.01 ? (
        <>
          <div style={{position: 'absolute', left: OX, top: py(7.4) - 34, transform: 'translate(-50%,-50%)', fontFamily: F.body, fontWeight: 600, fontSize: 30, color: C.txt2, opacity: oAx}}>Nutzen</div>
          <div style={{position: 'absolute', left: OX + 730, top: OY + 84, transform: 'translate(-100%,-50%)', fontFamily: F.body, fontWeight: 600, fontSize: 30, color: C.txt2, opacity: oAx}}>Vermögen</div>
          <div style={{position: 'absolute', left: px(1e6), top: OY + 40, transform: 'translate(-50%,-50%)', fontFamily: F.mono, fontWeight: 600, fontSize: 24, color: C.txt2, opacity: oAx}}>1 Mio. €</div>
          <div style={{position: 'absolute', left: px(650000), top: OY - ((util(WMAX) * PXU) * 650000) / WMAX + 40, transform: 'translate(-20%,-50%)', fontFamily: F.body, fontWeight: 600, fontSize: 28, color: C.txt2, opacity: oLin}}>linear</div>
          <div style={{position: 'absolute', left: 470, top: 820, transform: 'translate(-50%,-50%)', fontFamily: F.body, fontWeight: 700, fontSize: 28, color: GOLD, opacity: show(t, T.linear + 1.2, 0.5) * oAx}}>logarithmisch</div>
        </>
      ) : null}
      {lab(640, 540, oR, <>Nutzen +{DU_RICH_S}</>, '1 Mio. € + 1.000 €:', C.txt, 'lr')}
      {lab(470, 1196, oP, <>Nutzen +{DU_POOR_S}</>, '0 € + 1.000 €:', KOPF, 'lp')}
    </>
  );
};

/* ---------- Schluss ---------- */

const Question: React.FC = () => {
  const t = useSec();
  const at = T.ende - 0.4;
  const p = easeOutExpo(clamp((t - at) / 0.7));
  if (p <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1060, textAlign: 'center', fontFamily: F.display, fontWeight: 800, fontSize: 72, lineHeight: 1.08, letterSpacing: '-.03em', color: C.txt, opacity: p, transform: `translateY(${(1 - p) * 24}px)`, textShadow: shadow}}>
      Wie viel würdest
      <br />
      du <span style={{color: GOLD}}>bezahlen?</span>
    </div>
  );
};

const LogoMark: React.FC = () => {
  const t = useSec();
  const a0 = show(t, 3.2, 0.7);
  if (a0 <= 0) return null;
  const k = prog(t, T.ende + 0.2, 1.0);
  const size = lerp(56, 92, k);
  const cx = lerp(W - MARGIN - 34 - 28, 540, k);
  const cy0 = lerp(336, 1330, k);
  const glint = clamp((t - 3.2) / 1.1);
  const ow = show(t, T.ende + 0.9, 0.5);
  return (
    <>
      <div style={{position: 'absolute', left: cx - size / 2, top: cy0 - size / 2, width: size, height: size, opacity: a0 * lerp(0.85, 1, k)}}>
        <Img src={staticFile('unimathe-logo.webp')} style={{width: size, height: size, borderRadius: size * 0.223, boxShadow: `0 ${10 + 10 * k}px ${30 + 30 * k}px rgba(30,139,219,${0.25 + 0.15 * k})`, display: 'block'}} />
        {glint > 0 && glint < 1 ? (
          <div style={{position: 'absolute', inset: 0, borderRadius: size * 0.223, background: `linear-gradient(115deg, rgba(255,255,255,0) ${glint * 140 - 40}%, rgba(255,255,255,.55) ${glint * 140 - 20}%, rgba(255,255,255,0) ${glint * 140}%)`}} />
        ) : null}
      </div>
      {ow > 0.01 ? <div style={{position: 'absolute', left: 0, right: 0, top: 1408, textAlign: 'center', transform: 'translateY(-50%)', fontFamily: F.display, fontWeight: 800, fontSize: 38, letterSpacing: '-.02em', color: C.txt, opacity: ow * 0.9}}>UniMathe</div> : null}
    </>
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
      <div style={{maxWidth: 820, padding: '8px 18px', borderRadius: 12, background: 'rgba(7,8,26,.62)', fontFamily: F.body, fontWeight: 500, fontSize: 30, lineHeight: 1.3, color: 'rgba(243,244,251,.88)', textAlign: 'center'}}>{c.text}</div>
    </div>
  );
};

const Flash: React.FC = () => {
  const t = useSec();
  const fl = Math.max(bump(t, T.unendlich, 0.5) * 0.6, bump(t, T.inf + 0.05, 0.6), bump(t, T.komma + 0.1, 0.5) * 0.4);
  return fl > 0 ? <AbsoluteFill style={{background: C.txt, opacity: 0.07 * fl}} /> : null;
};

/* ---------- Ton ---------- */

const SFX: [number, string, number][] = [
  [0.0, 'whoosh', 0.3],
  ...AMOUNTS.slice(0, 3).map(([at]) => [at, 'tick', 0.22] as [number, string, number]),
  [T.unendlich, 'accent', 0.3],
  [T.million, 'click', 0.26],
  [T.zwanzig, 'click', 0.26],
  [TOSS, 'whoosh', 0.32],
  [TOSS + TOSS_D, 'click', 0.3],
  [LT[0].pay, 'accent_small', 0.22],
  [LT[1].node, 'click', 0.2],
  [T.verdoppeln, 'tick', 0.22],
  [LT[1].pay, 'accent_small', 0.22],
  [LT[2].node, 'click', 0.2],
  [LT[2].pay, 'accent_small', 0.22],
  ...LT.slice(3).map((L) => [L.node, 'tick', 0.16] as [number, string, number]),
  [T.tausend + 0.05, 'accent_small', 0.26],
  [T.endet + 0.1, 'whoosh', 0.2],
  [FLY0, 'whoosh', 0.26],
  [T.einen1, 'click', 0.26],
  [T.wieder, 'click', 0.26],
  [T.einen3 - 0.1, 'click', 0.26],
  [GRID_T0 + 0.2, 'rise', 0.22],
  [T.inf, 'accent', 0.34],
  [T.inf + 0.05, 'lock', 0.24],
  // nach dem harten Schnitt: Stille, nur leise Akzente
  [T.millionEintritt, 'tick', 0.18],
  [T.haelfte, 'swell', 0.14],
  [T.komma, 'accent_small', 0.22],
  [T.paradox, 'swell', 0.2],
  [MORPH0, 'whoosh', 0.18],
  [T.ende - 0.4, 'accent_small', 0.2],
];

/* ---------- Komposition ---------- */

export type SPProps = {music: boolean; voice: boolean};

export const VideoSP: React.FC<SPProps> = ({music, voice}) => {
  useTexFonts();
  const ready = useTexReady();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Backdrop gx={540} gy={900} strength={0.85} />
      <Sparkles />
      <Hook />
      <Tree />
      <MainCoin />
      {ready ? (
        <>
          <Header />
          <Formula />
          <Grid />
          <BigInf />
          <MillionPill />
          <Chart />
          <Players />
          <Versus />
          <Title />
          <Utility />
        </>
      ) : null}
      <Question />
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

export const SP_TOTAL = TOTAL;
export const SP_HOLD = HOLD;
