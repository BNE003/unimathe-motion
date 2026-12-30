// Rechts: der Graph von f, der mit jedem Ergebnis wächst.
import React from 'react';
import {bump, clamp, lerp, life, prog} from '../ds/motion';
import {Tex} from '../ds/tex';
import {MATH, TEXT} from '../ds/tokens';
import {f, f1, XM, XW} from './math';
import {OUTRO, T} from './timeline';

export const X0 = 1165;
export const Y0 = 620;
const UX = 470;
const UY = 830;
export const ORIGIN: [number, number] = [1450, 620];
const R = String.raw;
export const px = (x: number) => X0 + x * UX;
export const py = (y: number) => Y0 - y * UY;
const XE = 1.3;
const XR = 1.13; // ab hier erscheint der rechte Ast schon in Teil a
const F = (x: number) => (x <= 0 ? 0 : f(x));
const path = (a: number, b: number) => {
  const n = 90;
  return Array.from({length: n + 1}, (_, i) => {
    const x = lerp(a, b, i / n);
    return `${i ? 'L' : 'M'}${px(x).toFixed(2)} ${py(F(x)).toFixed(2)}`;
  }).join(' ');
};

export const Graph: React.FC<{t: number}> = ({t}) => {
  const o = life(t, T.graph, OUTRO + 0.3, 0.7, 0.4);
  if (o <= 0) return null;
  const C = MATH.sky.base;
  const right = prog(t, T.infE - 0.6, 1);
  const fall = prog(t, T.faellt - 0.2, 1.4);
  const rise = prog(t, T.waechst - 0.2, 1.2);
  const zero = prog(t, T.eins + 0.3, 0.5);
  const start = prog(t, T.start + 0.2, 0.5);
  const min = prog(t, T.tief, 0.5);
  const minH = prog(t, T.hoeheE, 0.6);
  const wp = prog(t, T.wirklich, 0.5);
  const wpH = prog(t, T.hwE, 0.6);
  const tan = life(t, T.steil + 0.2, T.d - 0.2, 0.6, 0.4);
  const xt = lerp(0.06, XW, prog(t, T.steil + 0.2, 1.6)) + (0.44 - XW) * prog(t, T.flach - 0.2, 1.6);
  const wm = prog(t, T.klein + 0.4, 0.8);
  const wo = prog(t, T.oben, 1.4);
  const dash = {stroke: MATH.mist.base, strokeWidth: 3, strokeDasharray: '9 9'};
  const tLen = 0.17;
  const m = f1(xt);
  const k = tLen / Math.hypot(1, (m * UY) / UX);
  const dot = (x: number, y: number, c: string, p: number, at: number) => p > 0 && <circle cx={px(x)} cy={py(y)} r={(13 + 7 * bump(t, at, 0.9)) * clamp(p * 1.4)} fill={c} />;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <defs>
          <marker id="akdTip" viewBox="0 0 10 10" refX={6} refY={5} markerWidth={6} markerHeight={6} orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill={MATH.mist.base} /></marker>
          <marker id="akdTipF" viewBox="0 0 10 10" refX={4} refY={5} markerWidth={3.6} markerHeight={3.6} orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill={C} /></marker>
          <marker id="akdTipY" viewBox="0 0 10 10" refX={4} refY={5} markerWidth={3} markerHeight={3} orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill={MATH.yellow.base} /></marker>
        </defs>
        {[0.25, 0.5, 0.75, 1, 1.25].map((v) => <line key={v} x1={px(v)} x2={px(v)} y1={py(0.44)} y2={py(-0.27)} stroke="rgba(108,150,255,0.13)" strokeWidth={1.5} />)}
        {[-0.2, -0.1, 0.1, 0.2, 0.3, 0.4].map((v) => <line key={v} x1={px(0)} x2={px(1.36)} y1={py(v)} y2={py(v)} stroke="rgba(108,150,255,0.13)" strokeWidth={1.5} />)}
        <line x1={px(-0.04)} x2={px(1.38)} y1={Y0} y2={Y0} stroke={MATH.mist.base} strokeWidth={3} markerEnd="url(#akdTip)" />
        <line x1={X0} x2={X0} y1={py(-0.28)} y2={py(0.46)} stroke={MATH.mist.base} strokeWidth={3} markerEnd="url(#akdTip)" />
        {wm > 0 && (
          <>
            <line x1={X0} x2={px(XM)} y1={py(f(XM))} y2={py(f(XM))} {...dash} stroke={MATH.yellow.base} opacity={wm} />
            <circle cx={X0} cy={py(f(XM))} r={12} fill={MATH.yellow.base} opacity={wm} />
            {wo > 0 && <line x1={X0} x2={X0} y1={py(f(XM))} y2={py(lerp(f(XM), 0.44, wo))} stroke={MATH.yellow.base} strokeWidth={11} opacity={0.85} markerEnd={wo > 0.98 ? 'url(#akdTipY)' : undefined} />}
          </>
        )}
        {minH > 0 && wm < 1 && <line x1={X0} x2={lerp(X0, px(XM), minH)} y1={py(f(XM))} y2={py(f(XM))} {...dash} opacity={1 - wm} />}
        {min > 0 && <line x1={px(XM)} x2={px(XM)} y1={Y0} y2={lerp(Y0, py(f(XM)), min)} {...dash} />}
        {wp > 0 && <line x1={px(XW)} x2={px(XW)} y1={Y0} y2={lerp(Y0, py(f(XW)), wp)} {...dash} />}
        <g fill="none" stroke={C} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round">
          {right > 0 && <path d={path(XR, lerp(XR, XE, right))} markerEnd={right > 0.98 ? 'url(#akdTipF)' : undefined} />}
          {fall > 0 && <path d={path(0.012, lerp(0.012, XM, fall))} />}
          {rise > 0 && <path d={path(XM, lerp(XM, XR, rise))} />}
        </g>
        {tan > 0 && <line x1={px(xt - k)} y1={py(f(xt) - m * k)} x2={px(xt + k)} y2={py(f(xt) + m * k)} stroke={MATH.lavender.base} strokeWidth={6} strokeLinecap="round" opacity={tan} />}
        {start > 0 && <circle cx={X0} cy={Y0} r={13} fill="#0A1430" stroke={C} strokeWidth={5} opacity={start} />}
        {dot(1, 0, MATH.mint.base, zero, T.eins + 0.3)}
        {dot(XM, f(XM), MATH.yellow.base, min, T.tief)}
        {dot(XW, f(XW), MATH.lavender.base, wp, T.wirklich)}
      </svg>
      <Tex tex="x" x={px(1.38)} y={Y0 + 42} align={0.5} size={42} color={TEXT.secondary} />
      <Tex tex="1" x={px(1) + 20} y={Y0 + 38} align={0.5} size={42} color={MATH.mint.base} opacity={zero} />
      <Tex tex="f" x={px(1.2) - 34} y={py(f(1.2)) - 14} align={1} size={50} color={C} opacity={right} />
      <Tex tex={R`e^{-1/2}`} x={px(XM)} y={Y0 - 40} align={0.5} size={42} color={MATH.yellow.base} opacity={min} />
      <Tex tex={R`\text{Tiefpunkt}`} x={px(XM) + 6} y={py(f(XM)) + 46} align={0.5} size={42} color={MATH.yellow.base} opacity={min} />
      <Tex tex={R`-\tfrac{1}{2e}`} x={X0 - 22} y={py(f(XM))} align={1} size={44} color={MATH.yellow.base} opacity={minH} />
      <Tex tex={R`e^{-3/2}`} x={px(XW)} y={Y0 - 40} align={0.5} size={42} color={MATH.lavender.base} opacity={wp} />
      <Tex tex={R`\text{W}`} x={px(XW) - 24} y={py(f(XW)) + 34} align={0.5} size={42} color={MATH.lavender.base} opacity={wpH} />
    </div>
  );
};
