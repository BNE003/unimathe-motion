// Erklärvideo „Was ist eigentlich eine Determinante?“
// Weg: det(A) = 5 ausrechnen → Einheitsquadrat → Spalten = Ziele der Basisvektoren → Fläche 5 → det(B) = −2: gespiegelt
// → det(C) = 0: alles fällt auf eine Gerade, keine Inverse → Übersicht → Volumen → CTA.
// Alle Bilder und Flächenzahlen kommen aus den Matrizen in linear.ts, die Bühne zeichnet Plane.tsx.
// Farben: e₁/1. Spalte Blau, e₂/2. Spalte Gelb, abgebildete Fläche Türkis, det > 0 Grün, det < 0 Orange, det = 0 Rot.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import 'katex/dist/katex.min.css';
import {C, H, W} from '../theme';
import {F, useTexFonts} from '../fonts';
import {bump, clamp, easeInOutCubic, lerp, sec, springOS} from '../math';
import {Backdrop, Grain, Tex, useSec} from '../ui';
import {MUSIC, DUR, T, TOTAL, V, VOICE, VOICE_PIECES} from './timeline';
import {Atom, hide, layoutState, MAX_W, Node, rgba, shadow, show, useTexReady} from './kit';
import {AppPill, Cta, GridBg, LogoCta, Subtitles} from './shell';
import {ap, CUTS, det, P} from './linear';
import {BACK, CAMS, camAt, KREIS, kv, matAt, planeO, px} from './state';
import {BL, cutState, GN, kartenO, MCOL, MINIS, OR, PK, Plane, RD, TQ, VI, WEG, YE} from './Plane';
import {raumO, Space} from './Space';

const WH = C.txt;
const CX = 520;
const e01 = (t: number, at: number, d = 0.5) => easeInOutCubic(clamp((t - at) / d));

/* ---------- Bausteine ---------- */

const Num: React.FC<{x: number; y: number; tex: string; size: number; color?: string; o?: number; glow?: number; k?: number}> = ({x, y, tex, size, color = WH, o = 1, glow = 0, k = 1}) =>
  o <= 0.01 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${k * (1 + 0.1 * glow)})`, opacity: o, whiteSpace: 'nowrap', textShadow: glow > 0.02 ? `0 0 ${12 + 30 * glow}px ${color}, ${shadow}` : shadow}}>
      <Tex tex={tex} size={size} style={{color}} />
    </div>
  );
const Txt: React.FC<{x?: number; y: number; o: number; size?: number; color?: string; weight?: number; ls?: string; children: React.ReactNode}> = ({x = CX, y, o, size = 38, color = WH, weight = 600, ls, children}) =>
  o <= 0.01 ? null : <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) translateY(${(1 - o) * 12}px)`, opacity: o, textAlign: 'center', whiteSpace: 'nowrap', fontFamily: F.display, fontWeight: weight, fontSize: size, letterSpacing: ls ?? '-.015em', color, textShadow: shadow}}>{children}</div>;
const Pill: React.FC<{x: number; y: number; o: number; color: string; children: React.ReactNode}> = ({x, y, o, color, children}) =>
  o <= 0.01 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${0.9 + 0.1 * o})`, opacity: clamp(o), padding: '12px 24px', borderRadius: 999, border: `2.5px solid ${rgba(color, 0.75)}`, background: 'rgba(9,11,34,.86)', fontFamily: F.display, fontWeight: 700, fontSize: 34, letterSpacing: '-.015em', color, whiteSpace: 'nowrap', boxShadow: `0 0 26px ${rgba(color, 0.22)}`}}>{children}</div>
  );

// Rechenzeile: jedes Zeichen hat seine Zeit; mit `from` fliegt es von dort an seinen Platz (z. B. aus der Matrix)
type RA = Atom & {t0: number; from3?: {x: number; y: number; s: number}; d?: number};
const r = (id: string, tex: string, t0: number, color: string = WH, extra: Partial<RA> = {}): RA => ({id, tex, t0, color, ...extra});
type RowDef = {name: string; nodes: RA[]; cx: number; y: number; size: number};
const place = (d: RowDef) => layoutState({at: 0, nodes: d.nodes as Node[]}, d.cx, d.y, d.size);
const spot = (d: RowDef, id: string) => {
  const q = place(d).atoms[id];
  return {x: q.x, y: q.y, s: d.size};
};
const Row: React.FC<{d: RowDef; o?: number; glow?: Record<string, number>; only?: Record<string, number>}> = ({d, o = 1, glow = {}, only = {}}) => {
  const t = useSec();
  if (o <= 0.01) return null;
  return (
    <>
      {Object.values(place(d).atoms).map((q) => {
        const a = q.a as RA;
        const f = a.from3;
        const e = f ? e01(t, a.t0, a.d ?? 0.55) : show(t, a.t0, 0.4);
        if (t < a.t0) return null;
        const x = f ? lerp(f.x, q.x, e) : q.x;
        const y = f ? lerp(f.y, q.y, e) - Math.sin(Math.PI * e) * (a.arc ?? 26) : q.y + (1 - e) * 14;
        const k = f ? lerp(f.s / d.size, 1, e) : 1;
        return <Num key={a.id} x={x} y={y} k={k} tex={a.tex} size={d.size} color={a.color} o={o * (f ? clamp(e * 5) : e) * (only[a.id] ?? 1)} glow={glow[a.id] ?? 0} />;
      })}
    </>
  );
};

/* ---------- Matrix mit farbigen Spalten ---------- */

type MDef = {name: string; x: number; y: number; size: number; e: [[string, string], [string, string]]; hw?: number}; // hw: halbe Klammerbreite
const cell = (m: MDef, i: number, j: number) => ({x: m.x + (j ? 0.8 : -0.8 - ((m.hw ?? 1.52) - 1.52) * 0.45) * m.size, y: m.y + (i ? 1 : -1) * 0.66 * m.size, s: m.size});
const colPos = (m: MDef, j: number) => ({x: cell(m, 0, j).x, y: m.y, s: m.size});
const Matrix: React.FC<{m: MDef; at: number; o?: number; col?: [number, number]; d1?: number; d2?: number; dO?: number}> = ({m, at, o = 1, col = [0, 0], d1 = 0, d2 = 0, dO = 1}) => {
  const t = useSec();
  const inn = show(t, at, 0.5) * o;
  if (inn <= 0.01) return null;
  const s = m.size;
  const hw = 1.52 * s; // rechte Klammer
  const hl = (m.hw ?? 1.52) * s;
  const hh = 1.32 * s;
  const w = 0.22 * s;
  const colr = [BL, YE];
  const line = (i0: number, j0: number, i1: number, j1: number, k: number, c: string) => {
    const [p, q] = [cell(m, i0, j0), cell(m, i1, j1)];
    const dx = (q.x - p.x) * 0.36;
    const dy = (q.y - p.y) * 0.42;
    const [x0, y0, x1, y1] = [p.x - dx, p.y - dy, q.x + dx, q.y + dy];
    return k <= 0 ? null : <line x1={x0} y1={y0} x2={lerp(x0, x1, k)} y2={lerp(y0, y1, k)} stroke={c} strokeWidth={s * 0.085} strokeLinecap="round" opacity={0.5 * dO} />;
  };
  return (
    <div style={{position: 'absolute', inset: 0, opacity: inn, transform: `translateY(${(1 - show(t, at, 0.5)) * 16}px)`}}>
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, filter: `drop-shadow(0 0 10px ${C.bg})`}}>
        {[0, 1].map((j) => (
          <rect key={j} x={colPos(m, j).x - 0.62 * s} y={m.y - 1.24 * s} width={1.24 * s} height={2.48 * s} rx={0.24 * s} fill={rgba(colr[j], 0.2 * col[j])} stroke={rgba(colr[j], 0.8 * col[j])} strokeWidth={3} />
        ))}
        {line(0, 0, 1, 1, d1, GN)}
        {line(0, 1, 1, 0, d2, C.vec)}
        {[-1, 1].map((q) => (
          <path key={q} d={`M ${m.x + q * ((q < 0 ? hl : hw) - w)} ${m.y - hh} Q ${m.x + q * ((q < 0 ? hl : hw) + w)} ${m.y} ${m.x + q * ((q < 0 ? hl : hw) - w)} ${m.y + hh}`} fill="none" stroke={WH} strokeWidth={s * 0.065} strokeLinecap="round" />
        ))}
      </svg>
      <Num x={m.x - hl - 1.42 * s} y={m.y} tex={`${m.name}=`} size={s} />
      {[0, 1].map((i) => [0, 1].map((j) => <Num key={`${i}${j}`} x={cell(m, i, j).x} y={cell(m, i, j).y} tex={m.e[i][j]} size={s} color={colr[j]} glow={0.7 * col[j]} />))}
    </div>
  );
};

/* ---------- Szene 1: Hook ---------- */

const MH: MDef = {name: 'A', x: 650, y: 705, size: 124, e: [['3', '1'], ['1', '2']]};
const HR1: RowDef = {
  name: 'Hook 1', cx: CX, y: 990, size: 76,
  nodes: [
    r('d', '\\det(A)', 0.95), r('=', '=', 0.95),
    r('a', '3', T.d1 + 0.12, BL, {from3: cell(MH, 0, 0)}), r('m1', '\\cdot', T.d1 + 0.45), r('b', '2', T.d1 + 0.18, YE, {from3: cell(MH, 1, 1)}),
    r('-', '-', T.d2 + 0.1),
    r('c', '1', T.d2 + 0.12, YE, {from3: cell(MH, 0, 1)}), r('m2', '\\cdot', T.d2 + 0.42), r('e', '1', T.d2 + 0.18, BL, {from3: cell(MH, 1, 0)}),
  ],
};
const HR2: RowDef = {name: 'Hook 2', cx: CX, y: 1125, size: 108, nodes: [r('d', '\\det(A)', T.fuenf - 0.2), r('=', '=', T.fuenf - 0.2), r('5', '5', T.fuenf, GN)]};

const Hook: React.FC = () => {
  const t = useSec();
  if (t > T.mat + 0.4) return null;
  const dim = 1 - 0.9 * e01(t, T.gitter - 0.05, 0.45);
  const out = 1 - e01(t, T.ebene - 0.25, 0.4);
  const up = e01(t, T.ebene - 0.05, 0.9);
  const g5 = Math.max(bump(t, T.fuenf, 0.9), bump(t, V(7.6), 1));
  const k = lerp(1, 0.52, up);
  return (
    <>
      <Txt y={352} o={out} size={54} weight={600} color="#C9CEEA">Was ist eigentlich eine</Txt>
      <Txt y={440} o={out} size={98} weight={800} ls="-.03em">DETERMINANTE?</Txt>
      <Matrix m={MH} at={-0.35} o={Math.min(dim, out)} d1={e01(t, T.d1 - 0.05, 0.4)} d2={e01(t, T.d2 - 0.05, 0.4)} />
      <Row d={HR1} o={Math.min(dim, out)} />
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${CX}px ${HR2.y}px`, transform: `translateY(${(350 - HR2.y) * up}px) scale(${k})`, opacity: hide(t, T.mat - 0.15, 0.35)}}>
        <Row d={HR2} glow={{'5': g5}} />
      </div>
    </>
  );
};

/* ---------- Szene 2: Einheitsquadrat ---------- */

const cam2 = CAMS[1].c;
const S1P = px(cam2, [0.5, 0]);
const S2P = px(cam2, [1, 0.5]);
const seite1 = {x: S1P[0], y: S1P[1] + 46, s: 60};
const seite2 = {x: S2P[0] + 40, y: S2P[1], s: 60};
const QR: RowDef = {
  name: 'Quadrat', cx: CX, y: 505, size: 96,
  nodes: [r('a', '1', T.rechn, BL, {from3: seite1, d: 0.7}), r('m', '\\cdot', T.rechn + 0.6), r('b', '1', T.rechn + 0.25, YE, {from3: seite2, d: 0.7}), r('=', '=', V(16.9)), r('c', '1', T.flaeche)],
};
const Unit: React.FC = () => {
  const t = useSec();
  const o = hide(t, T.mat - 0.15, 0.35);
  if (t < T.ebene || o <= 0.01) return null;
  const c = camAt(t);
  const e1 = px(c, [1, 0]);
  const e2 = px(c, [0, 1]);
  const m = px(c, [0.5, 0.5]);
  return (
    <>
      <Num x={e1[0] + 74} y={e1[1] + 50} tex="\vec e_1=(1,0)" size={38} color={BL} o={o * show(t, T.e1 + 0.45)} />
      <Num x={e2[0] + 14} y={e2[1] - 46} tex="\vec e_2=(0,1)" size={38} color={YE} o={o * show(t, T.e2 + 0.45)} />
      <Num x={seite1.x} y={seite1.y} tex="1" size={60} color={BL} o={o * show(t, T.seite1)} glow={bump(t, T.seite1, 0.7)} />
      <Num x={seite2.x} y={seite2.y} tex="1" size={60} color={YE} o={o * show(t, T.seite2)} glow={bump(t, T.seite2, 0.7)} />
      <Row d={QR} o={o} glow={{c: bump(t, T.flaeche, 0.8)}} />
      <Num x={m[0]} y={m[1]} tex="\text{Fläche}=1" size={58} o={o * show(t, T.flaeche + 0.1)} glow={bump(t, T.flaeche + 0.1, 0.8) * 0.6} />
    </>
  );
};

/* ---------- Szene 3: Spalten = Ziele ---------- */

const MA: MDef = {name: 'A', x: 322, y: 432, size: 60, e: [['3', '1'], ['1', '2']]};
const vec = (x: string, y: string) => `\\begin{pmatrix}${x}\\\\${y}\\end{pmatrix}`;
const prod = (n: string, y: number, src: [string, string], to: [string, string], t0: number, fly: number, c: string, from: {x: number; y: number}, arc: number): RowDef => ({
  name: `Produkt ${n}`, cx: 690, y, size: 40,
  nodes: [r('A', n, t0), r('v', vec(...src), t0 + 0.1, WH, {pad: 0.1}), r('=', '=', t0 + 0.2), r('w', vec(...to), fly, c, {from3: {...from, s: 60}, d: 0.75, arc})],
});
const PR1 = prod('A', 360, ['1', '0'], ['3', '1'], T.sp1 + 0.1, T.fly1, BL, colPos(MA, 0), 95);
const PR2 = prod('A', 503, ['0', '1'], ['1', '2'], T.sp2 + 0.05, T.fly2, YE, colPos(MA, 1), -165);
const Coord: React.FC<{p: P; dx: number; dy: number; tex: string; color: string; o: number; size?: number}> = ({p, dx, dy, tex, color, o, size = 38}) => {
  const t = useSec();
  const q = px(camAt(t), p);
  return <Num x={q[0] + dx} y={q[1] + dy} tex={tex} size={size} color={color} o={o} />;
};
const Columns: React.FC = () => {
  const t = useSec();
  if (t < T.mat || t > T.vorher + 1) return null;
  const o = hide(t, T.vorher - 0.45, 0.35);
  const lab = show(t, T.mat + 0.9) * hide(t, T.trans, 0.3);
  const M = matAt(t);
  const pk = (at: number, end: number) => e01(t, at, 0.35) * (1 - e01(t, end, 0.4));
  const both = pk(T.trans + 0.1, T.trans + DUR.trans);
  const co = hide(t, T.recht - 0.1, 0.35);
  return (
    <>
      <Matrix m={MA} at={T.mat + 0.2} o={o} col={[Math.max(pk(T.sp1 - 0.1, T.sp2 - 0.25), both), Math.max(pk(T.sp2 - 0.1, T.trans - 0.3), both)]} />
      <Row d={PR1} o={o} glow={{w: 0.6 * bump(t, T.fly1 + 0.7, 0.8)}} />
      <Row d={PR2} o={o} glow={{w: 0.6 * bump(t, T.fly2 + 0.7, 0.8)}} />
      <Coord p={M.a} dx={26} dy={38} tex="\vec e_1" color={BL} o={lab} />
      <Coord p={M.b} dx={-34} dy={-12} tex="\vec e_2" color={YE} o={lab} />
      <Coord p={[3, 1]} dx={76} dy={18} tex="(3,1)" color={BL} o={show(t, T.ziel1 + 0.15) * co} />
      <Coord p={[1, 2]} dx={-58} dy={-24} tex="(1,2)" color={YE} o={show(t, T.ziel2 + 0.15) * co} />
      <Coord p={[4, 3]} dx={-40} dy={-34} tex="(4,3)" color={TQ} o={show(t, T.trans + DUR.trans - 0.2) * co} />
    </>
  );
};

/* ---------- Szene 4: Fläche 5 ---------- */

const VOR: RowDef = {name: 'vorher', cx: 288, y: 350, size: 39, nodes: [r('f', '\\text{Fläche vorher}', T.vorher), r('=', '=', T.vorher), r('1', '1', T.vorher + 0.15, BL)]};
const NACH: RowDef = {name: 'nachher', cx: 728, y: 350, size: 39, nodes: [r('f', '\\text{Fläche nachher}', T.nachher), r('=', '=', T.nachher), r('5', '5', T.gleich5 + 0.25, TQ)]};
const RR: RowDef = {
  name: 'Rechteck', cx: CX, y: 478, size: 52,
  nodes: [
    r('4', '4', T.recht + 0.5), r('m', '\\cdot', T.recht + 0.6), r('3', '3', T.recht + 0.7),
    r('-1', '-', T.weg1 + 0.05), r('x1', '2\\cdot 1{,}5', T.weg1 + 0.1),
    r('-2', '-', T.weg2 + 0.05), r('x2', '2\\cdot 1', T.weg2 + 0.1),
    r('-3', '-', T.weg3 + 0.05), r('x3', '2\\cdot 1', T.weg3 + 0.1),
    r('=', '=', T.gleich5 - 0.2), r('5', '5', T.gleich5, TQ),
  ],
};
const DR: RowDef = {
  name: 'det A = 5', cx: CX, y: 478, size: 66,
  nodes: [r('d', '\\det(A)', T.det5), r('=', '=', T.det5), r('a', '3', T.det5 + 0.1, BL), r('m1', '\\cdot', T.det5 + 0.1), r('b', '2', T.det5 + 0.1, YE), r('-', '-', T.det5 + 0.25), r('c', '1', T.det5 + 0.25, YE), r('m2', '\\cdot', T.det5 + 0.25), r('e', '1', T.det5 + 0.25, BL), r('=2', '=', T.det5 + 0.45), r('5', '5', T.det5 + 0.5, GN)],
};
const camA = CAMS[2].c;
const MITTE = px(camA, [2, 1.5]);
const FL: RowDef = {name: 'Fläche = 5', cx: MITTE[0], y: MITTE[1], size: 58, nodes: [r('f', '\\text{Fläche}', T.flug5 - 0.3), r('=', '=', T.flug5 - 0.3), r('5', '5', T.flug5, WH, {from3: spot(DR, '5'), d: 0.8})]};
const FK: RowDef = {name: 'Faktor', cx: CX, y: 430, size: 43, nodes: [r('d', '|\\det(A)|', T.faktor), r('=', '=', T.faktor), r('f', '\\text{Flächenskalierungsfaktor}', T.faktor + 0.12, GN)]};

const Five: React.FC = () => {
  const t = useSec();
  if (t < T.vorher - 0.1 || t > T.zurueckB + 0.6) return null;
  const c = camAt(t);
  const top = hide(t, T.faktor - 0.35, 0.3);
  const rect = show(t, T.recht + 0.5) * hide(t, T.det5 - 0.15, 0.3);
  const end = hide(t, T.zurueckB - 0.1, 0.35);
  const el = show(t, T.kreis2 + KREIS - 0.25);
  return (
    <>
      <Row d={VOR} o={top} />
      <Row d={NACH} o={top} glow={{'5': bump(t, T.gleich5 + 0.25, 0.9)}} />
      <Num x={spot(NACH, '5').x} y={NACH.y} tex="?" size={39} color={TQ} o={top * show(t, T.nachher + 0.15) * hide(t, T.gleich5 + 0.15, 0.2)} />
      <Row d={RR} o={hide(t, T.det5 - 0.25, 0.3)} glow={{'5': bump(t, T.gleich5, 0.9)}} />
      <Num x={px(c, [2, 0])[0]} y={px(c, [0, 0])[1] + 36} tex="4" size={48} o={rect} />
      <Num x={px(c, [0, 0])[0] - 34} y={px(c, [0, 1.5])[1]} tex="3" size={48} o={rect} />
      {CUTS.map((g, i) => {
        const {o, go} = cutState(t, i);
        return g.map((q, j) => {
          const p = px(c, [q.label[0] + q.dir[0] * go * 0.55, q.label[1] + q.dir[1] * go * 0.55]);
          return <Num key={`${i}${j}`} x={p[0]} y={p[1]} tex={q.area === 1 ? '1' : '1{,}5'} size={38} o={o * hide(t, T.det5 - 0.2, 0.3)} />;
        });
      })}
      <Row d={DR} o={hide(t, T.faktor - 0.35, 0.3)} glow={{'5': bump(t, T.det5 + 0.5, 0.8)}} />
      <Row d={FL} o={hide(t, T.kreis - 0.15, 0.3)} glow={{'5': bump(t, T.flug5 + 0.75, 0.9)}} />
      <Row d={FK} o={end} />
      <Txt y={520} o={end * show(t, T.kreis2 + 0.1)} size={38} color="#C9CEEA" weight={500}>Jede Fläche wird 5-mal so groß.</Txt>
      <Num x={MITTE[0]} y={MITTE[1]} tex="\times\,5" size={82} o={el * end} glow={bump(t, T.kreis2 + KREIS - 0.2, 0.8)} />
    </>
  );
};

/* ---------- Szene 5: negative Determinante ---------- */

const MB: MDef = {name: 'B', x: 346, y: 432, size: 60, hw: 1.95, e: [['-2', '0'], ['0', '1']]};
const BR1: RowDef = {
  name: 'det B', cx: 698, y: 375, size: 41,
  nodes: [r('d', '\\det(B)', T.detB), r('=', '=', T.detB), r('a', '-2', T.detB + 0.15, BL), r('m1', '\\cdot', T.detB + 0.18), r('b', '1', T.detB + 0.22, YE), r('-', '-', T.detB + 0.5), r('c', '0', T.detB + 0.5, YE), r('m2', '\\cdot', T.detB + 0.58), r('e', '0', T.detB + 0.56, BL)],
};
const BR2: RowDef = {name: 'det B = -2', cx: 698, y: 490, size: 66, nodes: [r('d', '\\det(B)', T.minus - 0.15), r('=', '=', T.minus - 0.15), r('-', '-', T.minus + 0.05, OR, {pad: 0.02}), r('2', '2', T.minus + 0.05, OR)]};
const BR3: RowDef = {name: '|det B| = 2', cx: 698, y: 490, size: 62, nodes: [r('d', '|\\det(B)|', T.mal2 - 0.35), r('=', '=', T.mal2 - 0.35), r('2', '2', T.mal2 - 0.1, TQ)]};
const de = (v: number, n = 2) => v.toFixed(n).replace('.', '{,}');

const Counter: React.FC<{x: number; y: number; size: number; o: number; color: string}> = ({x, y, size, o, color}) => {
  const t = useSec();
  const v = Math.abs(det(matAt(t)));
  const whole = Math.abs(v - Math.round(v)) < 0.0005;
  if (o <= 0.01) return null;
  return (
    <>
      <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-100%, -50%)', opacity: o, whiteSpace: 'nowrap', textShadow: shadow}}>
        <Tex tex="\text{Fläche}\,=\," size={size} style={{color: WH}} />
      </div>
      <div style={{position: 'absolute', left: x + 8, top: y, transform: 'translate(0, -50%)', opacity: o, whiteSpace: 'nowrap', textShadow: whole ? `0 0 22px ${color}, ${shadow}` : shadow}}>
        <Tex tex={whole ? `${Math.round(v)}` : de(v)} size={size} style={{color}} />
      </div>
    </>
  );
};

const Negative: React.FC = () => {
  const t = useSec();
  if (t < T.matB - 0.2 || t > T.zurueckC + 0.6) return null;
  const c = camAt(t);
  const o = hide(t, T.zurueckC - 0.1, 0.35);
  const up = e01(t, T.mal2 - 0.75, 0.5);
  const at0 = (p: P, dx: number, dy: number): P => [px(c, p)[0] + dx, px(c, p)[1] + dy];
  const l1 = at0([0.5, 0], 6, 52);
  const l2 = at0([-1, 0], 0, 52);
  return (
    <>
      <Matrix m={MB} at={T.matB} o={o} d1={e01(t, T.detB + 0.05, 0.35)} d2={e01(t, T.detB + 0.45, 0.35)} dO={hide(t, T.minus + 0.8, 0.5)} />
      <Row d={BR1} o={o * hide(t, T.mal2 - 0.8, 0.3)} />
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${BR2.cx}px ${BR2.y}px`, transform: `translateY(${(378 - BR2.y) * up}px) scale(${lerp(1, 62 / 66, up)})`}}>
        <Row d={BR2} o={o} glow={{'-': Math.max(bump(t, T.minus + 0.05, 1), bump(t, V(54.95), 1.1)), '2': 0.4 * bump(t, T.minus + 0.05, 1)}} />
      </div>
      <Row d={BR3} o={o} glow={{'2': bump(t, T.mal2 - 0.1, 0.8)}} />
      <Num x={px(c, [0.5, 1])[0]} y={px(c, [0, 1])[1] - 92} tex={`\\text{Fläche}=\\textcolor{${OR}}{-2}\\ ?`} size={52} o={show(t, T.frage) * hide(t, T.transB - 0.15, 0.3)} />
      <Counter x={px(c, [-0.5, 0])[0] + 60} y={745} size={56} color={TQ} o={show(t, T.transB + 0.1) * o} />
      <Txt x={l1[0]} y={l1[1]} o={show(t, T.arc1 + 0.3) * o} size={27} color={GN} weight={600}>gegen den Uhrzeigersinn</Txt>
      <Txt x={l2[0]} y={l2[1]} o={show(t, T.arc2 + 0.3) * o} size={27} color={OR} weight={600}>im Uhrzeigersinn</Txt>
      <Pill x={268} y={1240} o={springOS(clamp((t - T.mal2) / 0.6)) * o} color={TQ}>Fläche × 2</Pill>
      <Pill x={655} y={1240} o={springOS(clamp((t - T.orient) / 0.6)) * o} color={OR}>Orientierung umgekehrt</Pill>
    </>
  );
};

/* ---------- Szene 6: Determinante null ---------- */

const MC: MDef = {name: 'C', x: 322, y: 432, size: 60, e: [['2', '4'], ['1', '2']]};
const CR1: RowDef = {
  name: 'det C', cx: 688, y: 375, size: 45,
  nodes: [r('d', '\\det(C)', T.detC - 0.1), r('=', '=', T.detC - 0.1), r('a', '2', T.detC + 0.1, BL), r('m1', '\\cdot', T.detC + 0.13), r('b', '2', T.detC + 0.16, YE), r('-', '-', T.detC + 0.4), r('c', '4', T.detC + 0.4, YE), r('m2', '\\cdot', T.detC + 0.43), r('e', '1', T.detC + 0.46, BL)],
};
const CR2: RowDef = {name: 'det C = 0', cx: 688, y: 490, size: 74, nodes: [r('d', '\\det(C)', T.null0 - 0.1), r('=', '=', T.null0 - 0.1), r('0', '0', T.null0 + 0.05, RD)]};
const CV: RowDef = {name: 'Spalten', cx: 300, y: 602, size: 38, nodes: [r('w', vec('4', '2'), T.spalten, YE), r('=', '=', T.spalten + 0.2), r('2', '2\\,\\cdot', T.spalten + 0.3), r('v', vec('2', '1'), T.spalten + 0.4, BL)]};
const P1 = prod('C', 360, ['2', '0'], ['4', '2'], T.transP + 0.05, T.transP + 0.8, PK, {x: 0, y: 0}, 0);
const P2 = prod('C', 503, ['0', '1'], ['4', '2'], T.transP + 0.2, T.transP + 1.0, VI, {x: 0, y: 0}, 0);
P1.nodes[1].color = PK;
P2.nodes[1].color = VI;
[P1, P2].forEach((p) => delete p.nodes[3].from3); // erscheint einfach, sobald der Punkt ankommt

const Zero: React.FC = () => {
  const t = useSec();
  if (t < T.matC - 0.2 || t > T.karten + 0.6) return null;
  const mo = hide(t, T.folge - 0.1, 0.35);
  const calc = hide(t, T.punkte - 0.5, 0.35);
  const back = hide(t, T.zurueckP - 0.1, 0.35);
  const end = hide(t, T.karten - 0.05, 0.35);
  const bg = 1 - 0.55 * e01(t, T.folge, 0.4);
  const landed = T.transP + DUR.transP;
  const q = show(t, T.fragez) * end * bg;
  const dimK = show(t, T.dim, 0.5);
  return (
    <>
      <Matrix m={MC} at={T.matC} o={mo} d1={e01(t, T.detC, 0.35)} d2={e01(t, T.detC + 0.35, 0.35)} dO={hide(t, T.null0 + 0.8, 0.5)} col={[bump(t, T.spalten, 1.6), bump(t, T.spalten, 1.6)]} />
      <Row d={CR1} o={calc} />
      <Row d={CR2} o={calc} glow={{'0': Math.max(bump(t, T.null0 + 0.05, 1), bump(t, T.kollaps + DUR.kollaps, 1.2))}} />
      <Row d={CV} o={hide(t, T.kollaps + 0.6, 0.4)} />
      <Coord p={[2, 1]} dx={-22} dy={-44} tex="(2,1)" color={BL} o={show(t, T.zielC1 + 0.1) * back} />
      <Coord p={[4, 2]} dx={-22} dy={-44} tex="(4,2)" color={YE} o={show(t, T.zielC2 + 0.1) * back} />
      <Coord p={[5.1, 2.55]} dx={20} dy={62} tex="y=\tfrac{1}{2}x" color={RD} size={42} o={show(t, T.gerade + 0.35) * hide(t, T.zurueckP - 0.1, 0.35)} />
      <Counter x={560} y={1236} size={56} color={det(matAt(t)) < 0.0005 ? RD : TQ} o={show(t, T.kollaps - 0.05) * back} />
      <Num x={280} y={775} tex={`2\\text{D}\\;\\to\\;\\textcolor{${RD}}{1\\text{D}}`} size={80} o={dimK * back} glow={0.5 * bump(t, T.dim, 0.9)} />
      <Coord p={[2, 0]} dx={26} dy={52} tex="P=(2,0)" color={PK} o={show(t, T.punkte + 0.1) * end * bg} />
      <Coord p={[0, 1]} dx={96} dy={-80} tex="Q=(0,1)" color={VI} o={show(t, T.punkte + 0.45) * end * bg} />
      <Row d={P1} o={mo} />
      <Row d={P2} o={mo} />
      <Coord p={[4, 2]} dx={-14} dy={-62} tex="(4,2)" color={WH} size={44} o={show(t, landed + 0.05) * end * bg} />
      <Coord p={[3.1, 1.1]} dx={34} dy={34} tex="?" color={PK} size={78} o={q} />
      <Coord p={[1.9, 1.48]} dx={-10} dy={-52} tex="?" color={VI} size={78} o={q} />
      <Num x={CX} y={358} tex={`\\det(C)=\\textcolor{${RD}}{0}`} size={76} o={show(t, T.folge + 0.2) * end} glow={0.4 * bump(t, T.folge + 0.2, 0.9)} />
      <Num x={CX} y={450} tex="\Updownarrow" size={62} o={show(t, V(90.0)) * end} />
      <Txt y={540} o={show(t, V(90.5)) * end} size={62} weight={800}>keine inverse Matrix</Txt>
    </>
  );
};

/* ---------- Szene 7: Übersicht und Raum ---------- */

const INFO: {tex: string; z: string[]}[] = [
  {tex: '\\det(A)=5', z: ['Fünffache Fläche']},
  {tex: '\\det(B)=-2', z: ['Doppelte Fläche,', 'Orientierung umgekehrt']},
  {tex: '\\det(C)=0', z: ['Fläche verschwindet,', 'keine Inverse']},
];
const Summary: React.FC = () => {
  const t = useSec();
  const o = kartenO(t);
  if (o <= 0.01) return null;
  return (
    <>
      <Txt y={326} o={o} size={36} weight={700} ls=".12em" color="#C9CEEA">DIE DETERMINANTE</Txt>
      {MINIS.map((m, i) => {
        const inn = o * show(t, m.at - 0.25, 0.5);
        if (inn <= 0.01) return null;
        const col = MCOL[m.n];
        return (
          <React.Fragment key={m.n}>
            <div style={{position: 'absolute', left: 100, top: m.y - 12, width: 836, height: m.h + 24, boxSizing: 'border-box', borderRadius: 30, border: `2.5px solid ${rgba(col, 0.55)}`, opacity: inn, transform: `translateY(${(1 - inn) * 18}px)`}} />
            <div style={{position: 'absolute', left: 478, top: m.y, height: m.h, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 10, opacity: inn}}>
              <div style={{marginBottom: 12, textShadow: `0 0 ${10 + 24 * bump(t, m.at + 1.3, 0.9)}px ${rgba(col, 0.7)}`}}>
                <Tex tex={INFO[i].tex} size={62} style={{color: col}} />
              </div>
              {INFO[i].z.map((z) => (
                <div key={z} style={{fontFamily: F.display, fontWeight: 600, fontSize: 37, letterSpacing: '-.015em', color: WH, whiteSpace: 'nowrap'}}>{z}</div>
              ))}
            </div>
          </React.Fragment>
        );
      })}
    </>
  );
};

const Room: React.FC = () => {
  const t = useSec();
  const o = raumO(t);
  if (o <= 0.01) return null;
  const row = (y: number, at: number, n: string, z: string, col: string) => {
    const e = show(t, at, 0.45) * o;
    return e <= 0.01 ? null : (
      <div style={{position: 'absolute', left: 215, top: y, transform: `translateY(-50%) translateY(${(1 - e) * 12}px)`, opacity: e, display: 'flex', alignItems: 'baseline', gap: 26, whiteSpace: 'nowrap', textShadow: shadow}}>
        <span style={{fontFamily: F.display, fontWeight: 800, fontSize: 62, color: WH}}>{n}</span>
        <Tex tex="\to" size={56} style={{color: C.vec}} />
        <span style={{fontFamily: F.display, fontWeight: 800, fontSize: 62, letterSpacing: '-.02em', color: col}}>{z}</span>
      </div>
    );
  };
  return (
    <>
      <Space />
      {row(372, T.raum + 0.25, '2D', 'Flächeninhalt', BL)}
      {row(470, V(100.7), '3D', 'Volumen', TQ)}
    </>
  );
};

/* ---------- Blitz, Ton ---------- */

const Flash: React.FC = () => {
  const t = useSec();
  const fl = Math.max(bump(t, T.gleich5, 0.45) * 0.7, bump(t, T.kollaps + DUR.kollaps - 0.1, 0.5), bump(t, T.transP + DUR.transP, 0.4) * 0.5);
  return fl > 0 ? <AbsoluteFill style={{background: C.txt, opacity: 0.08 * fl}} /> : null;
};

type S3 = [number, string, number];
const SFX: S3[] = [
  [0.02, 'click', 0.2],
  [T.d1, 'tick', 0.2],
  [T.d2, 'tick', 0.13],
  [T.fuenf, 'lock', 0.17],
  [T.gitter + 0.15, 'whoosh', 0.13],
  [T.platt + 0.3, 'collapse', 0.15],
  [T.warum - 0.2, 'whoosh', 0.14],
  [T.ebene + 0.1, 'whoosh', 0.14],
  [T.e1 + 0.1, 'click', 0.2],
  [T.e2 + 0.1, 'click', 0.2],
  [T.quad + 0.2, 'rise', 0.12],
  [T.seite1, 'tick', 0.18],
  [T.seite2, 'tick', 0.18],
  [T.flaeche, 'click', 0.24],
  [T.mat + 0.1, 'whoosh', 0.12],
  [T.wackel, 'whoosh', 0.12],
  [T.sp1, 'tick', 0.18],
  [T.fly1 + 0.65, 'click', 0.18],
  [T.ziel1, 'accent_small', 0.16],
  [T.sp2, 'tick', 0.18],
  [T.fly2 + 0.65, 'click', 0.18],
  [T.ziel2, 'accent_small', 0.16],
  [T.trans + 0.2, 'rise', 0.2],
  [T.trans + 0.7, 'whoosh', 0.26],
  [T.trans + DUR.trans - 0.15, 'lock', 0.34],
  [T.vorher, 'tick', 0.14],
  [T.nachher, 'tick', 0.14],
  [T.recht + 0.1, 'whoosh', 0.12],
  ...WEG.map((w): S3 => [w + 0.1, 'click', 0.14]),
  [T.gleich5, 'lock_hi', 0.24],
  [T.det5 + 0.5, 'tick', 0.16],
  [T.flug5 + 0.7, 'lock', 0.26],
  [T.kreis + 0.1, 'whoosh', 0.12],
  [T.faktor, 'accent_small', 0.18],
  [T.kreis2 + 0.4, 'whoosh', 0.2],
  [T.kreis2 + KREIS - 0.15, 'click', 0.22],
  [T.zurueckB + 0.1, 'whoosh', 0.14],
  [T.minus + 0.05, 'accent', 0.15],
  [T.frage, 'tick', 0.16],
  [T.transB + 0.5, 'whoosh', 0.28],
  [T.transB + DUR.transB - 0.2, 'lock', 0.3],
  [T.arc1 + 0.1, 'tick', 0.18],
  [T.arc2 + 0.1, 'tick', 0.2],
  [T.mal2, 'click', 0.24],
  [T.orient, 'click', 0.24],
  [T.zurueckC + 0.1, 'whoosh', 0.14],
  [T.null0 + 0.05, 'accent', 0.16],
  [T.zielC1, 'tick', 0.18],
  [T.zielC2, 'tick', 0.18],
  [T.gerade + 0.1, 'whoosh', 0.1],
  [T.kollaps + 0.5, 'rise', 0.16],
  [T.kollaps + 1.4, 'whoosh', 0.15],
  [T.kollaps + DUR.kollaps - 0.35, 'collapse', 0.15],
  [T.dim, 'lock', 0.24],
  [T.zurueckP + 0.1, 'whoosh', 0.14],
  [T.punkte, 'click', 0.24],
  [T.punkte + 0.35, 'click', 0.24],
  [T.transP + 0.4, 'whoosh', 0.14],
  [T.transP + DUR.transP - 0.05, 'lock_hi', 0.24],
  [T.rueck + 0.1, 'whoosh', 0.12],
  [T.fragez, 'tick', 0.2],
  [T.folge + 0.2, 'accent_small', 0.13],
  [V(90.5), 'lock', 0.17],
  [T.k1 - 0.2, 'click', 0.2],
  [T.k2 - 0.2, 'click', 0.2],
  [T.k3 - 0.2, 'click', 0.2],
  [T.raum + 0.1, 'whoosh', 0.18],
  [T.spat + 0.5, 'whoosh', 0.2],
  [T.spat + 1.6, 'lock', 0.28],
  [T.cta - 0.1, 'swell', 0.28],
];

/* ---------- Prüfung und Komposition ---------- */

export type DBProps = {music: boolean; voice: boolean; check?: boolean};

const checkAll = () => {
  const errs: string[] = [];
  [HR1, HR2, QR, PR1, PR2, VOR, NACH, RR, DR, FL, FK, BR1, BR2, BR3, CR1, CR2, CV, P1, P2].forEach((d) => {
    const L = place(d);
    const v = Object.values(L.atoms);
    const x0 = Math.min(...v.map((q) => q.x - q.w / 2));
    const x1 = Math.max(...v.map((q) => q.x + q.w / 2));
    if (x0 < 90 || x1 > 940 || L.width > MAX_W + 10) errs.push(`${d.name}: ${Math.round(x0)}–${Math.round(x1)}`);
  });
  const ov = (a: RowDef, b: RowDef) => {
    const [p, q] = [Object.values(place(a).atoms), Object.values(place(b).atoms)];
    if (Math.max(...p.map((z) => z.x + z.w / 2)) + 12 > Math.min(...q.map((z) => z.x - z.w / 2))) errs.push(`${a.name} stößt an ${b.name}`);
  };
  ov(VOR, NACH);
  [PR1, PR2, BR1, BR2, BR3, CR1, CR2, P1, P2].forEach((d) => {
    const x0 = Math.min(...Object.values(place(d).atoms).map((q) => q.x - q.w / 2));
    if (x0 < MA.x + 1.6 * MA.size + (d.name.includes('det B') ? 38 : 14)) errs.push(`${d.name} stößt an die Matrix (${Math.round(x0)})`);
  });
  const inside: [string, number, P[]][] = [
    ['A', 2, [[0, 0], [3, 1], [4, 3], [1, 2]]],
    ['B', 3, [[1, 1], [-2, 0], [-2, 1]]],
    ['C', 4, [[0, 1], [6, 3], [4, 2]]],
  ];
  inside.forEach(([n, i, ps]) => ps.forEach((p) => {
    const [x, y] = px(CAMS[i].c, p);
    if (x < 90 || x > 940 || y < 600 || y > 1240) errs.push(`Szene ${n}: Punkt ${p} bei ${Math.round(x)}, ${Math.round(y)}`);
  }));
  const order: [string, number, number][] = [
    ['5 vor Vorschau', T.fuenf + 0.4, T.gitter],
    ['Vorschau zurück vor Ebene', T.platt + 0.95, T.warum - 0.35],
    ['Ebene vor e₁', T.ebene + 1.15, T.e1 + 0.05],
    ['Quadrat vor Seiten', T.quad + 0.95, T.seite1],
    ['Ziel 2 vor Transformation', T.ziel2 + 0.6, T.trans],
    ['Transformation vor Rechteck', T.trans + DUR.trans, T.recht],
    ['Rechteck vor Abziehen', T.recht + 1.2, T.weg1],
    ['Abziehen vor 5', T.weg3 + 0.6, T.gleich5 + 0.05],
    ['5 fliegt vor Kreis', T.flug5 + 0.8, T.kreis - 0.15],
    ['Kreis', T.kreis + 0.95, T.kreis2],
    ['Ellipse vor Szene 5', T.kreis2 + KREIS, T.zurueckB],
    ['B vor Orientierung', T.transB + DUR.transB, T.arc1],
    ['Zurück vor C', T.zurueckC + BACK, T.spalten],
    ['Gerade vor Kollaps', T.gerade + 0.6, T.kollaps],
    ['Kollaps vor Dimension', T.kollaps + DUR.kollaps + 0.8, T.dim],
    ['Zurück vor Punkten', T.zurueckP + BACK, T.punkte + 0.05],
    ['Punkte vor Abbildung', T.punkte + 0.65, T.transP],
    ['Verschmelzen vor Rückweg', T.transP + DUR.transP + 0.4, T.rueck],
    ['Fragezeichen vor Folgerung', T.fragez + 0.8, T.folge],
    ['Karten fertig', T.k3 + 1.5, T.raum - 0.6],
    ['Spat vor CTA', T.spat + 1.75, T.cta - 0.5],
    ['CTA', T.cta + 3, TOTAL],
  ];
  order.forEach(([n, x, y]) => {
    if (x > y + 1e-6) errs.push(`${n}: ${x.toFixed(2)} > ${y.toFixed(2)}`);
  });
  const M = matAt(T.kollaps + DUR.kollaps + 0.2);
  if (Math.abs(det(M)) > 1e-9 || Math.abs(ap(M, [3, -5])[1] - ap(M, [3, -5])[0] / 2) > 1e-9) errs.push('C: Bild liegt nicht auf y = x/2');
  if (errs.length) throw new Error('PRUEFUNG: ' + errs.join(' ; '));
};

const Stage: React.FC = () => (
  <>
    <Plane />
    <Hook />
    <Unit />
    <Columns />
    <Five />
    <Negative />
    <Zero />
    <Summary />
    <Room />
  </>
);

const Raster: React.FC = () => {
  const t = useSec();
  const o = 1 - clamp(planeO(t) * 3);
  return o <= 0.01 ? null : <AbsoluteFill style={{opacity: o}}><GridBg /></AbsoluteFill>;
};

export const VideoDB: React.FC<DBProps> = ({music, voice, check}) => {
  useTexFonts();
  const ready = useTexReady();
  if (ready && check) checkAll();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Backdrop gx={540} gy={900} strength={0.85} />
      <Raster />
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
      {music ? <Audio src={staticFile(MUSIC)} volume={voice ? 0.165 : 0.5} /> : null}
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
