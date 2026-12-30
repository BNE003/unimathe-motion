// Spinnweb-Diagramm: Kurve y = 5 − 6/x, Winkelhalbierende und die Treppe der Folge.
import React from 'react';
import {bump, clamp, lerp, life, prog} from '../ds/motion';
import {Tex} from '../ds/tex';
import {MATH} from '../ds/tokens';
import {f, SEQ} from './math';
import {OUTRO, T} from './timeline';

const LO = 1.5;
const HI = 4.35;
const BX = 1215;
const BY = 860;
const U = 208;
const px = (x: number) => BX + (x - LO) * U;
const py = (y: number) => BY - (y - LO) * U;
export const ORIGIN: [number, number] = [px(3), py(3)];
const SKY = MATH.sky.base;
const MINT = MATH.mint.base;
const YEL = MATH.yellow.base;
const COR = MATH.coral.base;
const MIST = MATH.mist.base;

// Treppe: (a1,a1) → (a1,a2) → (a2,a2) → … mit Zeit je Stufe
const STEPS = SEQ.slice(0, -1).map((a, i) => ({a, b: SEQ[i + 1], at: i === 0 ? T.a2 + 0.2 : i === 1 ? T.a3 + 0.2 : T.treppe + (i - 2) * 0.5, dur: i < 2 ? 1.2 : 0.5}));

export const Plot: React.FC<{t: number}> = ({t}) => {
  const o = life(t, T.schm + 0.4, OUTRO, 0.8, 0.4);
  if (o <= 0) return null;
  const curve: string[] = [];
  const kc = prog(t, T.regel, 1.8);
  const x0 = 6 / (5 - LO);
  for (let i = 0; i <= 120; i++) {
    const x = lerp(x0, HI, (i / 120) * kc);
    curve.push(`${px(x)},${py(f(x))}`);
  }
  const dimStair = 1 - 0.75 * life(t, T.a, T.c, 0.6, 0.6) - 0.75 * life(t, T.d, T.regel2, 0.6, 0.6);
  const lab = (tex: string, x: number, y: number, op: number, size = 38) => op > 0.005 && <Tex key={tex + x} tex={tex} x={x} y={y} align={0.5} size={size} opacity={op * o} />;
  // Teil a: Eingang [3, 4] und Ausgang [3; 3,5]
  const inA = life(t, T.ann, T.b - 0.1, 0.8, 0.5);
  const outA = life(t, T.erg, T.b - 0.1, 0.8, 0.5);
  // Teil b: Abstand der Kurve unter der Winkelhalbierenden
  const gapO = life(t, T.diff, T.c, 0.6, 0.5);
  const xg = lerp(3.9, 3.05, 0.5 - 0.5 * Math.cos((Math.PI * clamp((t - T.weil) / (T.mono - T.weil)))));
  const bar = life(t, T.fu + 1.4, T.d, 0.8, 0.5);
  const two = prog(t, T.loes, 0.5);
  const out2 = life(t, T.aus, T.d, 0.5, 0.5);
  const nameO = dimStair * (1 - prog(t, T.d, 0.5)); // in d) heißen andere Glieder a1, a2, a3
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: o}}>
        <rect x={px(3)} y={py(HI)} width={U} height={(HI - LO) * U} fill={MINT} opacity={0.14 * inA} />
        <rect x={px(LO)} y={py(3.5)} width={(HI - LO) * U} height={0.5 * U * outA} fill={YEL} opacity={0.2 * outA} />
        <rect x={px(LO)} y={py(HI)} width={(3 - LO) * U} height={(HI - LO) * U} fill={COR} opacity={0.12 * bar} />
        <line x1={px(3)} x2={px(3)} y1={py(LO)} y2={py(HI)} stroke={MINT} strokeWidth={3} strokeDasharray="10 9" opacity={0.8 * bar} />
        <line x1={px(LO)} x2={px(HI)} y1={py(LO)} y2={py(LO)} stroke={MIST} strokeWidth={3} />
        <line x1={px(LO)} x2={px(LO)} y1={py(LO)} y2={py(HI)} stroke={MIST} strokeWidth={3} />
        {[2, 3, 4].map((v) => (
          <g key={v} stroke={MIST} strokeWidth={3}>
            <line x1={px(v)} x2={px(v)} y1={py(LO) - 7} y2={py(LO) + 7} />
            <line x1={px(LO) - 7} x2={px(LO) + 7} y1={py(v)} y2={py(v)} />
          </g>
        ))}
        <line x1={px(LO)} y1={py(LO)} x2={px(lerp(LO, HI, prog(t, T.schm + 0.6, 1.4)))} y2={py(lerp(LO, HI, prog(t, T.schm + 0.6, 1.4)))} stroke={MATH.chalk.base} strokeWidth={3.5} opacity={0.6} />
        {kc > 0 && <polyline points={curve.join(' ')} fill="none" stroke={SKY} strokeWidth={6} strokeLinecap="round" />}
        {/* Treppe */}
        <g opacity={dimStair}>
          {STEPS.map(({a, b, at, dur}, i) => {
            const p = clamp((t - at) / dur);
            const v = prog(p, 0, 0.5);
            const h = prog(p, 0.5, 0.5);
            return p > 0 && (
              <g key={i} stroke={MINT} strokeWidth={5} strokeLinecap="round">
                <line x1={px(a)} x2={px(a)} y1={py(a)} y2={py(lerp(a, b, v))} />
                {h > 0 && <line x1={px(a)} x2={px(lerp(a, b, h))} y1={py(b)} y2={py(b)} />}
              </g>
            );
          })}
          {SEQ.slice(0, 3).map((a, i) => {
            const q = prog(t, i === 0 ? T.start : STEPS[i - 1].at + 1, 0.5);
            return (
              <g key={i} opacity={q}>
                <line x1={px(a)} x2={px(a)} y1={py(a)} y2={py(LO)} stroke={MINT} strokeWidth={2.5} strokeDasharray="4 9" opacity={0.7} />
                <circle cx={px(a)} cy={py(LO)} r={9} fill={MINT} />
              </g>
            );
          })}
        </g>
        {/* Differenz */}
        <g opacity={gapO} stroke={COR} strokeWidth={8} strokeLinecap="round">
          <line x1={px(xg)} x2={px(xg)} y1={py(xg)} y2={py(f(xg))} />
          <circle cx={px(xg)} cy={py(xg)} r={7} fill={COR} />
          <circle cx={px(xg)} cy={py(f(xg))} r={7} fill={COR} />
        </g>
        {/* Fixpunkte */}
        {[2, 3].map((v) => {
          const c = v === 3 ? YEL : COR;
          const hit = v === 3 ? bump(t, T.drei, 1.4) : bump(t, T.d2e, 1.2) + bump(t, T.konst, 1.4);
          return <circle key={v} cx={px(v)} cy={py(v)} r={14 + 12 * hit} fill={c} opacity={two} stroke="#0A1430" strokeWidth={4} />;
        })}
        <g opacity={out2} stroke={COR} strokeWidth={8} strokeLinecap="round">
          <line x1={px(2) - 34} x2={px(2) + 34} y1={py(2) - 34} y2={py(2) + 34} />
          <line x1={px(2) - 34} x2={px(2) + 34} y1={py(2) + 34} y2={py(2) - 34} />
        </g>
      </svg>
      {[2, 3, 4].map((v) => lab(String(v), px(v), py(LO) + 38, 1))}
      {[2, 3, 4].map((v) => lab(String(v), px(LO) - 34, py(v) + 0.001, 1))}
      {lab(R`\cM{a_1}`, px(4) + 34, py(LO) - 34, prog(t, T.start, 0.5) * nameO)}
      {lab(R`\cM{a_2}`, px(SEQ[1]) + 34, py(LO) - 34, prog(t, STEPS[0].at + 1, 0.5) * nameO)}
      {lab(R`\cM{a_3}`, px(SEQ[2]) - 34, py(LO) - 34, prog(t, STEPS[1].at + 1, 0.5) * nameO)}
      {lab(R`\cS{y = 5 - \frac6x}`, px(2.2), py(3.84), prog(t, T.regel + 0.8, 0.5), 44)}
      {lab(R`y = x`, px(HI) - 130, py(HI) + 20, prog(t, T.schm + 1.4, 0.5) * 0.75, 40)}
    </>
  );
};
const R = String.raw;
