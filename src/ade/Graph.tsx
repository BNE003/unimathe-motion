// Die Determinante als Kurve über a: drei Nullstellen, jede in der Farbe ihres Faktors.
import React from 'react';
import {bump, life, prog} from '../ds/motion';
import {Tex} from '../ds/tex';
import {MATH} from '../ds/tokens';
import {d} from './math';
import {OUTRO, T} from './timeline';

export const ORIGIN: [number, number] = [1412, 600];
const UX = 145;
const UY = 42;
const AM = 2.38;
const px = (a: number) => ORIGIN[0] + UX * a;
const py = (y: number) => ORIGIN[1] - UY * y;

export const Graph: React.FC<{t: number}> = ({t}) => {
  const o = life(t, T.kurve - 0.3, OUTRO + 0.3, 0.7, 0.4);
  if (o <= 0) return null;
  const e = -AM + 2 * AM * prog(t, T.kurve + 0.4, 2.4);
  const pts: string[] = [];
  for (let i = 0; i <= 240; i++) {
    const a = -AM + (2 * AM * i) / 240;
    if (a > e) break;
    pts.push(`${px(a).toFixed(1)},${py(d(a)).toFixed(1)}`);
  }
  const zeros: [number, string, number, string][] = [
    [-2, MATH.coral.base, T.n1 + 0.3, '-2'],
    [0, MATH.mint.base, T.n2, '0'],
    [2, MATH.sky.base, T.n3 + 0.2, '2'],
  ];
  const c0 = life(t, T.c, T.merk, 0.5, 0.4);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <g stroke={MATH.mist.base} strokeWidth={2.4} opacity={0.75}>
          <line x1={px(-2.65)} x2={px(2.65)} y1={py(0)} y2={py(0)} />
          <line x1={px(0)} x2={px(0)} y1={py(-5)} y2={py(8.4)} />
          {[-2, -1, 1, 2].map((a) => <line key={a} x1={px(a)} x2={px(a)} y1={py(0) - 8} y2={py(0) + 8} />)}
        </g>
        {[[14, 0.14], [8, 0.25], [4.5, 1]].map(([w, al]) => <polyline key={w} points={pts.join(' ')} fill="none" stroke={MATH.chalk.base} strokeWidth={w} strokeOpacity={al} strokeLinecap="round" strokeLinejoin="round" />)}
        {zeros.map(([a, c, at]) => {
          const p = prog(t, at, 0.5);
          const b = bump(t, at, 1) + (a === 0 ? bump(t, T.verg, 1.4) + 0.6 * c0 : 0);
          return p > 0 && (
            <g key={a}>
              <circle cx={px(a)} cy={py(0)} r={13 * p + 22 * b} fill={c} opacity={0.25} />
              <circle cx={px(a)} cy={py(0)} r={13 * p} fill={c} />
            </g>
          );
        })}
      </svg>
      <Tex tex="a" x={px(2.65) + 22} y={py(0)} align={0.5} size={44} />
      <Tex tex="\det A_a" x={px(0) + 20} y={py(8.1)} size={44} />
      {zeros.map(([a, c, at, l]) => <Tex key={a} tex={l} x={px(a) + (a < 0 ? -42 : 32)} y={py(0) + 42} align={0.5} size={44} color={c} opacity={prog(t, at, 0.5)} />)}
    </div>
  );
};
