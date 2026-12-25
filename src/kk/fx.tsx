// Kleine Bausteine für alle Szenen (aus src/ew/Video.tsx, Branch video/eigenwerte-ohne-polynom): Zahl, Flug, zentrierter Text, Rahmen, Ton.
import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {C, H, W} from '../theme';
import {F} from '../fonts';
import {bump, clamp, easeInOutCubic, lerp, sec} from '../math';
import {Tex, useSec} from '../ui';
import {Atom, Bar, Layout, layoutState, mix, MState, Node, rgba, Row, shadow, show, hide, stateIndex} from './kit';
import {ease} from './common';
import {TX} from './text';

export const BL = '#55ADFF';
export const YE = C.eig;
export const TQ = '#2FF3EE';
export const GN = '#7BEA9C';
export const RD = '#FF7373';
export const WH = C.txt;
export const CX = 520;
export const col = (c: string, s: string) => `\\textcolor{${c}}{${s}}`;
export const a = (id: string, tex: string, color: string = WH, extra: Partial<Atom> = {}): Atom => ({id, tex, color, ...extra});
// Zeile an fester Bildschirmhöhe y mit fester Schriftgröße s innerhalb eines Morphs (cy0, size0)
export const abs = (nodes: Node[], y: number, s: number, cy0: number, size0: number, cx = CX, align?: [string, number]): Row => ({nodes, dy: y - cy0, scale: s / size0, cx, align});

export const Centered: React.FC<{y: number; o: number; children: React.ReactNode; x?: number; style?: React.CSSProperties}> = ({y, o, children, x = CX, style}) =>
  o <= 0.01 ? null : <div style={{position: 'absolute', left: x - 460, width: 920, top: y, transform: `translateY(-50%) translateY(${(1 - o) * 12}px)`, opacity: o, textAlign: 'center', whiteSpace: 'nowrap', textShadow: shadow, ...style}}>{children}</div>;
export const Svg: React.FC<{children: React.ReactNode; o?: number}> = ({children, o = 1}) =>
  o <= 0.01 ? null : (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: o, overflow: 'visible'}}>
      {children}
    </svg>
  );
export const Num: React.FC<{x: number; y: number; tex: string; size: number; color?: string; o?: number; glow?: number; k?: number}> = ({x, y, tex, size, color = WH, o = 1, glow = 0, k = 1}) =>
  o <= 0.01 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${k * (1 + 0.08 * glow)})`, opacity: o, whiteSpace: 'nowrap', textShadow: glow > 0.02 ? `0 0 ${12 + 26 * glow}px ${rgba(color, clamp(glow / 0.3))}, ${shadow}` : shadow}}>
      <Tex tex={tex} size={size} style={{color}} />
    </div>
  );

export type Src = {x: number; y: number; s: number};
export const Fly: React.FC<{tex: string; color: string; from: Src; to: Src; at: number; dur?: number; arc?: number; arcX?: number; color0?: string; fade?: boolean}> = ({tex, color, color0, from, to, at, dur = 0.7, arc = 0, arcX = 0, fade = true}) => {
  const t = useSec();
  const q = (t - at) / dur;
  if (q <= 0 || q >= (fade ? 1.15 : 1)) return null;
  const e = easeInOutCubic(clamp(q));
  const s = Math.sin(Math.PI * e);
  const size = Math.max(from.s, to.s);
  return <Num x={lerp(from.x, to.x, e) + s * arcX} y={lerp(from.y, to.y, e) - s * arc} tex={tex} size={size} color={color0 ? mix(color0, color, e) : color} k={lerp(from.s, to.s, e) / size} o={q > 1 ? clamp((1.15 - q) / 0.15) : 1} glow={s * 0.8} />;
};

// Rahmen, der eine Formel begleitet: Lage aus zwei Morph-Zuständen gemischt. `ids` begrenzt ihn auf einen Teil.
export const boxOf = (st: MState, cy: number, size: number, ids?: string[]) => {
  const L = layoutState(st, CX, cy, size);
  const v = Object.entries(L.atoms).filter(([id, q]) => (q.a.o ?? 1) > 0.01 && (!ids || ids.includes(id))).map(([, q]) => q);
  const x0 = Math.min(...v.map((q) => q.x - q.w / 2));
  const x1 = Math.max(...v.map((q) => q.x + q.w / 2));
  const y0 = Math.min(...v.map((q) => q.y));
  const y1 = Math.max(...v.map((q) => q.y));
  const f = (v[0]?.k ?? 1) * size;
  return {x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: x1 - x0 + f * 0.8, h: y1 - y0 + f * 1.6};
};
export const Frame: React.FC<{states: MState[]; cy: number; size: number; at: number; out: number; color: string; memo?: number}> = ({states, cy, size, at, out, color, memo}) => {
  const t = useSec();
  const o = show(t, at, 0.45) * hide(t, out, 0.4);
  if (o <= 0.01) return null;
  const k = stateIndex(states, t);
  if (k < 0) return null;
  const q = boxOf(states[k], cy, size);
  const p = k > 0 ? boxOf(states[k - 1], cy, size) : q;
  const e = easeInOutCubic(clamp((t - states[k].at) / (states[k].dur ?? 0.6)));
  const b = {x: lerp(p.x, q.x, e), y: lerp(p.y, q.y, e), w: lerp(p.w, q.w, e), h: lerp(p.h, q.h, e)};
  const calm = memo ? ease(t, memo, 0.7) : 0;
  const g = bump(t, at, 1.1);
  return <div style={{position: 'absolute', left: b.x - b.w / 2, top: b.y - b.h / 2, width: b.w, height: b.h, boxSizing: 'border-box', borderRadius: lerp(28, 20, calm), border: `3px solid ${rgba(color, lerp(0.95, 0.5, calm))}`, background: color === GN ? 'rgba(12,34,30,.42)' : 'rgba(16,20,50,.55)', boxShadow: `0 0 ${24 + 50 * g}px ${rgba(color, 0.25 + 0.3 * g - 0.15 * calm)}`, opacity: o, transform: `scale(${0.95 + 0.05 * o})`}} />;
};

// Durchstreichung, die mit dem Atom mitläuft
export const StrikeAt: React.FC<{x: number; y: number; w: number; at: number; o?: number; color?: string}> = ({x, y, w, at, o = 1, color = RD}) => {
  const t = useSec();
  const k = ease(t, at, 0.3);
  return k <= 0 || o <= 0.01 ? null : <div style={{position: 'absolute', left: x - w / 2, top: y - 3, width: w * k, height: 6, borderRadius: 3, background: color, boxShadow: `0 0 12px ${color}`, opacity: o, transform: 'rotate(-14deg)', transformOrigin: `${w / 2}px 3px`}} />;
};

// Überschrift: Klausuraufgabe groß im Hook, danach bleibt nur das Thema klein stehen (small = Zeitpunkt, out = Ende)
export const Heading: React.FC<{small: number; out: number}> = ({small, out}) => {
  const t = useSec();
  const k = ease(t, small, 0.7);
  const o = 1 - ease(t, out, 0.35);
  if (o <= 0.01) return null;
  return (
    <>
      <div style={{position: 'absolute', left: 0, width: 1040, top: 302, textAlign: 'center', fontFamily: F.mono, fontWeight: 600, fontSize: 34, letterSpacing: '.1em', color: WH, opacity: (1 - ease(t, small, 0.4)) * o}}>{TX.head}</div>
      <div style={{position: 'absolute', left: 0, width: 1040, top: lerp(350, 304, k), textAlign: 'center', fontFamily: F.display, fontWeight: 700, fontSize: 50, letterSpacing: '-.02em', color: C.vec, opacity: o, transform: `scale(${lerp(1, 0.74, k)})`, transformOrigin: '520px 0'}}>{TX.topic}</div>
    </>
  );
};
export const Label: React.FC<{x?: number; y: number; o: number; size?: number; color?: string; weight?: number; children: React.ReactNode; track?: string}> = ({x = CX, y, o, size = 40, color = WH, weight = 700, children, track = '-.01em'}) => (
  <Centered x={x} y={y} o={o} style={{fontFamily: F.display, fontWeight: weight, fontSize: size, letterSpacing: track, color}}>
    {children}
  </Centered>
);

export type Sfx = [number, string, number];
export const Sound: React.FC<{sfx: Sfx[]; music: string | null; voice: string | null; pieces: {start: number; a0: number; a1: number}[]; musicVol?: number}> = ({sfx, music, voice, pieces, musicVol = 0.165}) => (
  <>
    {sfx.map(([t0, name, vol], i) => (
      <Sequence key={`sfx-${i}`} from={sec(Math.max(0, t0))} durationInFrames={sec(3.5)} layout="none">
        <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol * (voice ? 0.5 : 0.8)} />
      </Sequence>
    ))}
    {music ? <Audio src={staticFile(music)} volume={voice ? musicVol : 0.5} /> : null}
    {voice
      ? pieces.map((p, k) => (
          <Sequence key={`v${k}`} from={sec(p.start)} durationInFrames={sec(p.a1 - p.a0)} layout="none">
            <Audio src={staticFile(voice)} trimBefore={sec(p.a0)} trimAfter={sec(p.a1)} />
          </Sequence>
        ))
      : null}
  </>
);

// Prüfung: alle Zustände auf Breite und Ränder sowie die Zeitfolge
export const checkMorphs = (all: [string, MState[], number, number][]) => {
  const errs: string[] = [];
  all.forEach(([name, sts, cy, size]) =>
    sts.forEach((st, i) => {
      const L: Layout = layoutState(st, CX, cy, size);
      const v = Object.values(L.atoms);
      const b: Bar[] = Object.values(L.bars);
      const right = Math.max(...v.map((q) => q.x + q.w / 2), ...b.map((q) => q.x + q.w / 2));
      const left = Math.min(...v.map((q) => q.x - q.w / 2), ...b.map((q) => q.x - q.w / 2));
      if (right > 936 || left < 90) errs.push(`${name} ${i} (t=${st.at.toFixed(2)}): Rand ${Math.round(left)}–${Math.round(right)}`);
      const p = sts[i - 1];
      if (p && st.at < p.at + (p.dur ?? 0.6) * 0.95) errs.push(`${name} ${i}: Übergang bei t=${st.at.toFixed(2)} beginnt vor dem Ende des vorigen (${(p.at + (p.dur ?? 0.6)).toFixed(2)})`);
    }),
  );
  return errs;
};

// Setzt eine Formelzeile Atom für Atom zusammen: `at` = Erscheinen (bzw. Abflug), `src` = Herkunft
export const Assemble: React.FC<{nodes: Node[]; y: number; size: number; cx?: number; at: Record<string, number>; src?: Record<string, Src>; o?: number; arc?: number; dur?: number; glow?: Record<string, number>}> = ({nodes, y, size, cx = CX, at, src = {}, o = 1, arc = 0, dur = 0.5, glow = {}}) => {
  const t = useSec();
  if (o <= 0.01) return null;
  const L = layoutState({at: 0, nodes}, cx, y, size).atoms;
  return (
    <>
      {Object.entries(L).map(([id, q]) => {
        const t0 = at[id];
        if (t0 === undefined || t < t0) return null;
        const c = q.a.color ?? WH;
        const s = src[id];
        const g = glow[id] ? bump(t, glow[id], 0.7) : 0;
        if (!s) return <Num key={id} x={q.x} y={q.y + (1 - show(t, t0, 0.35)) * 12} tex={q.a.tex} size={size} color={c} o={show(t, t0, 0.35) * o} glow={g} />;
        const e = easeInOutCubic(clamp((t - t0) / dur));
        return <Num key={id} x={lerp(s.x, q.x, e)} y={lerp(s.y, q.y, e) - Math.sin(Math.PI * e) * arc} tex={q.a.tex} size={size} color={c} k={lerp(s.s / size, 1, e)} o={clamp((t - t0) / 0.12) * o} glow={Math.max(g, Math.sin(Math.PI * e) * 0.6)} />;
      })}
    </>
  );
};
