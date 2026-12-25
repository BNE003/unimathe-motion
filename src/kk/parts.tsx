// Bausteine dieses Videos: Merkmal → Kriterium, Ergebnisfeld, Balken und der Lernzettel, der sich nach jeder Szene erweitert.
import React from 'react';
import {F} from '../fonts';
import {C} from '../theme';
import {bump, clamp, easeInOutCubic, easeOutExpo, lerp} from '../math';
import {useSec} from '../ui';
import {ease} from './common';
import {BL, CX, GN, Num, RD, Svg, WH, YE} from './fx';
import {fontsReady, mix, rgba, shadow, show, hide} from './kit';
import {withSup} from './shell';
import {TX} from './text';
import {A, T} from './timeline';

export const OR = '#FF9226';

/* ---------- Textbreite, im Browser gemessen ---------- */

const cache = new Map<string, number>();
export const txtW = (s: string, size: number, weight = 800, track = 0) => {
  const key = `${size}|${weight}|${track}|${s}`;
  const hit = cache.get(key);
  if (hit !== undefined) return hit;
  if (typeof document === 'undefined') return size * 0.6 * s.length;
  const e = document.createElement('span');
  e.style.cssText = `position:absolute;visibility:hidden;white-space:nowrap;left:-9999px;top:0;font-family:${F.display};font-weight:${weight};font-size:${size}px;letter-spacing:${track}em`;
  e.textContent = s;
  document.body.appendChild(e);
  const w = e.getBoundingClientRect().width;
  document.body.removeChild(e);
  if (fontsReady()) cache.set(key, w); // erst merken, wenn die echte Schrift gemessen wird
  return w;
};
export const fit = (s: string, size: number, max: number, weight = 800, track = 0) => Math.min(size, (size * max) / txtW(s, size, weight, track));

export const Txt: React.FC<{x?: number; y: number; size: number; color?: string; o?: number; weight?: number; track?: number; glow?: number; anchor?: 'm' | 'l' | 'r'; k?: number; children: React.ReactNode}> = ({x = CX, y, size, color = WH, o = 1, weight = 700, track = -0.01, glow = 0, anchor = 'm', k = 1, children}) =>
  o <= 0.01 ? null : (
    <div data-b="1" style={{position: 'absolute', left: x, top: y, transform: `translate(${anchor === 'm' ? '-50%' : anchor === 'l' ? '0' : '-100%'}, -50%) scale(${k})`, opacity: o, whiteSpace: 'nowrap', fontFamily: F.display, fontWeight: weight, fontSize: size, lineHeight: 1.1, letterSpacing: `${track}em`, color, textShadow: glow > 0.02 ? `0 0 ${12 + 26 * glow}px ${rgba(color, clamp(glow / 0.3))}, ${shadow}` : shadow}}>
      {children}
    </div>
  );

/* ---------- Merkmal → Kriterium: groß in der Mitte, danach als Kopfzeile ---------- */

const HEAD_Y = 416;
export const Merk: React.FC<{k: number; at1: number; at2: number; dock: number; out: number; y: number}> = ({k, at1, at2, dock, out, y}) => {
  const t = useSec();
  const o = hide(t, out, 0.35);
  if (t < at1 || o <= 0.01) return null;
  const f = TX.feat[k];
  const c = TX.crit[k];
  const s1 = fit(f, 58, 800);
  const s2 = fit(c, 66, 800);
  const e = ease(t, dock, 0.7);
  const base = 34;
  const gap = 96;
  const all = txtW(f, base, 800, -0.01) + txtW(c, base, 800, -0.01) + gap;
  const s = Math.min(base, (base * 830) / all);
  const r = s / base;
  const w1 = txtW(f, base, 800, -0.01) * r;
  const w2 = txtW(c, base, 800, -0.01) * r;
  const x0 = CX - (w1 + w2 + gap * r) / 2;
  const a1 = show(t, at1, 0.45);
  const a2 = show(t, at2, 0.45);
  const ax = lerp(CX, x0 + w1 + (gap * r) / 2, e);
  const ay = lerp(y + 92, HEAD_Y, e);
  return (
    <div style={{opacity: o}}>
      <Txt x={lerp(CX, x0 + w1 / 2, e)} y={lerp(y, HEAD_Y, e) + (1 - a1) * 16} size={s1} k={lerp(1, s / s1, e)} color={YE} weight={800} o={a1} glow={bump(t, at1, 1.1)}>
        {f}
      </Txt>
      <div style={{position: 'absolute', left: ax - 40, top: ay - 40, width: 80, height: 80, opacity: a2, transform: `rotate(${lerp(90, 0, e)}deg) scale(${lerp(1, 0.6, e) * (0.7 + 0.3 * a2)})`}}>
        <svg width={80} height={80}>
          <path d="M8 40 H66 M46 20 L68 40 L46 60" fill="none" stroke={mix(YE, BL, 0.5)} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <Txt x={lerp(CX, x0 + w1 + gap * r + w2 / 2, e)} y={lerp(y + 190, HEAD_Y, e) + (1 - a2) * 16} size={s2} k={lerp(1, s / s2, e)} color={BL} weight={800} o={a2} glow={bump(t, at2, 1.2)}>
        {c}
      </Txt>
    </div>
  );
};

/* ---------- Ergebnisfeld ---------- */

export const Stamp: React.FC<{x?: number; y: number; at: number; out: number; color: string; text: string; mark?: string; size?: number}> = ({x = CX, y, at, out, color, text, mark, size = 52}) => {
  const t = useSec();
  const a = show(t, at, 0.4);
  const o = a * hide(t, out, 0.35);
  if (t < at || o <= 0.01) return null;
  const g = bump(t, at, 1.2);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${1.18 - 0.18 * a})`, opacity: o}}>
      <div data-b="1" style={{padding: `${size * 0.24}px ${size * 0.6}px`, borderRadius: 24, border: `3px solid ${rgba(color, 0.9)}`, background: rgba(mix(color, C.bg, 0.8), 0.9), boxShadow: `0 0 ${24 + 56 * g}px ${rgba(color, 0.25 + 0.35 * g)}`, fontFamily: F.display, fontWeight: 800, fontSize: size, lineHeight: 1.08, letterSpacing: '.02em', color, whiteSpace: 'nowrap'}}>
        {text}
        {mark ? <span style={{marginLeft: size * 0.32}}>{mark}</span> : null}
      </div>
    </div>
  );
};

/* ---------- Lernzettel ---------- */

const SYM = ['a_n \\not\\to 0', 'n!', '(\\cdots)^{n}', '{+}{-}{+}', '\\tfrac{P(n)}{Q(n)}', 'c\\cdot q^{\\,n}'];
const SYM_S = [32, 40, 36, 38, 40, 34];
const N = 6;
const GY = 446;
const RH = 104;
const RG = 9;
const SW = 129;
const SG = (840 - N * SW) / (N - 1);
const EVENTS: [number, number, number][] = [
  // Aufklappen, Zuklappen, neue Karte
  [T.g1, T.s3 - 0.2, 0],
  [T.g2, T.s4 - 0.2, 1],
  [T.g3, T.s5 - 0.2, 2],
  [T.g4, T.s7 - 0.2, 3],
  [T.g5, 1e9, 4],
];
export const LEARN = [...EVENTS.map(([a]) => a + 0.4), T.g5 + 1.0];
export const expandAt = (t: number, lag = 0) => EVENTS.reduce((m, [a, b]) => Math.max(m, ease(t, a + lag, 0.5) * (1 - ease(t, b - lag, 0.45))), 0);

export const Guide: React.FC = () => {
  const t = useSec();
  const on = show(t, T.s2 + 0.15, 0.6) * hide(t, T.cta - 0.45, 0.35);
  if (on <= 0.01) return null;
  const E0 = expandAt(t);
  const final = t > T.g5 - 0.1;
  const hs = fit(TX.gHead[0], 62, 830, 800, 0.01);
  return (
    <div style={{opacity: on}}>
      <Txt y={320} size={hs} weight={800} track={0.01} o={clamp(E0 * 2 - 1)}>
        {TX.gHead[0]}
      </Txt>
      <Txt y={386} size={42} weight={600} color={C.vec} o={clamp(E0 * 2 - 1)}>
        {TX.gHead[1]}
      </Txt>
      {Array.from({length: N}, (_, k) => {
        const e = expandAt(t, k * 0.025);
        const x = lerp(100 + k * (SW + SG), 100, e);
        const w = lerp(SW, 840, e);
        const y = lerp(300, GY + k * (RH + RG), e);
        const h = lerp(62, RH, e);
        const l = show(t, LEARN[k], 0.45);
        const l2 = show(t, LEARN[k] + 0.22, 0.45);
        const fresh = Math.max(bump(t, LEARN[k], 1.3), 0.7 * bump(t, A('save') + 0.2 + k * 0.42, 0.9));
        const wide = clamp(e * 2.4 - 1.4);
        const main = k === 0 ? RD : BL;
        const [feat, crit, tag, tag2] = TX.rows[k];
        const pulse = final ? 0 : 0.08 * bump(t, LEARN[k] + 0.2, 1);
        return (
          <div key={k} style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: lerp(16, 22, e), border: `2px solid ${l > 0.01 ? mix('#3a3f6b', mix(YE, main, 0.35), 0.35 + 0.45 * l) : '#343a63'}`, borderStyle: l > 0.01 ? 'solid' : 'dashed', background: `linear-gradient(90deg, rgba(26,28,62,.94), rgba(13,14,38,.94))`, boxShadow: `0 0 ${12 + 40 * fresh}px ${rgba(main, 0.1 + 0.4 * fresh)}`, overflow: 'hidden', transform: `scale(${1 + pulse * 0.25})`}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: lerp(SW, 172, e), height: '100%', background: rgba(YE, 0.07 * l * e)}} />
            <Num x={lerp(SW / 2 - 2, 84, e)} y={h / 2 - 1} tex={SYM[k]} size={SYM_S[k] * 1.22} k={lerp(0.74, 1, e)} color={YE} o={l} />
            <Num x={lerp(SW / 2 - 2, 84, e)} y={h / 2 - 1} tex="?" size={40} color={C.vec} o={(1 - clamp(l * 2)) * 0.45} />
            {wide > 0.01 && l > 0.01 ? (
              <div style={{opacity: wide}}>
                <div style={{position: 'absolute', left: 196, top: 14, fontFamily: F.display, fontWeight: 700, fontSize: 32, lineHeight: 1.1, letterSpacing: '-.01em', color: WH, opacity: l, whiteSpace: 'nowrap'}}>{withSup(feat)}</div>
                <div style={{position: 'absolute', left: 196, top: 50, fontFamily: F.display, fontWeight: 800, fontSize: 39, lineHeight: 1.1, letterSpacing: '-.015em', color: main, opacity: l2, transform: `translateX(${(1 - l2) * -18}px)`, whiteSpace: 'nowrap'}}>
                  <span style={{marginRight: 12, color: mix(YE, main, 0.4)}}>→</span>
                  {crit}
                </div>
                {tag ? (
                  <div style={{position: 'absolute', right: 20, top: 22, textAlign: 'right', fontFamily: F.display, fontWeight: 700, fontSize: 26, lineHeight: 1.16, color: k === 0 ? C.vec : GN, opacity: l2, whiteSpace: 'nowrap'}}>
                    {tag}
                    <br />
                    {tag2}
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        );
      })}
      {final ? <Cells /> : null}
    </div>
  );
};
export const CELLS_AT = T.g5 + 1.9;
const Cells: React.FC = () => {
  const t = useSec();
  const o = show(t, CELLS_AT, 0.5);
  const Y = GY + 6 * RH + 5 * RG + 14;
  const c: [string, string][] = [['L < 1', GN], ['L = 1', OR], ['L > 1', RD]];
  return (
    <div style={{opacity: o}}>
      <Txt y={Y + 15} size={27} weight={600} color={C.vec}>
        {TX.help}
      </Txt>
      {c.map(([tex, color], k) => {
        const s = show(t, CELLS_AT + 0.12 + k * 0.14, 0.4);
        return (
          <div key={k} style={{position: 'absolute', left: 100 + k * 284, top: Y + 38, width: 272, height: 94, boxSizing: 'border-box', borderRadius: 18, border: `2px solid ${rgba(color, 0.7)}`, background: rgba(color, 0.1), opacity: s, transform: `translateY(${(1 - s) * 12}px)`}}>
            <Num x={134} y={30} tex={tex} size={39} color={color} />
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 10, textAlign: 'center', fontFamily: F.display, fontWeight: 700, fontSize: fit(TX.cells[k], 28, 250, 700), color, whiteSpace: 'nowrap'}}>{TX.cells[k]}</div>
          </div>
        );
      })}
    </div>
  );
};

/* ---------- Balken ---------- */

export type BarQ = {v: number; c: string; o?: number};
// Balken auf der Grundlinie y0 (Werte dürfen negativ sein), x von x0 bis x1
export const Bars: React.FC<{v: BarQ[]; x0?: number; x1?: number; y0: number; k: number; at: number; step?: number; o: number; fill?: number}> = ({v, x0 = 130, x1 = 850, y0, k, at, step = 0.05, o, fill = 0.62}) => {
  const t = useSec();
  if (o <= 0.01) return null;
  const d = (x1 - x0) / v.length;
  return (
    <Svg o={o}>
      <line x1={x0 - 16} x2={x1 + 16} y1={y0} y2={y0} stroke="#fff" strokeOpacity={0.45} strokeWidth={2.5} />
      {v.map((q, i) => {
        const e = easeOutExpo(clamp((t - at - i * step) / 0.6));
        const h = Math.abs(q.v) * k * e;
        return <rect key={i} x={x0 + d * (i + 0.5) - (d * fill) / 2} y={q.v >= 0 ? y0 - h : y0} width={d * fill} height={h} rx={Math.min(6, h / 2)} fill={q.c} fillOpacity={(q.o ?? 1) * 0.88} />;
      })}
    </Svg>
  );
};
export const inOut = (t: number, a: number, b: number, d0 = 0.45, d1 = 0.35) => show(t, a, d0) * hide(t, b, d1);
export const eio = (t: number, a: number, d: number) => easeInOutCubic(clamp((t - a) / d));
