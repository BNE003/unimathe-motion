// Mitfahrende Zahlengerade: Die Kamera folgt n, der amber Punkt liegt bei √(n² + 6n), die Klammer zeigt den Abstand.
// Alle Werte aus limit.ts; bei Halt sind n ganzzahlig und die Rundungen dieselben wie im Sprechtext.
import React from 'react';
import {C} from '../theme';
import {F} from '../fonts';
import {bump, clamp, easeInOutCubic, lerp} from '../math';
import {Tex, useSec} from '../ui';
import {T} from './timeline';
import {gap, root} from './limit';
import {AM, CY, OK, shadow, show, hide} from './common';

const Y = 1110; // Gerade
const X0 = 200; // hier liegt immer n
const U = 112; // Pixel pro Einheit

// Halte der Kamera: [Start, Dauer, Ziel-n]
const MOVES: [number, number, number][] = [
  [T.n10 - 0.15, 1.1, 10],
  [T.n100 - 0.1, 1.0, 100],
  [T.n1000 - 0.1, 1.0, 1000],
  [T.schleicht + 0.1, 2.4, 100000],
];
const camN = (t: number) => {
  let v = 1;
  for (const [at, d, to] of MOVES) {
    if (t <= at) break;
    const e = easeInOutCubic(clamp((t - at) / d));
    v = Math.exp(lerp(Math.log(v), Math.log(to), e));
  }
  return v;
};
const moving = (t: number) => MOVES.some(([at, d]) => t > at && t < at + d);

// Nachkommastellen wie im Sprechtext
const digits = (n: number) => (n >= 50000 ? 5 : n >= 500 ? 3 : 2);
const de = (x: number, d: number) => x.toFixed(d).replace('.', '{,}');

export const NumberLine: React.FC = () => {
  const t = useSec();
  const o = show(t, T.unsere + 0.1, 0.5) * hide(t, T.erw + 0.1, 0.45);
  if (o <= 0.01) return null;
  const p = camN(t);
  const g = gap(p);
  const xA = X0 + g * U;
  const x3 = X0 + 3 * U;
  const run = moving(t);
  const nInt = Math.round(p);
  const d = digits(nInt);
  const rootTxt = de(root(nInt), d);
  const gapTxt = de(root(nInt) - nInt, d); // n ganzzahlig: Rundung von Wurzel und Abstand passen zusammen
  const near = show(t, T.schleicht + 0.3, 0.6);
  const glow3 = Math.max(bump(t, T.an3 - 0.2, 1.4), 0.35 * near);
  // Ticks bei ganzen Zahlen im Fenster
  const ticks: React.ReactNode[] = [];
  for (let k = Math.floor(p - 1.6); k <= p + 6.4; k++) {
    const x = X0 + (k - p) * U;
    if (x < 40 || x > 1040) continue;
    const lo = clamp(Math.min(x - 40, 1040 - x) / 50);
    ticks.push(
      <g key={k} opacity={lo}>
        <line x1={x} y1={Y - 14} x2={x} y2={Y + 14} stroke="rgba(243,244,251,.55)" strokeWidth={3} />
        {x < 920 && !(Math.abs(x - x3) < 56 && near > 0.05) ? (
          <text x={x} y={Y + 58} textAnchor="middle" fontFamily={F.mono} fontWeight={600} fontSize={k >= 10000 ? 22 : 26} fill={C.txt2} opacity={run ? 0.75 : 1}>
            {k}
          </text>
        ) : null}
      </g>,
    );
  }
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <defs>
          <linearGradient id="nlfade" x1="0" x2="1">
            <stop offset="0" stopColor={C.txt} stopOpacity={0} />
            <stop offset="0.08" stopColor={C.txt} stopOpacity={0.7} />
            <stop offset="0.92" stopColor={C.txt} stopOpacity={0.7} />
            <stop offset="1" stopColor={C.txt} stopOpacity={0} />
          </linearGradient>
        </defs>
        <line x1={20} y1={Y} x2={1060} y2={Y} stroke="url(#nlfade)" strokeWidth={4} />
        {ticks}
        {/* Marke n + 3 */}
        <line x1={x3} y1={Y - 70} x2={x3} y2={Y + 30} stroke={OK} strokeWidth={4} strokeDasharray="10 9" opacity={0.5 + 0.5 * glow3} style={{filter: glow3 > 0.05 ? `drop-shadow(0 0 ${10 * glow3}px ${OK})` : undefined}} />
        {/* Abstand */}
        <rect x={X0} y={Y - 7} width={Math.max(0, xA - X0)} height={14} rx={7} fill={C.lam} opacity={0.55} />
        <path d={`M${X0},${Y + 86} v16 H${xA} v-16`} fill="none" stroke={C.lam} strokeWidth={3} opacity={0.9} />
        <circle cx={X0} cy={Y} r={15} fill={CY} style={{filter: `drop-shadow(0 0 10px ${CY})`}} />
        <circle cx={xA} cy={Y} r={15} fill={AM} style={{filter: `drop-shadow(0 0 10px ${AM})`}} />
        <line x1={X0} y1={Y - 18} x2={X0} y2={Y - 52} stroke={CY} strokeWidth={2.5} opacity={0.8} />
        <line x1={xA} y1={Y - 18} x2={xA} y2={Y - 104} stroke={AM} strokeWidth={2.5} opacity={0.8} />
      </svg>
      {/* Beschriftungen */}
      <Label x={X0} y={Y - 78} color={CY} tex={`n = ${nInt}`} size={36} />
      <Label x={Math.max(xA, 330)} y={Y - 132} color={AM} tex={`\\sqrt{n^2+6n} \\approx ${rootTxt}`} size={36} />
      {near > 0.01 ? (
        <div style={{position: 'absolute', left: x3, top: Y + 58, transform: 'translate(-50%, -50%)', opacity: near, whiteSpace: 'nowrap', textShadow: glow3 > 0.1 ? `0 0 ${12 * glow3}px ${OK}, ${shadow}` : shadow}}>
          <Tex tex={'n+3'} size={32} style={{color: OK}} />
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 520, top: Y + 150, transform: 'translate(-50%, -50%)', whiteSpace: 'nowrap', textShadow: shadow, opacity: run ? 0.6 : 1}}>
        <Tex tex={`${rootTxt} - ${nInt} = \\textcolor{${C.lam}}{${gapTxt}}`} size={40} style={{color: C.txt}} />
      </div>
      <div style={{position: 'absolute', left: 540, top: Y + 222, transform: 'translate(-50%, -50%)', fontFamily: F.display, fontWeight: 700, fontSize: 30, color: C.txt2, opacity: show(t, T.davon, 0.5), whiteSpace: 'nowrap', textShadow: shadow}}>
        beide → ∞, Abstand → <span style={{color: OK}}>3</span>
      </div>
    </div>
  );
};

const Label: React.FC<{x: number; y: number; color: string; tex: string; size: number}> = ({x, y, color, tex, size}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%, -50%)', whiteSpace: 'nowrap', textShadow: shadow}}>
    <Tex tex={tex} size={size} style={{color}} />
  </div>
);
