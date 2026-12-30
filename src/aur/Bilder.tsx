// Rechte Seite: Prüfliste, Nullpolynom, Folgen als Balken.
import React from 'react';
import {FONT} from '../ds/fonts';
import {lerp, life, prog, spring, clamp} from '../ds/motion';
import {Tex} from '../ds/tex';
import {MATH, TEXT} from '../ds/tokens';
import {F, G, LAM, SUM} from './math';
import {T} from './timeline';

export type Haken = [number, boolean] | null; // Zeitpunkt, bestanden?
export const Liste: React.FC<{t: number; o: number; h: Haken[]}> = ({t, o, h}) => (
  <div style={{position: 'absolute', left: 1040, top: 190, width: 784, display: 'flex', justifyContent: 'space-between', opacity: o}}>
    {['Nullvektor', 'Summe', 'Vielfaches'].map((s, i) => {
      const x = h[i];
      const p = x ? spring(clamp((t - x[0]) / 0.7)) : 0;
      const c = x && x[1] ? MATH.mint.base : MATH.coral.base;
      return (
        <div key={s} style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: FONT.body, fontWeight: 600, fontSize: 36, color: p > 0.5 ? TEXT.primary : TEXT.secondary}}>
          <svg width={48} height={48}>
            <circle cx={24} cy={24} r={20} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth={4} />
            <g transform={`translate(24 24) scale(${p})`}>
              <circle r={22} fill={c} />
              {x && x[1] ? <path d="M-9 1 L-3 8 L10 -7" fill="none" stroke="#0A1430" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /> : <path d="M-8 -8 L8 8 M8 -8 L-8 8" stroke="#0A1430" strokeWidth={5} strokeLinecap="round" />}
            </g>
          </svg>
          {s}
        </div>
      );
    })}
  </div>
);

// b) Das Nullpolynom liegt auf der x-Achse
export const Null: React.FC<{t: number; o: number}> = ({t, o}) => {
  const x = (v: number) => 1240 + 250 * v;
  const y = (v: number) => 680 - 210 * v;
  const l = prog(t, T.bNull, 1);
  const up = prog(t, T.bR, 0.9);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o * prog(t, T.bNull - 0.3, 0.5)}}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <g stroke={MATH.mist.base} strokeWidth={2.4} opacity={0.75}>
          <line x1={x(-0.7)} x2={x(2.2)} y1={y(0)} y2={y(0)} />
          <line x1={x(0)} x2={x(0)} y1={y(-0.6)} y2={y(1.5)} />
          <line x1={x(0) - 8} x2={x(0) + 8} y1={y(1)} y2={y(1)} />
          <line x1={x(1)} x2={x(1)} y1={y(0) - 10} y2={y(0) + 10} />
        </g>
        <line x1={x(-0.7)} x2={x(-0.7 + 2.9 * l)} y1={y(0)} y2={y(0)} stroke={MATH.sky.base} strokeWidth={7} strokeLinecap="round" />
        <circle cx={x(1)} cy={y(0)} r={13 * prog(t, T.bLE, 0.5)} fill={MATH.sky.base} />
        {up > 0 && <line x1={x(0)} x2={x(0)} y1={y(0)} y2={y(up)} stroke={MATH.coral.base} strokeWidth={7} strokeLinecap="round" />}
        <circle cx={x(0)} cy={y(up)} r={13 * prog(t, T.bR, 0.4)} fill={MATH.coral.base} />
      </svg>
      <Tex tex={String.raw`\cS{p(x) = 0}`} x={x(1.85)} y={y(0) - 46} align={0.5} size={46} opacity={l} />
      <Tex tex="1" x={x(1)} y={y(0) + 46} align={0.5} size={42} />
      <Tex tex={String.raw`\cS{\text{Steigung } 0}`} x={x(1)} y={y(0) + 110} align={0.5} size={46} opacity={prog(t, T.bLE, 0.5)} />
      <Tex tex={String.raw`\cK{p(0) + 1 = 1}`} x={x(0) + 34} y={y(1)} size={46} opacity={prog(t, T.bRE, 0.5)} />
    </div>
  );
};

// c) Zwei Folgen mit derselben Regel, Glied für Glied gestapelt
export const Balken: React.FC<{t: number; o: number}> = ({t, o}) => {
  const x = (i: number) => 1090 + 152 * i;
  const base = 785;
  const add = prog(t, T.cAdd, 1.2);
  const lam = lerp(1, LAM, prog(t, T.cLam + 0.5, 1.2));
  const u = 38 * lam;
  const de = (v: number) => String(v).replace('.', '{,}');
  const cap = life(t, T.cAlso, T.cLam, 0.5, 0.3);
  const cap2 = prog(t, T.cLam + 1.5, 0.5);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <line x1={1060} x2={1824} y1={base + 2} y2={base + 2} stroke={MATH.mist.base} strokeWidth={2.4} opacity={0.75} />
        {F.map((f, i) => {
          const g = prog(t, T.cBsp + 0.55 + 0.42 * i, 0.5);
          return (
            <g key={i}>
              <rect x={x(i)} y={base - u * f * g} width={104} height={u * f * g} rx={6} fill={MATH.sky.base} />
              <rect x={x(i)} y={base - u * (f + G[i] * add)} width={104} height={Math.max(0, u * G[i] * add - 3)} rx={6} fill={MATH.lavender.base} />
            </g>
          );
        })}
      </svg>
      {F.map((f, i) => {
        const g = prog(t, T.cBsp + 0.7 + 0.42 * i, 0.4);
        const top = base - u * (f + G[i] * add) - 34;
        return (
          <React.Fragment key={i}>
            <Tex tex={String(f)} x={x(i) + 52} y={top} align={0.5} size={46} opacity={g * (1 - prog(t, T.cAdd, 0.4))} />
            <Tex tex={String(SUM[i])} x={x(i) + 52} y={top} align={0.5} size={46} opacity={life(t, T.cAdd + 0.9, T.cLam + 0.4, 0.4, 0.3)} />
            <Tex tex={de(LAM * SUM[i])} x={x(i) + 52} y={top} align={0.5} size={46} opacity={prog(t, T.cLam + 1.4, 0.4)} />
          </React.Fragment>
        );
      })}
      <Tex tex={`${SUM[2]} + ${SUM[3]} = ${SUM[4]}`} x={1442} y={842} align={0.5} size={48} opacity={cap} />
      <Tex tex={String.raw`\cY{\lambda = \tfrac12}: \;\; ${de(LAM * SUM[2])} + ${de(LAM * SUM[3])} = ${de(LAM * SUM[4])}`} x={1442} y={842} align={0.5} size={48} opacity={cap2} />
    </div>
  );
};
