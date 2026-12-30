// Fläche unter dem Graphen mit wandernder Grenze; Zahlen kommen aus math.ts.
import React from 'react';
import {clamp, lerp, life, prog} from '../ds/motion';
import {Tex, TexInline} from '../ds/tex';
import {MATH, TEXT} from '../ds/tokens';
import {fa, Fa, fb, Fb, fc, gc, Gc} from './math';
import {OUTRO, T} from './timeline';

export const ORIGIN: [number, number] = [1440, 560];
const R = String.raw;
const de = (v: number, n: number) => v.toFixed(n).replace('.', '{,}').replace('-', '-');
type Box = {x0: number; ux: number; y0: number; uy: number; top: number; bot: number};
const sx = (b: Box, x: number) => b.x0 + b.ux * x;
const sy = (b: Box, y: number) => clamp(b.y0 - b.uy * y, b.top, b.bot);
const pts = (b: Box, f: (x: number) => number, from: number, to: number, n = 400) =>
  Array.from({length: n + 1}, (_, i) => {
    const x = from + (to - from) * (i / n) ** 2; // dichter an der Problemstelle
    return [sx(b, x), b.y0 - b.uy * f(x)] as [number, number];
  }).filter(([, y]) => y >= b.top - 0.5 && y <= b.bot + 0.5);
const str = (p: [number, number][]) => p.map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ');
const area = (b: Box, f: (x: number) => number, from: number, to: number) => {
  const p = Array.from({length: 401}, (_, i) => {
    const x = from + (to - from) * (i / 400) ** 2;
    return `${sx(b, x).toFixed(1)},${sy(b, f(x)).toFixed(1)}`;
  });
  return [`${sx(b, from)},${b.y0}`, ...p, `${sx(b, to)},${b.y0}`].join(' ');
};
const Curve: React.FC<{p: [number, number][]; c: string; o?: number}> = ({p, c, o = 1}) => (
  <g opacity={o}>{[[14, 0.14], [8, 0.25], [4.5, 1]].map(([w, al]) => <polyline key={w} points={str(p)} fill="none" stroke={c} strokeWidth={w} strokeOpacity={al} strokeLinecap="round" strokeLinejoin="round" />)}</g>
);
const Axes: React.FC<{b: Box; x1: number; ticks: number[]}> = ({b, x1, ticks}) => (
  <g stroke={MATH.mist.base} strokeWidth={2.4} opacity={0.75}>
    <line x1={b.x0 - 40} x2={sx(b, x1)} y1={b.y0} y2={b.y0} />
    <line x1={b.x0} x2={b.x0} y1={b.top} y2={b.bot} />
    {ticks.map((x) => <line key={x} x1={sx(b, x)} x2={sx(b, x)} y1={b.y0 - 9} y2={b.y0 + 9} />)}
  </g>
);
const Grenze: React.FC<{b: Box; x: number; f: (x: number) => number; o: number}> = ({b, x, f, o}) => (
  <line x1={sx(b, x)} x2={sx(b, x)} y1={b.y0} y2={sy(b, f(x))} stroke={MATH.yellow.base} strokeWidth={5} strokeLinecap="round" opacity={o} />
);
const svg: React.CSSProperties = {position: 'absolute', inset: 0};
const Wert: React.FC<{tex: string; o: number; y: number}> = ({tex, o, y}) => (
  <div style={{position: 'absolute', left: 1090, top: y, opacity: o}}><TexInline tex={tex} size={46} color={TEXT.primary} /></div>
);

export const GraphA: React.FC<{t: number}> = ({t}) => {
  const o = life(t, T.aGr - 0.5, T.b - 0.1, 0.7, 0.35);
  if (o <= 0) return null;
  const b: Box = {x0: 1130, ux: 620, y0: 290, uy: 62, top: 215, bot: 790};
  const w = prog(t, T.a2 + 0.6, 7, (x) => x);
  const a = 10 ** lerp(Math.log10(0.3), -6, w);
  const g = prog(t, T.aGr, 0.7);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <svg width={1920} height={1080} style={svg}>
        <Axes b={b} x1={1.09} ticks={[1]} />
        <polygon points={area(b, fa, a, 1)} fill={MATH.coral.base} opacity={0.38 * g} />
        <Curve p={pts(b, fa, 0.02, 1.08)} c={MATH.sky.base} />
        <Grenze b={b} x={a} f={fa} o={g} />
      </svg>
      <Tex tex="1" x={sx(b, 1)} y={b.y0 - 40} align={0.5} size={42} />
      <Tex tex={R`\cY{a}`} x={sx(b, a)} y={b.y0 - 40} align={0.5} size={48} opacity={g} />
      <Tex tex={R`\cS{\dfrac{\ln x}{\sqrt{x}}}`} x={1400} y={620} size={48} />
      <Wert y={850} o={prog(t, T.a2 + 0.4, 0.5)} tex={R`\cY{a} = ${de(a, a > 0.01 ? 2 : a > 1e-4 ? 4 : 6)}`} />
      <div style={{position: 'absolute', left: 1462, top: 850, opacity: prog(t, T.a2 + 0.4, 0.5)}}><TexInline tex={R`\cK{\text{Integral: }{${de(Fa(a), 2)}}}`} size={46} /></div>
    </div>
  );
};

export const GraphB: React.FC<{t: number}> = ({t}) => {
  const o = life(t, T.b, T.c - 0.1, 0.7, 0.35);
  if (o <= 0) return null;
  const b: Box = {x0: 1100, ux: 98, y0: 720, uy: 400, top: 240, bot: 770};
  const w = prog(t, T.b2 + 0.5, 7, (x) => x);
  const g = 10 ** lerp(Math.log10(2.6), 3, w);
  const on = prog(t, T.bEins, 0.7);
  const xs = Math.min(g, 7.3);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <svg width={1920} height={1080} style={svg}>
        <Axes b={b} x1={7.4} ticks={[1]} />
        <polygon points={area(b, fb, 1, xs)} fill={MATH.mint.base} opacity={0.38 * on} />
        <Curve p={pts(b, fb, 0.4, 7.3)} c={MATH.sky.base} />
        {g < 7.3 && <Grenze b={b} x={g} f={fb} o={on} />}
      </svg>
      <Tex tex="1" x={sx(b, 1)} y={b.y0 + 42} align={0.5} size={42} />
      <Tex tex={g < 7.3 ? R`\cY{b}` : R`\cY{b \to}`} x={g < 7.3 ? sx(b, g) : 1770} y={b.y0 + 42} align={0.5} size={48} opacity={on} />
      <Tex tex={R`\cS{\ln\Bigl(1 + \dfrac{1}{x^2}\Bigr)}`} x={1290} y={420} size={48} />
      <Wert y={850} o={prog(t, T.b2 + 0.4, 0.5)} tex={R`\cY{b} = ${g < 10 ? de(g, 1) : g.toFixed(0)}`} />
      <div style={{position: 'absolute', left: 1462, top: 850, opacity: prog(t, T.b2 + 0.4, 0.5)}}><TexInline tex={R`\cM{\text{Integral: }${de(Fb(g), 2)}}`} size={46} /></div>
    </div>
  );
};

export const GraphC: React.FC<{t: number}> = ({t}) => {
  const o = life(t, T.c + 0.3, OUTRO + 0.3, 0.7, 0.4);
  if (o <= 0) return null;
  const b: Box = {x0: 1130, ux: 620, y0: 770, uy: 62, top: 215, bot: 790};
  const m = prog(t, T.cUnt, 0.9);
  const k = lerp(0.6, 30, prog(t, T.cFl, 5, (x) => x * x));
  const a = 10 ** -k;
  const fl = prog(t, T.cFl - 0.4, 0.6);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <svg width={1920} height={1080} style={svg}>
        <Axes b={b} x1={1.09} ticks={[1]} />
        <polygon points={area(b, gc, a, 1)} fill={MATH.mint.base} opacity={0.38 * fl} />
        <Curve p={pts(b, fc, 0.05, 1.08)} c={MATH.sky.base} />
        <Curve p={pts(b, gc, 0.02, 0.02 + 1.06 * m)} c={MATH.mint.base} o={m > 0 ? 1 : 0} />
        <Grenze b={b} x={a} f={gc} o={fl} />
      </svg>
      <Tex tex="1" x={sx(b, 1)} y={b.y0 + 42} align={0.5} size={42} />
      <Tex tex={R`\cS{\dfrac{1}{e^x - 1}}`} x={1310} y={400} size={48} />
      <Tex tex={R`\cM{\dfrac{1}{e\,x}}`} x={1560} y={620} size={48} opacity={m} />
      <Wert y={850} o={fl * (1 - prog(t, T.merk - 0.2, 0.4))} tex={R`\cY{a} = 10^{-${k.toFixed(0)}}`} />
      <div style={{position: 'absolute', left: 1462, top: 850, opacity: fl * (1 - prog(t, T.merk - 0.2, 0.4))}}><TexInline tex={R`\cM{\text{Integral: }${de(Gc(Math.round(k)), 1)}}`} size={46} /></div>
    </div>
  );
};
