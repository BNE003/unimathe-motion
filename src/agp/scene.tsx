// Rechts: beide Seiten der letzten Zeile als Geraden über z, danach die Karte aller Paare (a, b).
import React from 'react';
import {bump, easeOut, lerp, life, prog} from '../ds/motion';
import {Tex} from '../ds/tex';
import {MATH, TEXT} from '../ds/tokens';
import {FONT} from '../ds/fonts';
import {zOf} from './math';
import {T} from './timeline';

export const ORIGIN: [number, number] = [1420, 610];
const [OX, OY] = ORIGIN;
const UZ = 80;
const UH = 74;
const ZM = 4.2;
const HM = 4.2;
const R = String.raw;

// a und b im Bild: erst steiler und zurück, dann b wandern lassen, dann a auf 4, dann b auf 3
export const aAt = (t: number) => {
  let a = 5;
  a = lerp(a, 7, prog(t, T.steil + 0.2, 1.6));
  a = lerp(a, 5, prog(t, T.steil + 2.1, 1.5));
  return lerp(a, 4, prog(t, T.f2 + 0.2, 1.7));
};
export const bAt = (t: number) => {
  let b = 5;
  b = lerp(b, 1, prog(t, T.egal - 0.3, 1.5));
  b = lerp(b, 5, prog(t, T.egal + 1.3, 1.5));
  return lerp(b, 3, prog(t, T.f3 + 0.1, 1.5));
};
const de = (v: number) => (Math.abs(v - Math.round(v)) < 0.04 ? String(Math.round(v)) : v.toFixed(1).replace('.', '{,}'));

const Axis: React.FC<{x1: number; y1: number; x2: number; y2: number}> = (p) => <line {...p} stroke={MATH.mist.base} strokeWidth={3} markerEnd="url(#agpTip)" />;

export const Lines: React.FC<{t: number}> = ({t}) => {
  const o = life(t, T.bild, T.karte - 0.1, 0.6, 0.4);
  if (o <= 0) return null;
  const a = aAt(t);
  const b = bAt(t);
  const m = a - 4;
  const h = b - 3;
  const zm = Math.min(ZM, HM / Math.max(Math.abs(m), 1e-6));
  const pb = prog(t, T.blau, 0.9);
  const po = prog(t, T.orange, 0.9);
  const hit = prog(t, T.treffen + 0.2, 0.5) * (1 - prog(t, T.f2 + 0.1, 0.4));
  const same = prog(t, T.f3 + 1.5, 0.5);
  const z = m > 0.05 ? zOf(a, b) : 0;
  const yo = OY - h * UH;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <defs>
          <marker id="agpTip" viewBox="0 0 10 10" refX={6} refY={5} markerWidth={6} markerHeight={6} orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill={MATH.mist.base} /></marker>
        </defs>
        {[-4, -3, -2, -1, 1, 2, 3, 4].map((k) => (
          <g key={k} stroke="rgba(108,150,255,0.14)" strokeWidth={1.5}>
            <line x1={OX + k * UZ} x2={OX + k * UZ} y1={OY - HM * UH} y2={OY + HM * UH} />
            <line x1={OX - ZM * UZ} x2={OX + ZM * UZ} y1={OY - k * UH} y2={OY - k * UH} />
          </g>
        ))}
        <Axis x1={OX - ZM * UZ} y1={OY} x2={OX + ZM * UZ} y2={OY} />
        <Axis x1={OX} y1={OY + HM * UH} x2={OX} y2={OY - HM * UH} />
        {same > 0 && <line x1={OX - ZM * UZ} x2={OX + ZM * UZ} y1={OY} y2={OY} stroke={MATH.yellow.base} strokeWidth={26} strokeLinecap="round" opacity={0.35 * same} />}
        {pb > 0 && <line x1={OX - zm * UZ * pb} y1={OY + m * zm * UH * pb} x2={OX + zm * UZ * pb} y2={OY - m * zm * UH * pb} stroke={MATH.sky.base} strokeWidth={8} strokeLinecap="round" />}
        {po > 0 && <line x1={OX - ZM * UZ * po} x2={OX + ZM * UZ * po} y1={yo} y2={yo} stroke={MATH.coral.base} strokeWidth={8} strokeLinecap="round" strokeDasharray={same > 0 ? `${40 - 16 * same} ${32 * same}` : undefined} />}
        {hit > 0 && (
          <g opacity={hit}>
            <line x1={OX + z * UZ} x2={OX + z * UZ} y1={yo} y2={OY} stroke={MATH.mint.base} strokeWidth={4} strokeDasharray="10 9" />
            <circle cx={OX + z * UZ} cy={yo} r={15 + 6 * bump(t, T.f1e, 1)} fill={MATH.mint.base} />
            <circle cx={OX + z * UZ} cy={OY} r={8} fill={MATH.mint.base} />
          </g>
        )}
      </svg>
      <Tex tex="z" x={OX + ZM * UZ + 22} y={OY + 4} size={42} color={MATH.mint.base} />
      <Tex tex={`\\cS{a = ${de(a)}}`} x={OX - 180} y={250} size={50} opacity={prog(t, T.steil - 0.2, 0.5)} />
      <Tex tex={`\\cK{b = ${de(b)}}`} x={OX + 40} y={250} size={50} opacity={prog(t, T.orange + 0.4, 0.5)} />
      <Tex tex={R`\cS{(a-4)\,z}`} x={OX - 330} y={OY + 372} size={44} opacity={pb} />
      <Tex tex={R`\cK{b-3}`} x={OX + 330} y={OY + 372} align={1} size={44} opacity={po} />
    </div>
  );
};

const UA = 76;
const mx = (a: number) => OX + (a - 4) * UA;
const my = (b: number) => OY - (b - 3) * UA;
export const ParamMap: React.FC<{t: number; o: number}> = ({t, o}) => {
  if (o <= 0) return null;
  const fill = prog(t, T.neben, 0.9);
  const l3 = prog(t, T.viele + 0.6, 0.9);
  const x0 = mx(-0.6);
  const x1 = mx(8.4);
  const y0 = my(-0.9);
  const y1 = my(6.9);
  const lab = (x: number, y: number, s: string, c: string, p: number, align: 'left' | 'right' = 'left') => (
    <div style={{position: 'absolute', left: align === 'left' ? x : x - 400, width: 400, textAlign: align, top: y, fontFamily: FONT.body, fontWeight: 600, fontSize: 32, color: c, opacity: p}}>{s}</div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <defs>
          <marker id="agpTip2" viewBox="0 0 10 10" refX={6} refY={5} markerWidth={6} markerHeight={6} orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill={MATH.mist.base} /></marker>
        </defs>
        <rect x={x0} y={y1} width={x1 - x0} height={y0 - y1} fill={MATH.mint.base} opacity={0.08 + 0.16 * fill} rx={8} />
        <line x1={x0} x2={x1} y1={my(0)} y2={my(0)} stroke={MATH.mist.base} strokeWidth={3} markerEnd="url(#agpTip2)" />
        <line x1={mx(0)} x2={mx(0)} y1={y0} y2={y1} stroke={MATH.mist.base} strokeWidth={3} markerEnd="url(#agpTip2)" />
        {l3 > 0 && <line x1={x0} x2={lerp(x0, x1, l3)} y1={my(3)} y2={my(3)} stroke={MATH.coral.base} strokeWidth={5} strokeDasharray="16 12" />}
        <line x1={mx(4)} x2={mx(4)} y1={y0} y2={lerp(y0, y1, prog(t, T.karte + 0.3, 1, easeOut))} stroke={MATH.lavender.base} strokeWidth={8} />
        <circle cx={mx(4)} cy={my(3)} r={34} fill={MATH.yellow.base} opacity={0.3 * prog(t, T.karte + 1.1, 0.5)} />
        <circle cx={mx(4)} cy={my(3)} r={17} fill={MATH.yellow.base} opacity={prog(t, T.karte + 1.1, 0.5)} />
      </svg>
      <Tex tex="a" x={x1 + 20} y={my(0)} size={42} color={MATH.sky.base} />
      <Tex tex="b" x={mx(0) - 34} y={y1 + 10} align={1} size={42} color={MATH.coral.base} />
      <Tex tex="4" x={mx(4) + 16} y={my(0) + 32} size={38} color={TEXT.secondary} />
      <Tex tex="3" x={mx(0) - 16} y={my(3) - 30} align={1} size={38} color={TEXT.secondary} />
      {lab(mx(4) + 22, my(6.5), 'keine', MATH.lavender.base, prog(t, T.karte + 0.9, 0.5))}
      {lab(mx(4) + 42, my(3) - 68, 'unendlich viele', MATH.yellow.base, prog(t, T.karte + 1.4, 0.5))}
      {lab(mx(4) + 60, my(1.9), 'genau eine', MATH.mint.base, fill)}
      {lab(mx(4) - 60, my(1.9), 'genau eine', MATH.mint.base, fill, 'right')}
    </div>
  );
};
