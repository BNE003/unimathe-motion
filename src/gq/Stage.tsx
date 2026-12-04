// Bühne des Gruppentheorie-Videos: großes Quadrat mit vier farbigen Ecken, Platzmarken, Drehbögen, gestrichelte Achsen,
// Umklappen um eine Achse (perspektivische Drehung im Raum), Geisterquadrat, Startquadrat, Kacheln der Mengen, S₄-Raster.
// Alle Lagen entstehen aus den Matrizen in group.ts; die Ecken tragen immer ihre Farbe und ihre Nummer.
import React from 'react';
import {C, W} from '../theme';
import {F} from '../fonts';
import {bump, clamp, easeInOutCubic, lerp} from '../math';
import {Tex, useSec} from '../ui';
import {T} from './timeline';
import {CORNER, D4, EL, Mat, S4, apply, mul, rot} from './group';
import {OK, RED, ease, rgba, show, hide, shadow} from './common';

export const CORNER_COL = [C.eig, C.cyan, '#B78CFF', '#FF8AC0'];
const FACE = 'rgba(30,139,219,.13)';
const FACE_BACK = 'rgba(75,43,230,.26)';
type P2 = [number, number];
const DIAG = Math.SQRT2;

/* ---------- Bewegungen ---------- */

type Motion =
  | {kind: 'rot'; at: number; dur: number; deg: number}
  | {kind: 'flip'; at: number; dur: number; axis: P2}
  | {kind: 'set'; at: number; m: Mat};

const AX: Record<string, P2> = {v: [0, 1], h: [1, 0], d13: [Math.SQRT1_2, Math.SQRT1_2], d24: [Math.SQRT1_2, -Math.SQRT1_2]};

export const MOTIONS: Motion[] = [
  {kind: 'rot', at: T.dreh + 0.25, dur: 1.5, deg: 90},
  {kind: 'set', at: T.s4 + 0.4, m: rot(0)},
  // Teil a: Abgeschlossenheit
  {kind: 'rot', at: T.erst90 + 0.05, dur: 1.2, deg: 90},
  {kind: 'rot', at: T.dann180 + 0.05, dur: 1.6, deg: 180},
  // Skala: 180° + 270°
  {kind: 'set', at: T.allg, m: rot(0)},
  {kind: 'rot', at: T.allg + 0.35, dur: 1.2, deg: 180},
  {kind: 'rot', at: T.allg + 1.75, dur: 1.6, deg: 270},
  // neutrales Element: wieder Ausgangslage
  {kind: 'set', at: T.assoz, m: rot(0)},
  // Inverse
  {kind: 'rot', at: T.inv90 + 0.05, dur: 1.0, deg: 90},
  {kind: 'rot', at: T.inv270 + 0.1, dur: 1.9, deg: 270},
  {kind: 'rot', at: T.inv180 + 0.1, dur: 1.0, deg: 180},
  {kind: 'rot', at: T.inv180 + 1.3, dur: 1.0, deg: 180},
  // Teil b: Gegenbeispiel
  {kind: 'rot', at: T.bRot + 0.15, dur: 1.4, deg: 90},
  {kind: 'flip', at: T.bFlip + 0.45, dur: 1.8, axis: AX.v},
  // Abschluss: zurück in die Ausgangslage
  {kind: 'set', at: T.acht, m: rot(0)},
];

const SETS = MOTIONS.filter((m) => m.kind === 'set').map((m) => m.at);
// kurzes Ausblenden um jedes Zurücksetzen
const setDip = (t: number) => SETS.reduce((o, at) => Math.min(o, clamp(Math.abs(t - at) / 0.28)), 1);

const fullM = (m: Motion): Mat => {
  if (m.kind === 'rot') return rot(m.deg);
  if (m.kind === 'set') return m.m;
  const [ax, ay] = m.axis;
  return [2 * ax * ax - 1, 2 * ax * ay, 2 * ax * ay, 2 * ay * ay - 1];
};

type Pose = {pts: P2[]; z: number[]; back: boolean};
const poseFrom = (M: Mat, partial: Motion | null, k: number): Pose => {
  const base = CORNER.map((p) => apply(M, p));
  const det = M[0] * M[3] - M[1] * M[2];
  if (!partial || k <= 0) return {pts: base, z: [0, 0, 0, 0], back: det < 0};
  if (partial.kind === 'rot') return {pts: base.map((p) => apply(rot(partial.deg * k), p)), z: [0, 0, 0, 0], back: det < 0};
  if (partial.kind === 'flip') {
    const phi = Math.PI * k;
    const [ax, ay] = partial.axis;
    const pts: P2[] = [];
    const z: number[] = [];
    base.forEach(([x, y]) => {
      const d = x * ax + y * ay;
      const px = x - d * ax;
      const py = y - d * ay;
      pts.push([d * ax + Math.cos(phi) * px, d * ay + Math.cos(phi) * py]);
      // Seite der Achse bestimmt, ob die Ecke nach vorn oder hinten klappt
      const side = Math.sign(px * -ay + py * ax) || 1;
      z.push(Math.sin(phi) * Math.hypot(px, py) * side);
    });
    return {pts, z, back: Math.cos(phi) < 0 ? det > 0 : det < 0};
  }
  return {pts: base, z: [0, 0, 0, 0], back: det < 0};
};

export const poseAt = (t: number): Pose => {
  let M: Mat = rot(0);
  for (const m of MOTIONS) {
    if (m.kind === 'set') {
      if (t >= m.at) M = m.m;
      else break;
      continue;
    }
    if (t >= m.at + m.dur) {
      M = mul(fullM(m), M);
      continue;
    }
    if (t > m.at) return poseFrom(M, m, easeInOutCubic((t - m.at) / m.dur));
    break;
  }
  return poseFrom(M, null, 0);
};

// Drehwinkel seit `from` (Summe der Drehungen, für Bögen und die Skala)
const rotSince = (t: number, from: number) =>
  MOTIONS.reduce((s, m) => (m.kind === 'rot' && m.at >= from - 1e-6 && t > m.at ? s + m.deg * easeInOutCubic(clamp((t - m.at) / m.dur)) : s), 0);

/* ---------- Lage der Bühne ---------- */

type Geo = {cx: number; cy: number; hs: number};
const G_BASE: Geo = {cx: 540, cy: 850, hs: 175};
const G_A: Geo = {cx: 540, cy: 872, hs: 135};
const G_END: Geo = {cx: 540, cy: 772, hs: 125};
const mixGeo = (a: Geo, b: Geo, k: number): Geo => ({cx: lerp(a.cx, b.cx, k), cy: lerp(a.cy, b.cy, k), hs: lerp(a.hs, b.hs, k)});
export const geoAt = (t: number): Geo => {
  let g = mixGeo(G_BASE, G_A, ease(t, T.teilA - 0.2, 0.9));
  g = mixGeo(g, G_END, ease(t, T.acht - 0.1, 0.9));
  return g;
};
const scr = (g: Geo, [x, y]: P2, z = 0): P2 => {
  const f = 1 + 0.16 * z; // leichte Perspektive beim Klappen
  return [g.cx + g.hs * x * f, g.cy - g.hs * y * f];
};

// Sichtbarkeit des großen Quadrats: erscheint mit der Ecken-Nummerierung, macht Platz für das S₄-Raster
export const stageO = (t: number) => show(t, T.ecken + 0.5, 0.6) * (1 - ease(t, T.s4 - 0.1, 0.45) + ease(t, T.verkn - 0.3, 0.5)) * hide(t, T.cta - 0.25, 0.45);

/* ---------- Bausteine ---------- */

const Disc: React.FC<{x: number; y: number; r: number; i: number; o?: number; glow?: number; ghost?: boolean}> = ({x, y, r, i, o = 1, glow = 0, ghost}) => (
  <g opacity={o}>
    {glow > 0.02 ? <circle cx={x} cy={y} r={r + 10 + 14 * glow} fill="none" stroke={CORNER_COL[i]} strokeWidth={3} opacity={0.75 * glow} /> : null}
    <circle cx={x} cy={y} r={r} fill={ghost ? 'rgba(7,8,26,.6)' : CORNER_COL[i]} stroke={ghost ? CORNER_COL[i] : 'rgba(7,8,26,.55)'} strokeWidth={ghost ? 3 : 2} strokeDasharray={ghost ? '7 6' : undefined} />
    <text x={x} y={y + r * 0.36} textAnchor="middle" fontFamily={F.display} fontWeight={800} fontSize={r * 1.05} fill={ghost ? CORNER_COL[i] : C.bg}>
      {i + 1}
    </text>
  </g>
);

const SquareShape: React.FC<{g: Geo; pose: Pose; r: number; o?: number; glow?: number[]; ghost?: boolean; discO?: number[]; edgeO?: number}> = ({g, pose, r, o = 1, glow = [0, 0, 0, 0], ghost, discO = [1, 1, 1, 1], edgeO = 1}) => {
  const P = pose.pts.map((p, i) => scr(g, p, pose.z[i]));
  const order = [0, 1, 2, 3].sort((a, b) => pose.z[a] - pose.z[b]);
  return (
    <g opacity={o}>
      <polygon
        points={P.map((p) => p.join(',')).join(' ')}
        fill={ghost ? 'none' : pose.back ? FACE_BACK : FACE}
        stroke={ghost ? 'rgba(243,244,251,.55)' : 'rgba(243,244,251,.78)'}
        strokeWidth={ghost ? 2.5 : 3.5}
        strokeDasharray={ghost ? '10 8' : undefined}
        strokeLinejoin="round"
        opacity={edgeO}
      />
      {order.map((i) => (
        <Disc key={i} x={P[i][0]} y={P[i][1]} r={r * (1 + 0.12 * pose.z[i]) * (0.6 + 0.4 * discO[i])} i={i} glow={glow[i]} ghost={ghost} o={discO[i]} />
      ))}
    </g>
  );
};

// Bogen um den Mittelpunkt, Winkel in Grad (mathematisch, gegen den Uhrzeigersinn)
const arcPath = (cx: number, cy: number, r0: number, a0: number, a1: number, grow = 0) => {
  const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / 3));
  let d = '';
  for (let j = 0; j <= n; j++) {
    const a = a0 + ((a1 - a0) * j) / n;
    const r = r0 + (grow * (a - a0)) / 360;
    const rad = (a * Math.PI) / 180;
    d += `${j ? 'L' : 'M'}${cx + r * Math.cos(rad)},${cy - r * Math.sin(rad)}`;
  }
  return d;
};
const arrowHead = (cx: number, cy: number, r: number, a: number, color: string, size = 16) => {
  const rad = (a * Math.PI) / 180;
  const x = cx + r * Math.cos(rad);
  const y = cy - r * Math.sin(rad);
  // Tangente in Drehrichtung (gegen den Uhrzeigersinn)
  const tx = -Math.sin(rad);
  const ty = -Math.cos(rad);
  const nx = Math.cos(rad);
  const ny = -Math.sin(rad);
  const p = (u: number, v: number) => `${x + tx * u + nx * v},${y + ty * u + ny * v}`;
  return <polygon points={`${p(size * 0.4, 0)} ${p(-size * 0.8, size * 0.6)} ${p(-size * 0.8, -size * 0.6)}`} fill={color} />;
};

const Dashed: React.FC<{g: Geo; dir: P2; len: number; o: number; glow?: number; color?: string}> = ({g, dir, len, o, glow = 0, color = 'rgba(243,244,251,.85)'}) => {
  if (o <= 0.01) return null;
  const a = scr(g, [-dir[0] * len, -dir[1] * len]);
  const b = scr(g, [dir[0] * len, dir[1] * len]);
  return (
    <g opacity={o}>
      {glow > 0.02 ? <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={10} opacity={0.25 * glow} strokeLinecap="round" /> : null}
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={3 + 1.5 * glow} strokeDasharray="14 11" strokeLinecap="round" />
    </g>
  );
};

/* ---------- großes Quadrat mit allem Drumherum ---------- */

const PLACE_ANG = [225, 315, 45, 135];

export const BigSquare: React.FC = () => {
  const t = useSec();
  const o = stageO(t) * setDip(t);
  const oStage = stageO(t);
  if (oStage <= 0.01) return null;
  const g = geoAt(t);
  const pose = poseAt(t);
  const r = 30 * (g.hs / 190);
  const R = g.hs * DIAG;
  const items: React.ReactNode[] = [];

  // Platzmarken: feste Plätze 1–4 (grau), bleiben stehen, wenn sich das Quadrat bewegt
  const placeO = 0.85 * show(t, T.ecken + 0.8, 0.6);
  CORNER.forEach((p, i) => {
    const [x, y] = scr(g, p);
    const lab = scr(g, [p[0] * 1.42, p[1] * 1.42]);
    items.push(
      <g key={`pl${i}`} opacity={placeO}>
        <circle cx={x} cy={y} r={r + 9} fill="none" stroke="rgba(126,132,173,.55)" strokeWidth={2} strokeDasharray="5 6" />
        <text x={lab[0]} y={lab[1] + 9} textAnchor="middle" fontFamily={F.mono} fontWeight={600} fontSize={25} fill={C.txt2}>
          {i + 1}
        </text>
      </g>,
    );
  });

  // Achsen
  const axV = show(t, T.dazu + 0.6, 0.5) * hide(t, T.cta - 0.3, 0.4);
  const axH = show(t, T.dazu + 1.6, 0.5) * hide(t, T.cta - 0.3, 0.4);
  const axD13 = Math.max(show(t, T.diag + 0.2, 0.5) * hide(t, T.acht - 0.2, 0.3), show(t, T.acht + 0.4, 0.5)) * hide(t, T.cta - 0.3, 0.4);
  const axD24 = show(t, T.acht + 0.9, 0.5) * hide(t, T.cta - 0.3, 0.4);
  const gV = bump(t, T.dazu + 0.6, 1.0) + bump(t, T.bFlip, 1.2) + 0.6 * clamp((t - T.bFlip) / 0.3) * (1 - clamp((t - T.bFlip - 2.4) / 0.4));
  items.push(<Dashed key="av" g={g} dir={AX.v} len={1.35} o={axV} glow={clamp(gV)} />);
  items.push(<Dashed key="ah" g={g} dir={AX.h} len={1.35} o={axH} glow={bump(t, T.dazu + 1.6, 1.0)} />);
  items.push(<Dashed key="ad13" g={g} dir={AX.d13} len={1.75} o={axD13} glow={bump(t, T.diag + 0.2, 1.2) + bump(t, T.acht + 0.4, 1.0)} color={rgba(CORNER_COL[0], 0.95)} />);
  items.push(<Dashed key="ad24" g={g} dir={AX.d24} len={1.75} o={axD24} glow={bump(t, T.acht + 0.9, 1.0)} color={rgba(CORNER_COL[1], 0.95)} />);

  // Drehbögen
  const arcs: {from: number; to: number; label?: (a: number) => string; grow?: number}[] = [
    {from: T.dreh, to: T.e1 - 0.1},
    {from: T.erst90, to: T.allg - 0.3},
    {from: T.inv90, to: T.inv180 - 0.1},
    {from: T.inv180, to: T.invOk + 0.3},
  ];
  arcs.forEach((a, j) => {
    if (t < a.from || t > a.to + 0.4) return;
    const ang = rotSince(t, a.from);
    if (ang < 0.5) return;
    const ao = show(t, a.from, 0.3) * hide(t, a.to, 0.4);
    const rr = R + 52;
    const end = 225 + ang;
    const lab: P2 = [g.cx + (rr + 38) * Math.cos((end * Math.PI) / 180), g.cy - (rr + 38) * Math.sin((end * Math.PI) / 180)];
    items.push(
      <g key={`arc${j}`} opacity={ao}>
        <path d={arcPath(g.cx, g.cy, rr, 225, end, ang > 300 ? 18 : 0)} fill="none" stroke={C.eig} strokeWidth={5} strokeLinecap="round" />
        {arrowHead(g.cx, g.cy, rr + (ang > 300 ? (18 * ang) / 360 : 0), end, C.eig, 18)}
        <text x={lab[0]} y={lab[1] + 12} textAnchor="middle" fontFamily={F.display} fontWeight={800} fontSize={34} fill={C.eig} style={{paintOrder: 'stroke'}} stroke={C.bg} strokeWidth={8}>
          {Math.round(ang)}°
        </text>
      </g>,
    );
  });

  // Skala für „Winkel addieren sich“: Marken 0°, 90°, 180°, 270°, Zeiger = Ecke 1
  const dialO = show(t, T.allg + 0.1, 0.5) * hide(t, T.assoz - 0.2, 0.4);
  if (dialO > 0.01) {
    const rr = R + 52;
    const ang = rotSince(t, T.allg);
    const marks = [0, 90, 180, 270];
    const land = clamp((t - (T.allg + 3.4)) / 0.3);
    items.push(
      <g key="dial" opacity={dialO}>
        <circle cx={g.cx} cy={g.cy} r={rr} fill="none" stroke="rgba(126,132,173,.35)" strokeWidth={2} />
        {marks.map((m) => {
          const a = ((225 + m) * Math.PI) / 180;
          const hit = m === 90 ? bump(t, T.allg + 3.35, 1.4) + 0.7 * land * (1 - clamp((t - T.assoz + 0.6) / 0.4)) : 0;
          const lx = g.cx + (rr + 44) * Math.cos(a);
          const ly = g.cy - (rr + 44) * Math.sin(a);
          return (
            <g key={m}>
              <line x1={g.cx + (rr - 14) * Math.cos(a)} y1={g.cy - (rr - 14) * Math.sin(a)} x2={g.cx + (rr + 14) * Math.cos(a)} y2={g.cy - (rr + 14) * Math.sin(a)} stroke={hit > 0.05 ? OK : C.txt} strokeWidth={4} />
              <text x={lx} y={ly + 11} textAnchor="middle" fontFamily={F.display} fontWeight={700} fontSize={30} fill={hit > 0.05 ? OK : C.txt2} style={{paintOrder: 'stroke'}} stroke={C.bg} strokeWidth={7}>
                {m}°
              </text>
            </g>
          );
        })}
        {ang > 0.5 ? (
          <>
            <path d={arcPath(g.cx, g.cy, rr - 26, 225, 225 + ang, 22)} fill="none" stroke={C.eig} strokeWidth={5} strokeLinecap="round" />
            {arrowHead(g.cx, g.cy, rr - 26 + (22 * ang) / 360, 225 + ang, C.eig, 18)}
          </>
        ) : null}
      </g>,
    );
  }

  // Wege der Ecken bei der ersten Drehung: von Platz i zu Platz i+1
  const pathAt = [T.e1, T.e2, T.e3, T.e4];
  pathAt.forEach((at, i) => {
    const k = easeInOutCubic(clamp((t - at - 0.05) / 0.7));
    const po = hide(t, T.s4 - 0.2, 0.4);
    if (k <= 0 || po <= 0.01) return;
    const rr = R + 4;
    const a0 = PLACE_ANG[i] + 12;
    const a1 = PLACE_ANG[i] + 12 + (90 - 24) * k;
    items.push(
      <g key={`path${i}`} opacity={po}>
        <path d={arcPath(g.cx, g.cy, rr + 38, a0, a1)} fill="none" stroke={CORNER_COL[i]} strokeWidth={5} strokeLinecap="round" />
        {arrowHead(g.cx, g.cy, rr + 38, a1, CORNER_COL[i], 17)}
      </g>,
    );
  });

  // Hervorhebungen der Ecken
  const glow = [0, 1, 2, 3].map((i) => {
    let v = bump(t, [T.e1, T.e2, T.e3, T.e4][i], 1.0);
    v += bump(t, T.keine + 0.1 * i, 1.0);
    if (i === 0 || i === 2) v += bump(t, T.vergl + 0.1, 1.3) + bump(t, T.durch13, 1.0);
    if (i === 1 || i === 3) v += bump(t, T.getauscht + 0.1, 1.3);
    v += bump(t, T.ecken + 0.9 + 0.45 * i, 0.8);
    return clamp(v);
  });

  // Ecken erscheinen nacheinander gegen den Uhrzeigersinn
  const appear = [0, 1, 2, 3].map((i) => show(t, T.ecken + 0.9 + 0.45 * i, 0.4));
  const shown: Pose = pose;

  // Geisterquadrat: Ausgangslage klappt um die Diagonale durch 1 und 3
  const ghostO = show(t, T.diag + 0.4, 0.4) * hide(t, T.nicht + 0.2, 0.5);
  let ghost: React.ReactNode = null;
  if (ghostO > 0.01) {
    const k = easeInOutCubic(clamp((t - (T.diag + 0.7)) / 1.7));
    const gp = poseFrom(rot(0), {kind: 'flip', at: 0, dur: 1, axis: AX.d13}, k);
    ghost = <SquareShape g={g} pose={gp} r={r * 0.92} o={ghostO} ghost />;
  }
  const match = bump(t, T.diag + 2.45, 1.0);

  // Tauschpfeil zwischen 2 und 4 (beide liegen nach s_v ∘ d₉₀ auf der Diagonale 2–4)
  const swapO = show(t, T.getauscht + 0.15, 0.4) * hide(t, T.diag + 0.2, 0.4);
  let swap: React.ReactNode = null;
  if (swapO > 0.01) {
    const a = scr(g, [-0.62, 0.62]);
    const b = scr(g, [0.62, -0.62]);
    swap = (
      <g opacity={swapO}>
        <path d={`M${a[0]},${a[1]} Q${g.cx + 60},${g.cy - 60} ${b[0]},${b[1]}`} fill="none" stroke={C.txt} strokeWidth={4} strokeDasharray="2 9" strokeLinecap="round" />
        <circle cx={a[0]} cy={a[1]} r={6} fill={C.txt} />
        <circle cx={b[0]} cy={b[1]} r={6} fill={C.txt} />
      </g>
    );
  }

  return (
    <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: oStage}}>
      {items}
      <g opacity={o}>
        <SquareShape g={g} pose={shown} r={r} glow={glow.map((v) => clamp(v + match))} discO={appear} edgeO={show(t, T.ecken + 0.5, 0.8)} />
      </g>
      {swap}
      {ghost}
    </svg>
  );
};

/* ---------- Startquadrat (klein, links) ---------- */

export const StartSquare: React.FC = () => {
  const t = useSec();
  const o = show(t, T.vergl - 0.1, 0.5) * hide(t, T.acht - 0.3, 0.4);
  if (o <= 0.01) return null;
  const g: Geo = {cx: 172, cy: geoAt(t).cy, hs: 64};
  const glow = [0, 1, 2, 3].map((i) => (i === 0 || i === 2 ? bump(t, T.vergl + 0.1, 1.3) : bump(t, T.getauscht + 0.1, 1.3)));
  return (
    <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}}>
      <text x={g.cx} y={g.cy - 120} textAnchor="middle" fontFamily={F.mono} fontWeight={600} fontSize={24} letterSpacing=".08em" fill={C.txt2}>
        START
      </text>
      <SquareShape g={g} pose={poseFrom(rot(0), null, 0)} r={18} glow={glow} />
    </svg>
  );
};

/* ---------- Kacheln: die Mengen ---------- */

const TILE_DEG: Record<string, string> = {d0: '0°', d90: '90°', d180: '180°', d270: '270°'};

const Tile: React.FC<{cx: number; cy: number; size: number; k: string; o: number; glow?: number; tone?: 'ok' | 'bad' | 'dim' | null}> = ({cx, cy, size, k, o, glow = 0, tone = null}) => {
  if (o <= 0.01) return null;
  const el = EL[k];
  const g: Geo = {cx, cy, hs: size * 0.27};
  const pose = poseFrom(el.m, null, 0);
  const border = tone === 'ok' ? OK : tone === 'bad' ? RED : glow > 0.05 ? C.eig : 'rgba(255,255,255,.2)';
  const axis = el.axis ? AX[el.axis] : null;
  return (
    <g opacity={o * (tone === 'dim' ? 0.45 : 1)}>
      <rect x={cx - size / 2} y={cy - size / 2} width={size} height={size} rx={18} fill="rgba(10,11,32,.9)" stroke={border} strokeWidth={2.5 + 2 * glow} />
      {glow > 0.03 ? <rect x={cx - size / 2 - 6} y={cy - size / 2 - 6} width={size + 12} height={size + 12} rx={22} fill="none" stroke={tone === 'bad' ? RED : tone === 'ok' ? OK : C.eig} strokeWidth={3} opacity={0.6 * glow} /> : null}
      {axis ? (
        <line
          x1={cx - axis[0] * g.hs * 1.55}
          y1={cy + axis[1] * g.hs * 1.55}
          x2={cx + axis[0] * g.hs * 1.55}
          y2={cy - axis[1] * g.hs * 1.55}
          stroke={el.axis === 'd13' ? CORNER_COL[0] : el.axis === 'd24' ? CORNER_COL[1] : 'rgba(243,244,251,.8)'}
          strokeWidth={2}
          strokeDasharray="5 5"
        />
      ) : null}
      <SquareShape g={g} pose={pose} r={size * 0.085} />
      {TILE_DEG[k] ? (
        <text x={cx + size / 2 - 10} y={cy - size / 2 + 22} textAnchor="end" fontFamily={F.display} fontWeight={700} fontSize={17} fill={C.eig}>
          {TILE_DEG[k]}
        </text>
      ) : null}
    </g>
  );
};

type TilePos = {x: number; y: number; s: number};
const ROW4 = (i: number): TilePos => ({x: 540 + (i - 1.5) * 150, y: 1196, s: 100});
const ROW6 = (i: number): TilePos => ({x: 540 + (i - 2.5) * 140, y: 1196, s: 98});
const GRID8 = (i: number): TilePos => ({x: 540 + ((i % 4) - 1.5) * 156, y: i < 4 ? 1060 : 1214, s: 104});
const mixPos = (a: TilePos, b: TilePos, k: number): TilePos => ({x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), s: lerp(a.s, b.s, k)});

export const tilePos = (t: number, i: number): TilePos => {
  const k6 = ease(t, T.dazu + 0.2, 0.9);
  const k8 = ease(t, T.acht + 0.2, 1.0);
  let p = i < 4 ? mixPos(ROW4(i), ROW6(i), k6) : ROW6(i);
  if (i >= 6) p = GRID8(i);
  return mixPos(p, GRID8(i), k8);
};

export const Tiles: React.FC = () => {
  const t = useSec();
  const out = hide(t, T.cta - 0.25, 0.45);
  if (t < T.dlist - 0.2 || out <= 0.01) return null;
  const say = [T.w0, T.w90, T.w180, T.w270];
  const nodes: React.ReactNode[] = [];
  const labels: React.ReactNode[] = [];
  D4.forEach((k, i) => {
    const p = tilePos(t, i);
    let o = 0;
    if (i < 4) o = show(t, say[i] - 0.15, 0.4);
    else if (i < 6) o = show(t, T.dazu + 0.6 + (i - 4) * 1.0, 0.45);
    else o = show(t, T.acht + 0.4 + (i - 6) * 0.5, 0.45);
    o *= out;
    let glow = bump(t, say[i] ?? -9, 0.9);
    let tone: 'ok' | 'bad' | 'dim' | null = null;
    // 270°-Kachel beim Ergebnis der Komposition, 90°-Kachel auf der Skala
    if (k === 'd270') glow += bump(t, T.zusammen + 0.6, 1.3);
    if (k === 'd90') glow += bump(t, T.allg + 3.35, 1.4);
    if (k === 'd0') glow += bump(t, T.neutral + 0.2, 1.2) + bump(t, T.inv270 + 2.0, 1.0) + bump(t, T.inv180 + 2.3, 1.0);
    if (k === 'd90' || k === 'd270') glow += bump(t, T.inv90 + 0.1, 1.0) * (k === 'd90' ? 1 : 0) + bump(t, T.inv270, 1.0) * (k === 'd270' ? 1 : 0);
    if (k === 'd180') glow += bump(t, T.inv180, 1.0);
    // Teil b: Vergleich mit der Sechsermenge
    if (i < 6 && t > T.nicht && t < T.acht) {
      const kk = bump(t, T.nicht + 0.4 + i * 0.18, 0.5);
      if (kk > 0.02) {
        tone = 'bad';
        glow += kk;
      }
    }
    if (k === 's13') glow += bump(t, T.jetzt + 0.2, 1.4);
    if (t > T.aOk + 0.2 && t < T.teilB - 0.2 && i < 4) tone = 'ok';
    if (t > T.jetzt + 0.9) tone = 'ok';
    nodes.push(<Tile key={k} cx={p.x} cy={p.y} size={p.s} k={k} o={o} glow={clamp(glow)} tone={tone} />);
    labels.push(
      <div key={k} style={{position: 'absolute', left: p.x, top: p.y + p.s / 2 + 22, transform: 'translate(-50%, -50%)', opacity: o, whiteSpace: 'nowrap'}}>
        <Tex tex={EL[k].tex} size={30} style={{color: C.txt}} />
      </div>,
    );
  });
  // Rahmen um die acht Symmetrien
  const fo = show(t, T.jetzt + 0.9, 0.5) * out;
  const fg = bump(t, T.jetzt + 1.0, 1.2) + bump(t, T.d4 + 0.1, 1.2);
  return (
    <>
      <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {fo > 0.01 ? (
          <rect x={540 - 330} y={1060 - 76} width={660} height={1214 - 1060 + 152 + 34} rx={26} fill="rgba(12,30,30,.35)" stroke={rgba(OK, 0.55 + 0.4 * fg)} strokeWidth={2.5} opacity={fo} style={{filter: `drop-shadow(0 0 ${14 + 30 * fg}px rgba(123,234,156,.35))`}} />
        ) : null}
        {nodes}
      </svg>
      {labels}
    </>
  );
};

/* ---------- Raster aller 24 Permutationen ---------- */

const pm = (top: number[], bot: number[], col?: boolean) =>
  `\\begin{pmatrix} ${top.map((v, i) => (col ? `\\textcolor{${CORNER_COL[i]}}{${v}}` : v)).join(' & ')} \\\\ ${bot.map((v, i) => (col ? `\\textcolor{${CORNER_COL[i]}}{${v}}` : v)).join(' & ')} \\end{pmatrix}`;
export const twoRow = pm;

const ROT_KEYS = ['1234', '2341', '3412', '4123'];

export const S4Grid: React.FC = () => {
  const t = useSec();
  const o = show(t, T.s4 + 0.1, 0.5) * hide(t, T.verkn - 0.35, 0.4);
  if (o <= 0.01) return null;
  const head = show(t, T.s24 - 0.1, 0.4);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 540, top: 668, transform: 'translate(-50%, -50%)', opacity: head, whiteSpace: 'nowrap', textShadow: shadow}}>
        <Tex tex={'|S_4| = 4 \\cdot 3 \\cdot 2 \\cdot 1 = 24'} size={50} style={{color: C.txt}} />
      </div>
      {S4.map((p, j) => {
        const c = j % 4;
        const rI = Math.floor(j / 4);
        const x = 540 + (c - 1.5) * 222;
        const y = 790 + rI * 106;
        const at = T.s4 + 0.15 + j * 0.045;
        const so = show(t, at, 0.35);
        const isRot = ROT_KEYS.includes(p.join(''));
        const isD90 = p.join('') === '2341';
        const hi = isD90 ? show(t, T.s4 + 1.3, 0.4) : isRot ? show(t, T.auch, 0.4) : 0;
        const g = isD90 ? bump(t, T.s4 + 1.3, 1.0) : 0;
        return (
          <div
            key={j}
            style={{
              position: 'absolute',
              left: x - 98,
              top: y - 46,
              width: 196,
              height: 92,
              boxSizing: 'border-box',
              borderRadius: 14,
              border: `2px solid ${hi > 0.02 ? rgba(C.eig, 0.4 + 0.6 * hi) : 'rgba(255,255,255,.1)'}`,
              background: hi > 0.02 ? 'rgba(255,194,71,.08)' : 'rgba(10,11,32,.6)',
              boxShadow: g > 0.02 ? `0 0 ${30 * g}px rgba(255,194,71,.6)` : undefined,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: so * (hi > 0.02 ? 1 : lerp(1, 0.55, show(t, T.auch, 0.4))),
              transform: `scale(${0.9 + 0.1 * so})`,
            }}
          >
            <Tex tex={pm([1, 2, 3, 4], p)} size={25} style={{color: C.txt}} />
          </div>
        );
      })}
    </div>
  );
};
