// Klausurvideo „Stammfunktion von e^{2x} cos x“ (Mathe 1, partielle Integration).
// Karte, Chips, Untertitel und Logo nach src/gw/Video.tsx (Branch video/grenzwert-wurzel-klausur), Outro „Für iOS & Android“
// wie im Taylor-Video. Eine Bühne: Formel oben, u/v-Tabelle, darunter die Rechenzeilen als ein Morph, in dem jeder Term
// aus der Tabelle oder einer früheren Zeile an seinen Platz gleitet. Mathematik mit Assertions in integral.ts.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import 'katex/dist/katex.min.css';
import {C, MARGIN, W} from '../theme';
import {F, useTexFonts} from '../fonts';
import {bump, clamp, easeInCubic, easeOutExpo, lerp, prog, sec, springOS} from '../math';
import {Backdrop, Grain, Tex, useSec} from '../ui';
import {MUSIC, SUBTITLES, T, VOICE, VOICE_PIECES} from './timeline';
import {Atom, atomAt, frac, hide, layoutState, MState, Morph, Node, Row, shadow, show, useTexReady} from './kit';
import {AM, CO, CY, OK, RED, Strike, VI, ease} from './common';
import './integral';

const am = (s: string) => `\\textcolor{${AM}}{${s}}`;
const cy = (s: string) => `\\textcolor{${CY}}{${s}}`;
const vi = (s: string) => `\\textcolor{${VI}}{${s}}`;
const TASK = `f(x) = ${am('e^{2x}')}\\,${cy('\\cos(x)')}`;

/* ---------- Aufgabenkarte ---------- */

const BOX_HOOK = {top: 600, h: 430};
const BOX_SMALL = {top: 300, h: 160};
const compactK = (t: number) => ease(t, T.frage, 0.9);
const cardOut = (t: number) => easeInCubic(clamp((t - (T.cta - 0.2)) / 0.5));

const TaskCard: React.FC = () => {
  const t = useSec();
  const appear = springOS(clamp((t + 0.05) / 0.55));
  const gone = cardOut(t);
  if (gone >= 1) return null;
  const k = compactK(t);
  const top = lerp(BOX_HOOK.top, BOX_SMALL.top, k);
  const h = lerp(BOX_HOOK.h, BOX_SMALL.h, k);
  const o = clamp(appear * 1.4) * (1 - gone);
  const big = 1 - clamp(k * 2.2);
  const small = clamp(k * 2 - 1);
  const pts = bump(t, 1.35, 0.7);
  return (
    <div
      style={{
        position: 'absolute',
        left: MARGIN,
        top,
        width: W - 2 * MARGIN,
        height: h,
        boxSizing: 'border-box',
        borderRadius: 26,
        border: '1.5px solid rgba(255,255,255,.18)',
        background: 'linear-gradient(180deg, rgba(20,22,52,.96), rgba(10,11,32,.94))',
        boxShadow: '0 30px 90px rgba(0,0,0,.4)',
        opacity: o,
        transform: `translateY(${(1 - appear) * 24}px) scale(${0.97 + 0.03 * appear})`,
      }}
    >
      <div style={{position: 'absolute', left: 34, top: 24, fontFamily: F.mono, fontWeight: 600, fontSize: 24, letterSpacing: '.1em', color: C.eig}}>CALCULUS EXAM</div>
      <div
        style={{
          position: 'absolute',
          right: lerp(30, 96, k),
          top: 16,
          padding: '5px 14px',
          borderRadius: 999,
          border: `2px solid ${C.eig}`,
          fontFamily: F.mono,
          fontWeight: 700,
          fontSize: 22,
          letterSpacing: '.06em',
          color: C.eig,
          background: `rgba(255,194,71,${0.08 + 0.2 * pts})`,
          boxShadow: pts > 0.02 ? `0 0 ${30 * pts}px rgba(255,194,71,${0.5 * pts})` : undefined,
          transform: `scale(${1 + 0.08 * pts})`,
          opacity: show(t, 1.2, 0.4),
        }}
      >
        8 POINTS
      </div>
      {big > 0.01 ? (
        <>
          <div style={{position: 'absolute', left: 34, right: 34, top: 88, fontFamily: F.body, fontWeight: 500, fontSize: 38, lineHeight: 1.3, color: C.txt, opacity: big * show(t, 0.15, 0.4)}}>
            Use integration by parts to find an antiderivative of
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', transform: 'translateY(-50%)', opacity: big * show(t, 0.3, 0.45)}}>
            <Tex tex={TASK} size={68} style={{color: C.txt}} />
          </div>
        </>
      ) : null}
      {small > 0.01 ? (
        <div style={{position: 'absolute', left: 34, right: 34, top: 66, display: 'flex', alignItems: 'center', gap: 18, opacity: small, whiteSpace: 'nowrap'}}>
          <span style={{fontFamily: F.body, fontWeight: 500, fontSize: 32, color: C.txt2}}>Antiderivative of</span>
          <Tex tex={TASK} size={42} style={{color: C.txt}} />
        </div>
      ) : null}
    </div>
  );
};

/* ---------- Chips: die vier Schritte ---------- */

const CHIP_Y = 500;
const CHIP_H = 58;
type ChipState = 'idle' | 'active' | 'ok';
const STEPS: {label: string; on: number; ok: number}[] = [
  {label: 'Formula', on: T.formel, ok: T.eing},
  {label: 'Round 1', on: T.eing, ok: T.runde2},
  {label: 'Round 2', on: T.runde2, ok: T.angef},
  {label: 'Solve', on: T.einsetzen, ok: T.res + 0.3},
];
const CW = 204;
const CG = 8;
const Chips: React.FC = () => {
  const t = useSec();
  const out = 1 - cardOut(t);
  if (out <= 0) return null;
  return (
    <>
      {STEPS.map((s, i) => {
        const p = springOS(clamp((t - (T.frage + 0.6 + 0.12 * i)) / 0.6));
        if (p <= 0) return null;
        const st: ChipState = t >= s.ok ? 'ok' : t >= s.on ? 'active' : 'idle';
        const pulse = Math.max(bump(t, s.on, 0.5), bump(t, s.ok, 0.7));
        const border = st === 'ok' ? OK : st === 'active' ? C.eig : 'rgba(255,255,255,.22)';
        const tint = st === 'active' ? 'rgba(255,194,71,.10)' : st === 'ok' ? 'rgba(123,234,156,.08)' : 'rgba(255,255,255,0)';
        const glowCol = st === 'ok' ? '123,234,156' : '255,194,71';
        const dim = st === 'idle';
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: MARGIN + 30 + i * (CW + CG),
              top: CHIP_Y,
              width: CW,
              height: CHIP_H,
              boxSizing: 'border-box',
              borderRadius: 18,
              border: `2.5px solid ${border}`,
              background: `linear-gradient(${tint}, ${tint}), rgba(10,11,32,.94)`,
              boxShadow: st === 'active' ? '0 0 30px rgba(255,194,71,.25)' : pulse > 0.02 ? `0 0 ${30 * pulse}px rgba(${glowCol},${0.45 * pulse})` : undefined,
              display: 'flex',
              alignItems: 'center',
              gap: 9,
              paddingLeft: 10,
              opacity: clamp(p * 1.4) * out,
              transform: `scale(${(0.9 + 0.1 * p) * (1 + 0.06 * pulse)})`,
              whiteSpace: 'nowrap',
            }}
          >
            <span
              style={{
                flex: '0 0 auto',
                width: 30,
                height: 30,
                borderRadius: 16,
                border: `2px solid ${dim ? C.txt2 : border}`,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: st === 'ok' ? F.display : F.mono,
                fontWeight: 700,
                fontSize: 18,
                color: dim ? C.txt2 : border,
              }}
            >
              {st === 'ok' ? '✓' : `${i + 1}`}
            </span>
            <span style={{fontFamily: F.display, fontWeight: 700, fontSize: 23, color: dim ? C.txt2 : C.txt}}>{s.label}</span>
          </div>
        );
      })}
    </>
  );
};

/* ---------- Bühne: Tabelle + Rechenzeilen (ein Morph) ---------- */

const MY = 990; // Hauptzeile
const FS = 56;
const SC = 0.8; // Rechenzeilen während der beiden Runden
const TAB = 0.78; // Tabelle
const DY_T1 = -250; // u, v'
const DY_T2 = -170; // u', v
const DY_L = -70; // linke Seite der ersten Gleichung
const DY_R = 10; // „= …“ darunter
const DY_JL = 125; // zweite Gleichung: ∫ e^{2x} sin x dx
const DY_JR = 205; // „= …“ darunter
const XI = 140; // Integralzeichen der linken Seiten
const XEQ = 178; // „=“ der rechten Seiten
const XL = 330; // „=“ der linken Tabellenspalte
const XR = 700; // „=“ der rechten Tabellenspalte
const RES_UP = -150; // Ergebniszeile rückt zur Probe nach oben

const a = (id: string, tex: string, color?: string, extra: Partial<Atom> = {}): Atom => ({id, tex, color, ...extra});
type G = Partial<Record<string, number>>;
type Opt = {g?: G; c?: Partial<Record<string, string>>; o?: Partial<Record<string, number>>};
// Atom mit Glow/Farbe/Deckkraft aus den Optionen
const mk = (opt: Opt) => (id: string, tex: string, color?: string, extra: Partial<Atom> = {}): Atom =>
  a(id, tex, opt.c?.[id] ?? color, {glow: opt.g?.[id] ?? 0, o: opt.o?.[id] ?? 1, ...extra});

// Tabelle: Runde 1 (v' = cos, v = sin) oder Runde 2 (v' = sin, v = −cos); `rows` steuert, welche Zeilen schon da sind
type Tab = {u?: boolean; v1?: boolean; u2?: boolean; v2?: boolean; r2?: boolean; r2v?: boolean; o?: number};
const table = (tb: Tab, opt: Opt): Row[] => {
  const m = mk(opt);
  const oo = tb.o ?? 1;
  const extra = {o: oo};
  const rows: Row[] = [];
  if (tb.u) rows.push({dy: DY_T1, scale: TAB, align: ['tq1', XL], nodes: [m('tu', 'u', AM, extra), m('tq1', '=', C.txt, extra), m('tE', 'e^{2x}', AM, extra)]});
  if (tb.v1) rows.push({dy: DY_T1, scale: TAB, align: ['tq2', XR], nodes: [m('tv', "v'", C.txt, extra), m('tq2', '=', C.txt, extra), tb.r2 ? m('tV', '\\sin x', VI, extra) : m('tV', '\\cos x', CY, extra)]});
  if (tb.u2) rows.push({dy: DY_T2, scale: TAB, align: ['tq3', XL], nodes: [m('tu2', "u'", AM, extra), m('tq3', '=', C.txt, extra), m('tE2', '2e^{2x}', AM, extra)]});
  if (tb.v2) rows.push({dy: DY_T2, scale: TAB, align: ['tq4', XR], nodes: [m('tv2', 'v', C.txt, extra), m('tq4', '=', C.txt, extra), tb.r2v ? m('tS', '{-}\\cos x', CY, extra) : m('tS', '\\sin x', VI, extra)]});
  return rows;
};
const FULL1: Tab = {u: true, v1: true, u2: true, v2: true};
const FULL2: Tab = {...FULL1, r2: true, r2v: true};

// Ausgangsintegral ∫ e^{2x} cos x dx
const lhs = (opt: Opt, col?: string): Node[] => {
  const m = mk(opt);
  return [m('i0', '\\int', col), m('e0', 'e^{2x}', col ?? AM), m('c0', '\\cos x', col ?? CY), m('d0', 'dx', col, {pad: 0.16})];
};
// erste Runde: = e^{2x} sin x − 2∫ e^{2x} sin x dx  (Schritte 1–3)
const round1 = (opt: Opt, step = 3, col?: string): Node[] => {
  const m = mk(opt);
  const out: Node[] = [m('eq0', '='), m('U1E', 'e^{2x}', AM, {from: 'tE', arc: 30}), m('U1S', '\\sin x', VI, {from: 'tS', arc: 30, delay: 0.15})];
  if (step >= 2) out.push(m('m1', '-'), m('two1', '2', AM, {from: 'tE2', arc: 20, delay: 0.25}));
  if (step >= 3) out.push(m('i1', '\\int', col), m('e1', 'e^{2x}', col ?? AM, {from: 'tE2', arc: 30}), m('s1', '\\sin x', col ?? VI, {from: 'tS', arc: 30, delay: 0.15}), m('d1', 'dx', col, {pad: 0.16}));
  return out;
};
// zweite Zeile: ∫ e^{2x} sin x dx = …  (Schritte 0–4)
const round2 = (opt: Opt, step: number, lastCol?: string): Node[] => {
  const m = mk(opt);
  const out: Node[] = [m('ji', '\\int', C.txt, {from: 'i1', arc: -30}), m('je', 'e^{2x}', AM, {from: 'e1', arc: -30}), m('js', '\\sin x', VI, {from: 's1', arc: -30}), m('jd', 'dx', C.txt, {from: 'd1', arc: -30, pad: 0.16})];
  if (step >= 1) out.push(m('jq', '='), m('jm0', '-', CY, {from: 'tS', arc: 30, pad: 0.05}), m('je2', 'e^{2x}', AM, {from: 'tE', arc: 30, delay: 0.1}), m('jc2', '\\cos x', CY, {from: 'tS', arc: 30, delay: 0.2}));
  if (step === 2)
    out.push(
      m('jm1', '-'),
      m('ji2', '\\int'),
      m('j2', '2', AM, {from: 'tE2', arc: 30}),
      m('je3', 'e^{2x}', AM, {from: 'tE2', arc: 30, delay: 0.1}),
      m('jo', '(', C.txt, {delay: 0.2}),
      m('jm2', '-', CY, {from: 'tS', arc: 30, delay: 0.2, pad: 0.05}),
      m('jc3', '\\cos x', CY, {from: 'tS', arc: 30, delay: 0.3}),
      m('jcl', ')', C.txt, {delay: 0.3}),
      m('jd2', 'dx', C.txt, {pad: 0.16, delay: 0.3}),
    );
  if (step >= 3) out.push(m('jm1', '+'), m('j2', '2', AM), m('ji2', '\\int', lastCol), m('je3', 'e^{2x}', lastCol ?? AM), m('jc3', '\\cos x', lastCol ?? CY), m('jd2', 'dx', lastCol, {pad: 0.16}));
  return out;
};

const rowsOf = (main: Node[], extra: Row[] = [], dyMain = 0): Row[] => [...extra, {dy: dyMain, nodes: main}];
// zweizeilige Gleichungen wie in einer Klausurlösung: links das Integral, darunter „= …“
const eq1 = (l: Node[], r: Node[]): Row[] => [{dy: DY_L, align: ['i0', XI], nodes: l}, {dy: DY_R, align: ['eq0', XEQ], nodes: r}];
const eq2 = (all: Node[]): Row[] => {
  const l = all.slice(0, 4);
  const r = all.slice(4);
  return r.length ? [{dy: DY_JL, align: ['ji', XI], nodes: l}, {dy: DY_JR, align: ['jq', XEQ], nodes: r}] : [{dy: DY_JL, align: ['ji', XI], nodes: l}];
};

// Deckkraft-Tabelle für „Moment“: alles gedimmt außer dem letzten Integral (und später dem Ausgangsintegral)
const DIM_IDS = ['i0', 'e0', 'c0', 'd0', 'eq0', 'U1E', 'U1S', 'm1', 'two1', 'i1', 'e1', 's1', 'd1', 'ji', 'je', 'js', 'jd', 'jq', 'jm0', 'je2', 'jc2', 'jm1', 'j2'];
const dimAll = (keep: string[] = [], k = 0.28) => Object.fromEntries(DIM_IDS.filter((id) => !keep.includes(id)).map((id) => [id, k]));

const STATES: MState[] = (() => {
  const s: MState[] = [];
  const push = (at: number, rows: Row[], extra: Partial<MState> = {}) => s.push({at, nodes: [], rows, ...extra});
  // Hook: das Integral groß
  push(T.integ - 0.3, [{dy: -70, scale: 1.3, nodes: lhs({})}]);
  // Aufgabe
  push(T.gesucht - 0.1, [{dy: 0, scale: 1.12, nodes: lhs({})}], {dur: 0.9});
  push(T.e2x - 0.1, [{dy: 0, scale: 1.12, nodes: lhs({g: {e0: 1}})}], {dur: 0.4});
  push(T.cos - 0.1, [{dy: 0, scale: 1.12, nodes: lhs({g: {c0: 1}})}], {dur: 0.4});
  push(T.produkt - 0.2, [{dy: 0, scale: 1.12, nodes: lhs({g: {e0: 0.8, c0: 0.8}})}], {dur: 0.4});
  push(T.partiell + 1.2, [{dy: 0, scale: 1.12, nodes: lhs({})}], {dur: 0.5});
  // Formel, dann Wahl von u und v'
  push(T.fL - 0.2, [{dy: 0, scale: 1, nodes: lhs({})}], {dur: 0.7});
  push(T.fast - 0.1, [{dy: 0, scale: 1, nodes: lhs({g: {e0: 1}})}], {dur: 0.4});
  push(T.uIs - 0.1, rowsOf(lhs({g: {e0: 1}}), table({u: true}, {g: {tE: 0.8}})), {scale: 1, dur: 0.5});
  push(T.vIs - 0.1, rowsOf(lhs({g: {c0: 1}}), table({u: true, v1: true}, {g: {tV: 0.8}})), {scale: 1, dur: 0.5});
  push(T.u2 - 0.15, rowsOf(lhs({}), table({u: true, v1: true, u2: true}, {g: {tE2: 0.8}})), {scale: 1, dur: 0.5});
  push(T.vSin - 0.15, rowsOf(lhs({}), table(FULL1, {g: {tS: 0.8}})), {scale: 1, dur: 0.5});
  push(T.vSin + 1.0, rowsOf(lhs({}), table(FULL1, {})), {scale: 1, dur: 0.5});
  // erste Runde: Terme gleiten aus der Tabelle in die Zeile
  push(T.uv - 0.1, [...table(FULL1, {g: {tE: 0.6, tS: 0.6}}), ...eq1(lhs({}), round1({}, 1))], {scale: SC, dur: 0.9});
  push(T.minus1 - 0.1, [...table(FULL1, {g: {tE2: 0.6}}), ...eq1(lhs({}), round1({}, 2))], {scale: SC, dur: 0.8});
  push(T.int2 + 0.1, [...table(FULL1, {g: {tE2: 0.6, tS: 0.6}}), ...eq1(lhs({}), round1({}, 3))], {scale: SC, dur: 0.9});
  push(T.int2 + 2.2, [...table(FULL1, {}), ...eq1(lhs({}), round1({}, 3))], {scale: SC, dur: 0.5});
  // „kein bisschen einfacher“
  push(T.stutzen + 0.2, [...table(FULL1, {}), ...eq1(lhs({}), round1({g: {i1: 1, e1: 1, s1: 1, d1: 1}}, 3))], {scale: SC, dur: 0.5});
  push(T.nein + 0.3, [...table(FULL1, {}), ...eq1(lhs({}), round1({}, 3))], {scale: SC, dur: 0.5});
  // zweite Runde
  push(T.runde2 + 0.2, [...table(FULL1, {}), ...eq2(round2({}, 0)), ...eq1(lhs({}), round1({}, 3))], {scale: SC, dur: 0.9});
  push(T.uAgain - 0.1, [...table(FULL1, {g: {tE: 1}}), ...eq2(round2({}, 0)), ...eq1(lhs({}), round1({}, 3))], {scale: SC, dur: 0.4});
  push(T.vSin2 - 0.15, [...table({...FULL1, r2: true}, {g: {tV: 1}}), ...eq2(round2({g: {js: 0.8}}, 0)), ...eq1(lhs({}), round1({}, 3))], {scale: SC, dur: 0.6});
  push(T.vCos - 0.1, [...table(FULL2, {g: {tS: 1}}), ...eq2(round2({}, 0)), ...eq1(lhs({}), round1({}, 3))], {scale: SC, dur: 0.7});
  push(T.vCos + 1.2, [...table(FULL2, {}), ...eq2(round2({}, 0)), ...eq1(lhs({}), round1({}, 3))], {scale: SC, dur: 0.5});
  push(T.r2uv - 0.2, [...table(FULL2, {g: {tE: 0.6, tS: 0.6}}), ...eq2(round2({}, 1)), ...eq1(lhs({}), round1({}, 3))], {scale: SC, dur: 0.9});
  push(T.mm - 0.15, [...table(FULL2, {g: {tE2: 0.6, tS: 0.6}}), ...eq2(round2({g: {jm1: 1, jm2: 1}, c: {jm1: RED, jm2: RED}}, 2)), ...eq1(lhs({}), round1({}, 3))], {scale: SC, dur: 0.9});
  push(T.plus - 0.05, [...table(FULL2, {}), ...eq2(round2({g: {jm1: 1}, c: {jm1: OK}}, 3)), ...eq1(lhs({}), round1({}, 3))], {scale: SC, dur: 0.8, into: {jm2: 'jm1'}});
  push(T.r2int, [...table(FULL2, {}), ...eq2(round2({}, 3)), ...eq1(lhs({}), round1({}, 3))], {scale: SC, dur: 0.5});
  // Aha: „Moment.“ – alles still, nur das letzte Integral bleibt
  const tabDim = (k: number) => table({...FULL2, o: k}, {});
  push(T.moment - 0.05, [...tabDim(0), ...eq2(round2({o: dimAll(), g: {ji2: 0.4, je3: 0.4, jc3: 0.4, jd2: 0.4}}, 3)), ...eq1(lhs({o: dimAll()}), round1({o: dimAll()}, 3))], {scale: SC, dur: 0.7});
  push(T.schau + 0.2, [...tabDim(0), ...eq2(round2({o: dimAll(), g: {ji2: 1, je3: 1, jc3: 1, jd2: 1}}, 3, CO)), ...eq1(lhs({o: dimAll()}), round1({o: dimAll()}, 3))], {scale: SC, dur: 0.8});
  const keep0 = ['i0', 'e0', 'c0', 'd0'];
  push(T.angef - 0.1, [...tabDim(0), ...eq2(round2({o: dimAll(), g: {ji2: 1, je3: 1, jc3: 1, jd2: 1}}, 3, CO)), ...eq1(lhs({o: dimAll(keep0), g: {i0: 1, e0: 1, c0: 1, d0: 1}}, CO), round1({o: dimAll(keep0)}, 3))], {scale: SC, dur: 0.8});
  push(T.einsetzen - 0.1, [...eq2(round2({g: {ji: 1, je: 1, js: 1, jd: 1, ji2: 0.5, je3: 0.5, jc3: 0.5, jd2: 0.5}}, 3, CO)), ...eq1(lhs({g: {i0: 0.5, e0: 0.5, c0: 0.5, d0: 0.5}}, CO), round1({g: {i1: 1, e1: 1, s1: 1, d1: 1}}, 3))], {scale: SC, dur: 0.6});
  // einsetzen: die rechte Seite der zweiten Zeile gleitet an die Stelle des sin-Integrals, beide Integrale werden zu I
  const m = mk({});
  const sub = (g: G = {}): Node[] => [
    mk({g})('I0', 'I', CO, {}),
    m('eq0', '='),
    m('U1E', 'e^{2x}', AM),
    m('U1S', '\\sin x', VI),
    mk({g})('m1', '-'),
    mk({g})('two1', '2', AM),
    m('po', '\\big(', C.txt, {delay: 0.15}),
    m('jm0', '-', CY, {pad: 0.05}),
    m('je2', 'e^{2x}', AM),
    m('jc2', '\\cos x', CY),
    m('jm1', '+'),
    m('j2', '2', AM),
    mk({g})('I1', 'I', CO),
    m('pc', '\\big)', C.txt, {delay: 0.15}),
  ];
  push(T.einsetzen + 0.9, rowsOf(sub()), {scale: 0.8, dur: 1.2, into: {i0: 'I0', e0: 'I0', c0: 'I0', d0: 'I0', ji2: 'I1', je3: 'I1', jc3: 'I1', jd2: 'I1'}});
  push(T.minus2 - 0.1, rowsOf(sub({m1: 1, two1: 1})), {scale: 0.8, dur: 0.4});
  // −2 in die Klammer: −2 · (−e^{2x} cos x) = +2e^{2x} cos x, −2 · 2I = −4I
  const mult = (g: G = {}, extra: Node[] = [], left: Node[] = []): Node[] => [
    mk({g})('I0', 'I', CO),
    ...left,
    m('eq0', '='),
    m('U1E', 'e^{2x}', AM),
    m('U1S', '\\sin x', VI),
    mk({g})('m1', '+', C.txt),
    mk({g})('two1', '2', AM),
    m('je2', 'e^{2x}', AM),
    m('jc2', '\\cos x', CY),
    mk({g})('jm1', '-'),
    mk({g})('j2', '4', CO),
    mk({g})('I1', 'I', CO),
    ...extra,
  ];
  push(T.klammer - 0.1, rowsOf(mult({m1: 0.8, j2: 0.8})), {scale: 0.9, dur: 1.0, into: {jm0: 'm1', po: 'm1', pc: 'I1'}});
  push(T.klammer + 1.4, rowsOf(mult()), {scale: 0.9, dur: 0.5});
  push(T.beideI - 0.1, rowsOf(mult({I0: 1, I1: 1})), {scale: 0.9, dur: 0.4});
  push(T.sackgasse + 0.3, rowsOf(mult()), {scale: 0.9, dur: 0.5});
  // + 4I auf beiden Seiten
  push(T.plus4 - 0.05, rowsOf(mult({}, [], [m('p4L', '+\\,4I', CO, {glow: 0.8})])), {scale: 0.8, dur: 0.7});
  push(T.links5 - 0.05, rowsOf([m('F5', '5I', CO, {glow: 0.8}), m('eq0', '='), m('U1E', 'e^{2x}', AM), m('U1S', '\\sin x', VI), m('m1', '+'), m('two1', '2', AM), m('je2', 'e^{2x}', AM), m('jc2', '\\cos x', CY)]), {scale: 1, dur: 0.9, into: {I0: 'F5', p4L: 'F5'}});
  push(T.fuenfI + 0.8, rowsOf([m('F5', '5I', CO), m('eq0', '='), m('U1E', 'e^{2x}', AM), m('U1S', '\\sin x', VI), m('m1', '+'), m('two1', '2', AM), m('je2', 'e^{2x}', AM), m('jc2', '\\cos x', CY)]), {scale: 1, dur: 0.5});
  // durch 5 teilen
  push(T.teilen + 0.35, rowsOf([m('I0', 'I', CO, {from: 'F5'}), m('eq0', '='), frac('Q', [m('U1E', 'e^{2x}', AM), m('U1S', '\\sin x', VI), m('m1', '+'), m('two1', '2', AM), m('je2', 'e^{2x}', AM), m('jc2', '\\cos x', CY)], [m('five', '5', C.txt, {from: 'F5', arc: -40})])]), {scale: 1, dur: 1.0});
  // e^{2x} ausklammern, Reihenfolge wie im Ergebnis: 2cos x + sin x
  const res = (g: G = {}, head = 'I', withC = false): Node[] => {
    const mg = mk({g});
    const out: Node[] = [
      mg('I0', head, head === 'I' ? CO : C.txt),
      m('eq0', '='),
      frac('Q', [mg('U1E', 'e^{2x}', AM)], [mg('five', '5')]),
      m('po', '\\big(', C.txt, {delay: 0.2}),
      mg('two1', '2', CY, {arc: 30}),
      mg('jc2', '\\cos x', CY, {arc: 30}),
      mg('m1', '+', C.txt, {arc: -30}),
      mg('U1S', '\\sin x', VI, {arc: -40}),
      m('pc', '\\big)', C.txt, {delay: 0.2}),
    ];
    if (withC) out.push(mg('pC', '+', OK), mg('cC', 'C', OK));
    return out;
  };
  // erst im Zähler ausklammern: e^{2x}(sin x + 2cos x) / 5
  push(T.ausk - 0.05, rowsOf([m('I0', 'I', CO), m('eq0', '='), frac('Q', [m('U1E', 'e^{2x}', AM, {glow: 0.8}), m('po', '\\big('), m('U1S', '\\sin x', VI), m('m1', '+'), m('two1', '2', AM), m('jc2', '\\cos x', CY), m('pc', '\\big)')], [m('five', '5')])]), {scale: 0.9, dur: 0.9, into: {je2: 'U1E'}});
  // dann e^{2x}/5 nach vorn, Klammer in der Reihenfolge des Ergebnisses
  push(T.ausk + 1.0, rowsOf(res({U1E: 0.5})), {scale: 0.84, dur: 1.0});
  push(T.ausk + 1.6, rowsOf(res()), {scale: 0.84, dur: 0.5});
  push(T.konst - 0.15, rowsOf(res({pC: 0.8, cC: 0.8}, 'I', true)), {scale: 0.84, dur: 0.6});
  // Ergebnis
  push(T.ergebnis + 0.2, rowsOf(res({}, 'F(x)', true)), {scale: 0.84, dur: 0.9});
  push(T.resE - 0.1, rowsOf(res({U1E: 1, five: 1}, 'F(x)', true)), {scale: 0.84, dur: 0.4});
  push(T.res2cos - 0.1, rowsOf(res({two1: 1, jc2: 1}, 'F(x)', true)), {scale: 0.84, dur: 0.4});
  push(T.resSin - 0.1, rowsOf(res({U1S: 1}, 'F(x)', true)), {scale: 0.84, dur: 0.4});
  push(T.resC - 0.1, rowsOf(res({pC: 1, cC: 1}, 'F(x)', true)), {scale: 0.84, dur: 0.4});
  push(T.resC + 1.0, rowsOf(res({}, 'F(x)', true)), {scale: 0.84, dur: 0.5});
  // Probe: Ergebnis rückt nach oben
  push(T.probe - 0.1, rowsOf(res({}, 'F(x)', true), [], RES_UP), {scale: 0.84, dur: 0.9});
  return s;
})();
const RES_UP_STATE = STATES.length - 1;
const at = (id: string, t: number) => atomAt(STATES, t, id, 540, MY, FS);

/* ---------- Probe (eigener Morph unter dem Ergebnis) ---------- */

const PY = 1120;
const PS = 46;
const probeStates: MState[] = (() => {
  const p = (id: string, tex: string, color?: string, extra: Partial<Atom> = {}) => a(id, tex, color, extra);
  const pre = [p('pF', "F'(x)"), p('pq', '=')];
  return [
    {
      at: T.probe + 0.3,
      nodes: [],
      rows: [
        {dy: -40, nodes: [...pre, p('pA', `\\tfrac{2${am('e^{2x}')}}{5}\\big(2${cy('\\cos x')} + ${vi('\\sin x')}\\big)`)]},
        {dy: 50, nodes: [p('pp', '+'), p('pB', `\\tfrac{${am('e^{2x}')}}{5}\\big(-2${vi('\\sin x')} + ${cy('\\cos x')}\\big)`, C.txt, {delay: 0.3})]},
      ],
      dur: 0.6,
    },
    {
      at: T.sinWeg - 0.1,
      nodes: [],
      rows: [
        {dy: -40, nodes: [...pre, p('pk', `\\tfrac{${am('e^{2x}')}}{5}`, C.txt, {from: 'pA'}), p('po', '\\big('), p('c4', `4${cy('\\cos x')}`, C.txt, {from: 'pA'}), p('s2', `+\\,2${vi('\\sin x')}`, C.txt, {from: 'pA'})]},
        {dy: 50, nodes: [p('s3', `-\\,2${vi('\\sin x')}`, C.txt, {from: 'pB'}), p('c1', `{}+{}${cy('\\cos x')}`, C.txt, {from: 'pB'}), p('pc', '\\big)')]},
      ],
      into: {pA: 'c4', pB: 's3', pp: 's3'},
      dur: 1.0,
    },
    {
      at: T.uebrig - 0.25,
      nodes: [...pre, p('pk', `\\tfrac{${am('e^{2x}')}}{5}`), p('po', '\\big('), p('c4', `4${cy('\\cos x')}`), p('c1', `{}+{}${cy('\\cos x')}`), p('pc', '\\big)')],
      dur: 0.8,
    },
    {
      at: T.uebrig + 0.6,
      nodes: [...pre, p('pk', `\\tfrac{${am('e^{2x}')}}{5}`), p('po', '\\big('), p('c4', `5${cy('\\cos x')}`, C.txt, {glow: 0.6}), p('pc', '\\big)')],
      into: {c1: 'c4'},
      dur: 0.7,
    },
    {
      at: T.ecos - 0.05,
      nodes: [...pre, p('fin', `${am('e^{2x}')}${cy('\\cos x')}`, C.txt, {glow: 0.7})],
      into: {pk: 'fin', po: 'fin', c4: 'fin', pc: 'fin'},
      dur: 0.9,
    },
  ];
})();

const Probe: React.FC = () => {
  const t = useSec();
  const o = hide(t, T.cta - 0.25, 0.35);
  const s2 = layoutState(probeStates[1], 540, PY, PS);
  const ok = show(t, T.ecos + 0.6, 0.4) * o;
  const fin = layoutState(probeStates[probeStates.length - 1], 540, PY, PS);
  const fx = fin.atoms.fin;
  const strikeO = hide(t, T.uebrig - 0.25, 0.3) * o;
  return (
    <>
      <Morph t={t} states={probeStates} cy={PY} size={PS} o={o} />
      {t >= T.sinWeg + 0.9 ? (
        <>
          <Strike x={s2.atoms.s2.x} y={s2.atoms.s2.y} w={s2.atoms.s2.w * 0.9} t={t} at={T.sinWeg + 0.9} o={strikeO} />
          <Strike x={s2.atoms.s3.x} y={s2.atoms.s3.y} w={s2.atoms.s3.w * 0.9} t={t} at={T.sinWeg + 1.2} o={strikeO} />
        </>
      ) : null}
      {ok > 0.01 && fx ? (
        <div style={{position: 'absolute', left: fx.x + fx.w / 2 + 26, top: PY, transform: 'translateY(-50%)', opacity: ok, fontFamily: F.display, fontWeight: 800, fontSize: 44, color: OK, textShadow: shadow}}>
          = f(x) ✓
        </div>
      ) : null}
    </>
  );
};

/* ---------- Formel der partiellen Integration ---------- */

const RULE_Y = 640;
const Reveal: React.FC<{y: number; size: number; parts: [string, number][]; from: number; to: number; color?: string; o?: number}> = ({y, size, parts, from, to, color = C.txt, o: oo = 1}) => {
  const t = useSec();
  const o = show(t, from, 0.4) * hide(t, to, 0.35) * oo;
  if (o <= 0.01) return null;
  return (
    <>
      {parts.map(([tex, at0], i) => {
        const po = show(t, at0, 0.4);
        if (po <= 0.01) return null;
        const full = parts.map(([pp], j) => (j === i ? `{${pp}}` : `\\phantom{${pp}}`)).join('');
        return (
          <div key={i} style={{position: 'absolute', left: 540, top: y, transform: `translate(-50%, -50%) translateY(${(1 - po) * 8}px)`, opacity: o * po, whiteSpace: 'nowrap', textShadow: shadow}}>
            <Tex tex={full} size={size} style={{color}} />
          </div>
        );
      })}
    </>
  );
};
const Text: React.FC<{y: number; from: number; to: number; color?: string; size?: number; children: React.ReactNode}> = ({y, from, to, color = C.txt2, size = 32, children}) => {
  const t = useSec();
  const o = show(t, from, 0.4) * hide(t, to, 0.35);
  if (o <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 540, top: y, transform: `translate(-50%, -50%) translateY(${(1 - o) * 8}px)`, opacity: o, whiteSpace: 'nowrap', fontFamily: F.display, fontWeight: 700, fontSize: size, color, textShadow: shadow}}>
      {children}
    </div>
  );
};

const Rule: React.FC = () => {
  const t = useSec();
  // beim „Moment“ gedimmt
  const dim = 1 - 0.7 * ease(t, T.moment - 0.05, 0.6) * (1 - ease(t, T.einsetzen - 0.1, 0.5));
  const u = am('u');
  return (
    <>
      <Reveal y={RULE_Y} size={46} from={T.fL - 0.1} to={T.moment - 0.05} o={dim} parts={[[`\\int ${u}\\,v'\\,dx`, T.fL - 0.1], [`\\;=\\; ${u}\\,v`, T.fUV - 0.1], [`\\;-\\; \\int ${u}'\\,v\\,dx`, T.fR - 0.05]]} />
      {/* Rahmen um die Formel */}
      {(() => {
        const o = show(t, T.fR + 0.6, 0.5) * hide(t, T.moment - 0.05, 0.35) * dim;
        if (o <= 0.01) return null;
        return <div style={{position: 'absolute', left: 140, top: RULE_Y - 52, width: 800, height: 104, boxSizing: 'border-box', borderRadius: 20, border: '2px solid rgba(255,255,255,.16)', background: 'rgba(255,255,255,.03)', opacity: o}} />;
      })()}
    </>
  );
};

/* ---------- Hook: unscharfe Rechnung, ? → ✓ ---------- */

const GHOST = ['= e^{2x}\\sin x - 2\\int e^{2x}\\sin x\\,dx', '\\int e^{2x}\\sin x\\,dx = -e^{2x}\\cos x + \\dots', '= \\dots'];
const Ghost: React.FC = () => {
  const t = useSec();
  const o = show(t, T.mitten - 0.2, 0.6) * hide(t, T.gesucht - 0.3, 0.5);
  if (o <= 0.01) return null;
  const q = show(t, T.falsch - 0.1, 0.35);
  const ok = ease(t, T.weg - 0.1, 0.5);
  const qy = 1180;
  return (
    <>
      {GHOST.map((g, i) => {
        const oi = show(t, T.mitten - 0.2 + 0.35 * i, 0.5) * o;
        return (
          <div key={i} style={{position: 'absolute', left: 500, top: 1090 + 90 * i, transform: 'translate(-50%, -50%)', opacity: 0.55 * oi, filter: 'blur(9px)', whiteSpace: 'nowrap'}}>
            <Tex tex={g} size={44} style={{color: C.txt}} />
          </div>
        );
      })}
      {q > 0.01 ? (
        <div
          style={{
            position: 'absolute',
            left: 870,
            top: qy,
            transform: `translate(-50%, -50%) scale(${(0.6 + 0.4 * springOS(clamp((t - T.falsch + 0.1) / 0.5))) * (1 + 0.12 * bump(t, T.weg, 0.5))})`,
            width: 110,
            height: 110,
            borderRadius: 60,
            border: `4px solid ${ok > 0.5 ? OK : RED}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: F.display,
            fontWeight: 800,
            fontSize: 70,
            color: ok > 0.5 ? OK : RED,
            boxShadow: `0 0 40px ${ok > 0.5 ? 'rgba(123,234,156,.45)' : 'rgba(255,92,92,.45)'}`,
            background: 'rgba(10,11,32,.9)',
            opacity: q * o,
          }}
        >
          {ok > 0.5 ? '✓' : '?'}
        </div>
      ) : null}
    </>
  );
};

/* ---------- Notizen, Markierungen ---------- */

const NY = 1180;
const Notes: React.FC = () => {
  const t = useSec();
  return (
    <>
      <Text y={NY - 30} from={T.produkt} to={T.fL - 0.3} color={C.txt}>
        Product of two functions
      </Text>
      <Text y={NY + 40} from={T.partiell - 0.1} to={T.fL - 0.3} color={C.eig} size={36}>
        → integration by parts
      </Text>
      <Reveal y={NY} size={46} from={T.ableit - 0.1} to={T.uS - 0.2} parts={[[`\\big(${am('e^{2x}')}\\big)' = ${am('2e^{2x}')}`, T.ableit - 0.1]]} />
      <Text y={NY + 76} from={T.ableit + 0.6} to={T.uS - 0.2} color={C.txt2} size={30}>
        almost the same – just a factor of 2
      </Text>
      <WhatQ t={t} />
      <ILabels t={t} />
      <Arc t={t} />
      <Strikes t={t} />
      <Text y={NY + 10} from={T.gleichung - 0.1} to={T.plus4 - 0.2} color={C.txt}>
        not a dead end – an equation for <span style={{color: CO}}>I</span>
      </Text>
    </>
  );
};

// rotes „?“ über dem neuen Integral („Hast du etwas falsch gemacht?“)
const WhatQ: React.FC<{t: number}> = ({t}) => {
  const o = show(t, T.falsch2 - 0.1, 0.35) * hide(t, T.nein + 0.1, 0.3);
  const p = at('e1', t);
  if (o <= 0.01 || !p) return null;
  return (
    <div style={{position: 'absolute', left: p.x, top: p.y - 84, transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * o})`, opacity: o, fontFamily: F.display, fontWeight: 800, fontSize: 64, color: RED, textShadow: `0 0 24px ${RED}, ${shadow}`}}>?</div>
  );
};

// Bereich der vier Atome eines Integrals
const span = (t: number, ids: string[]) => {
  const ps = ids.map((id) => at(id, t)).filter(Boolean) as NonNullable<ReturnType<typeof at>>[];
  if (!ps.length) return null;
  const x0 = Math.min(...ps.map((p) => p.x - p.w / 2));
  const x1 = Math.max(...ps.map((p) => p.x + p.w / 2));
  return {x0, x1, y: ps[0].y, cx: (x0 + x1) / 2};
};

// „I“ unter beiden Integralen
const ILabels: React.FC<{t: number}> = ({t}) => {
  const o = show(t, T.iLabel - 0.15, 0.4) * hide(t, T.einsetzen + 0.9, 0.3);
  if (o <= 0.01) return null;
  return (
    <>
      {[['i0', 'e0', 'c0', 'd0'], ['ji2', 'je3', 'jc3', 'jd2']].map((ids, k) => {
        const s = span(t, ids);
        if (!s) return null;
        const oi = o * show(t, T.iLabel - 0.15 + 0.2 * k, 0.4);
        const up = k === 0;
        return (
          <div key={k} style={{position: 'absolute', left: s.cx, top: up ? s.y - 34 : s.y + 30, transform: `translateX(-50%) translateY(${up ? '-100%' : '0'}) translateY(${(1 - oi) * (up ? -8 : 8)}px)`, opacity: oi, whiteSpace: 'nowrap', textShadow: shadow}}>
            <Tex tex={up ? `\\overbrace{\\hphantom{\\int e^{2x}\\cos x\\,dx}}^{\\Large I}` : `\\underbrace{\\hphantom{\\int e^{2x}\\cos x\\,dx}}_{\\Large I}`} size={FS * SC * 0.92} style={{color: CO}} />
          </div>
        );
      })}
    </>
  );
};

// gestrichelter Bogen vom letzten Integral (unten rechts) zum Ausgangsintegral (oben links), läuft unter der zweiten Zeile entlang
const Arc: React.FC<{t: number}> = ({t}) => {
  const o = hide(t, T.iLabel - 0.15, 0.3);
  const k = easeOutExpo(clamp((t - (T.angef - 0.1)) / 1.1));
  if (k <= 0 || o <= 0.01) return null;
  const a0 = span(t, ['ji2', 'je3', 'jc3', 'jd2']);
  const b0 = span(t, ['i0', 'e0', 'c0', 'd0']);
  if (!a0 || !b0) return null;
  const P0 = [a0.cx, a0.y + 40];
  const P1 = [a0.cx, a0.y + 230];
  const P2 = [-60, a0.y + 150];
  const P3 = [b0.x0 - 14, b0.y + 6];
  const N = 80;
  const pts: string[] = [];
  for (let i = 0; i <= N * k; i++) {
    const u = i / N;
    const v = 1 - u;
    const x = v * v * v * P0[0] + 3 * v * v * u * P1[0] + 3 * v * u * u * P2[0] + u * u * u * P3[0];
    const y = v * v * v * P0[1] + 3 * v * v * u * P1[1] + 3 * v * u * u * P2[1] + u * u * u * P3[1];
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return (
    <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}}>
      <polyline points={pts.join(' ')} fill="none" stroke={CO} strokeWidth={4} strokeDasharray="14 12" strokeLinecap="round" style={{filter: `drop-shadow(0 0 8px ${CO})`}} />
      {k > 0.97 ? <circle cx={P3[0]} cy={P3[1]} r={7} fill={CO} /> : null}
    </svg>
  );
};

// Streichungen: −4I und +4I rechts heben sich auf
const glowText = (c: string) => `0 0 18px ${c}, ${shadow}`;
const Strikes: React.FC<{t: number}> = ({t}) => {
  const items: React.ReactNode[] = [];
  const st = (key: string, ids: string[], when: number, until: number) => {
    const s = span(t, ids);
    if (!s || t < when) return;
    items.push(<Strike key={key} x={s.cx} y={s.y} w={(s.x1 - s.x0) * 0.9} t={t} at={when} o={hide(t, until, 0.3)} />);
  };
  st('r4', ['jm1', 'j2', 'I1'], T.plus4 + 1.25, T.links5 - 0.05);
  // „+ 4I“ auch rechts: klein über dem −4I, beide werden gestrichen
  const r = span(t, ['jm1', 'j2', 'I1']);
  const o = show(t, T.plus4 + 0.15, 0.4) * hide(t, T.links5 - 0.05, 0.3);
  if (r && o > 0.01)
    items.push(
      <div key="p4R" style={{position: 'absolute', left: r.cx, top: r.y - 74, transform: `translate(-50%, -50%) translateY(${(1 - o) * -10}px)`, opacity: o, whiteSpace: 'nowrap', textShadow: glowText(CO)}}>
        <Tex tex={'+\\,4I'} size={44} style={{color: CO}} />
      </div>,
    );
  if (r && t >= T.plus4 + 1.5) items.push(<Strike key="p4Rs" x={r.cx} y={r.y - 74} w={70} t={t} at={T.plus4 + 1.5} o={hide(t, T.links5 - 0.05, 0.3)} />);
  return <>{items}</>;
};

const Stage: React.FC = () => {
  const t = useSec();
  const o = 1 - cardOut(t);
  // Ergebnisrahmen folgt der Ergebniszeile
  const resState = STATES[RES_UP_STATE - 1];
  const up = ease(t, T.probe - 0.1, 0.9);
  const Lr = layoutState(resState, 540, MY, FS);
  let x0 = Infinity;
  let x1 = -Infinity;
  Object.values(Lr.atoms).forEach((p) => {
    x0 = Math.min(x0, p.x - p.w / 2);
    x1 = Math.max(x1, p.x + p.w / 2);
  });
  const by = MY + RES_UP * up;
  const box = show(t, T.res - 0.1, 0.45) * hide(t, T.cta - 0.25, 0.35);
  const glow = bump(t, T.res + 0.05, 1.1);
  return (
    <>
      {box > 0.01 ? (
        <div
          style={{
            position: 'absolute',
            left: (x0 + x1) / 2 - (x1 - x0) / 2 - 30,
            top: by - 78,
            width: x1 - x0 + 60,
            height: 156,
            boxSizing: 'border-box',
            borderRadius: 22,
            border: `2.5px solid rgba(123,234,156,${0.5 + 0.4 * glow})`,
            background: 'rgba(12,30,30,.45)',
            boxShadow: `0 0 ${20 + 50 * glow}px rgba(123,234,156,${0.18 + 0.3 * glow})`,
            opacity: box,
            transform: `scale(${0.96 + 0.04 * box})`,
          }}
        />
      ) : null}
      <Morph t={t} states={STATES} cy={MY} size={FS} o={o} />
    </>
  );
};
/* ---------- Logo, CTA ---------- */

const LogoMark: React.FC = () => {
  const t = useSec();
  const a0 = show(t, 3.2, 0.7);
  if (a0 <= 0) return null;
  const k = prog(t, T.cta + 0.2, 1.0);
  const size = lerp(56, 240, k);
  const cx = lerp(W - MARGIN - 34 - 28, 540, k);
  const cy0 = lerp(336, 680, k);
  const glint = clamp((t - 3.2) / 1.1);
  return (
    <div style={{position: 'absolute', left: cx - size / 2, top: cy0 - size / 2, width: size, height: size, opacity: a0 * lerp(0.85, 1, k)}}>
      <Img src={staticFile('unimathe-logo.webp')} style={{width: size, height: size, borderRadius: size * 0.223, boxShadow: `0 ${10 + 20 * k}px ${30 + 60 * k}px rgba(30,139,219,${0.25 + 0.2 * k})`, display: 'block'}} />
      {glint > 0 && glint < 1 ? (
        <div style={{position: 'absolute', inset: 0, borderRadius: size * 0.223, background: `linear-gradient(115deg, rgba(255,255,255,0) ${glint * 140 - 40}%, rgba(255,255,255,.55) ${glint * 140 - 20}%, rgba(255,255,255,0) ${glint * 140}%)`}} />
      ) : null}
    </div>
  );
};

const Centered: React.FC<{y: number; at: number; size: number; color?: string; weight?: number; children: React.ReactNode}> = ({y: Y, at: at0, size, color = C.txt, weight = 800, children}) => {
  const t = useSec();
  const p = easeOutExpo(clamp((t - at0) / 0.5));
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: Y, textAlign: 'center', fontFamily: F.display, fontWeight: weight, fontSize: size, letterSpacing: weight >= 800 ? '-.035em' : '-.01em', color, opacity: p, transform: `translateY(${(1 - p) * 24}px)`, textShadow: shadow}}>
      {children}
    </div>
  );
};

const FEATURES: [string, number][] = [
  ['Practice exams', T.probekl],
  ['Practice problems', T.uebung],
  ['Explainer videos', T.videos],
];
const Outro: React.FC = () => {
  const t = useSec();
  if (t < T.cta) return null;
  return (
    <AbsoluteFill>
      <Centered y={400} at={T.cta + 0.1} size={46} weight={700} color={C.txt2}>
        For your next math exam
      </Centered>
      <Centered y={826} at={T.unimathe - 0.3} size={104}>
        UniMath
      </Centered>
      <div style={{position: 'absolute', left: 0, right: 0, top: 970, display: 'flex', justifyContent: 'center', gap: 10}}>
        {FEATURES.map(([label, a0]) => {
          const p = springOS(clamp((t - a0) / 0.55));
          if (p <= 0) return null;
          return (
            <div key={label} style={{padding: '9px 16px', borderRadius: 999, border: '2px solid rgba(123,234,156,.55)', background: 'rgba(12,30,30,.5)', fontFamily: F.display, fontWeight: 700, fontSize: 25, color: C.txt, opacity: clamp(p * 1.4), transform: `translateY(${(1 - p) * 16}px) scale(${0.9 + 0.1 * p})`, whiteSpace: 'nowrap'}}>
              <span style={{color: OK, marginRight: 8}}>✓</span>
              {label}
            </div>
          );
        })}
      </div>
      <Centered y={1090} at={T.videos + 0.9} size={44} weight={700} color={C.txt}>
        For <span style={{color: C.blue}}>iOS</span> &amp; <span style={{color: OK}}>Android</span>
      </Centered>
    </AbsoluteFill>
  );
};

/* ---------- Untertitel, Blitz ---------- */

const CUES = SUBTITLES.map(([s0, s1, text], i) => {
  const next = SUBTITLES[i + 1] ? SUBTITLES[i + 1][0] - 0.1 : Infinity;
  return {from: s0 - 0.05, to: Math.min(s1 + 0.3, next), text};
});
const Subtitles: React.FC = () => {
  const t = useSec();
  const c = CUES.find(({from, to}) => t >= from && t < to);
  if (!c) return null;
  const o = clamp((t - c.from) / 0.12) * clamp((c.to - t) / 0.12);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1446, display: 'flex', justifyContent: 'center', opacity: o}}>
      <div style={{maxWidth: 820, padding: '8px 18px', borderRadius: 12, background: 'rgba(7,8,26,.62)', fontFamily: F.body, fontWeight: 500, fontSize: 30, lineHeight: 1.3, color: 'rgba(243,244,251,.88)', textAlign: 'center', textWrap: 'balance'}}>{c.text}</div>
    </div>
  );
};

const Flash: React.FC = () => {
  const t = useSec();
  const fl = Math.max(bump(t, T.angef, 0.45) * 0.9, bump(t, T.res + 0.05, 0.4) * 0.7, bump(t, T.ecos + 0.6, 0.4) * 0.4);
  return fl > 0 ? <AbsoluteFill style={{background: C.txt, opacity: 0.08 * fl}} /> : null;
};

/* ---------- Ton ---------- */

const SFX: [number, string, number][] = [
  [0, 'whoosh', 0.4],
  [0.1, 'click', 0.3],
  [1.35, 'tick', 0.24],
  [T.frage, 'whoosh', 0.28],
  [T.falsch - 0.1, 'buzz', 0.12],
  [T.weg - 0.1, 'accent_small', 0.24],
  [T.e2x, 'tick', 0.2],
  [T.cos, 'tick', 0.2],
  [T.formel, 'click', 0.28],
  [T.uIs, 'tick', 0.22],
  [T.vIs, 'tick', 0.22],
  [T.u2, 'tick', 0.22],
  [T.vSin, 'tick', 0.22],
  [T.eing, 'click', 0.28],
  [T.uv - 0.1, 'whoosh', 0.22],
  [T.minus1 - 0.1, 'whoosh', 0.18],
  [T.int2 + 0.1, 'whoosh', 0.22],
  [T.falsch2 - 0.1, 'buzz', 0.1],
  [T.runde2, 'click', 0.28],
  [T.runde2 + 0.2, 'whoosh', 0.2],
  [T.vSin2 - 0.15, 'tick', 0.22],
  [T.vCos - 0.1, 'tick', 0.22],
  [T.r2uv - 0.2, 'whoosh', 0.22],
  [T.mm - 0.15, 'whoosh', 0.2],
  [T.plus - 0.05, 'collapse', 0.22],
  [T.schau + 0.2, 'rise', 0.22],
  [T.angef - 0.1, 'accent', 0.3],
  [T.angef, 'lock', 0.3],
  [T.iLabel - 0.1, 'tick', 0.22],
  [T.einsetzen + 0.9, 'whoosh', 0.24],
  [T.klammer - 0.1, 'collapse', 0.22],
  [T.plus4 - 0.05, 'tick', 0.22],
  [T.plus4 + 1.25, 'tick', 0.2],
  [T.links5 - 0.05, 'collapse', 0.24],
  [T.teilen + 0.35, 'whoosh', 0.2],
  [T.ausk - 0.05, 'whoosh', 0.22],
  [T.konst - 0.15, 'tick', 0.22],
  [T.res + 0.05, 'lock_hi', 0.42],
  [T.res + 0.05, 'accent', 0.28],
  [T.probe - 0.1, 'whoosh', 0.2],
  [T.sinWeg + 0.9, 'tick', 0.22],
  [T.sinWeg + 1.2, 'tick', 0.22],
  [T.ecos + 0.6, 'accent_small', 0.26],
  [T.cta - 0.1, 'swell', 0.34],
  ...FEATURES.map(([, a0]) => [a0, 'tick', 0.2] as [number, string, number]),
];

/* ---------- Komposition ---------- */

export type PIProps = {music: boolean; voice: boolean; check?: boolean};

// Prüfung: alle Zustände auf Breite und rechten Rand (x < 940) testen
const checkAll = () => {
  const errs: string[] = [];
  const test = (list: MState[], cy: number, size: number, name: string) =>
    list.forEach((st, i) => {
      try {
        const L = layoutState(st, 540, cy, size, true);
        const right = Math.max(...Object.values(L.atoms).map((q) => q.x + q.w / 2));
        const left = Math.min(...Object.values(L.atoms).map((q) => q.x - q.w / 2));
        if (right > 940 || left < 60) errs.push(`${name} ${i} (t=${st.at.toFixed(2)}): Rand ${Math.round(left)}–${Math.round(right)}`);
      } catch (e) {
        errs.push(`${name} ${i} (t=${st.at.toFixed(2)}): ${(e as Error).message}`);
      }
    });
  test(STATES, MY, FS, 'Bühne');
  test(probeStates, PY, PS, 'Probe');
  if (errs.length) throw new Error('BREITE\n' + errs.join('\n'));
};

export const VideoPI: React.FC<PIProps> = ({music, voice, check}) => {
  useTexFonts();
  const ready = useTexReady();
  if (ready && check) checkAll();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Backdrop gx={540} gy={950} strength={0.85} />
      {ready ? (
        <>
          <Ghost />
          <Rule />
          <Stage />
          <Probe />
          <Notes />
          <TaskCard />
          <Chips />
        </>
      ) : null}
      <Outro />
      <LogoMark />
      <Subtitles />
      <Flash />
      <Grain />
      {SFX.map(([t0, name, vol], i) => (
        <Sequence key={`sfx-${i}`} from={sec(Math.max(0, t0))} durationInFrames={sec(3.5)} layout="none">
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol * (voice ? 0.55 : 0.8)} />
        </Sequence>
      ))}
      {music ? <Audio src={staticFile(MUSIC)} volume={voice ? 0.22 : 0.5} /> : null}
      {voice
        ? VOICE_PIECES.map((p, k) => (
            <Sequence key={`v${k}`} from={sec(p.start)} durationInFrames={sec(p.a1 - p.a0)} layout="none">
              <Audio src={staticFile(VOICE)} trimBefore={sec(p.a0)} trimAfter={sec(p.a1)} />
            </Sequence>
          ))
        : null}
    </AbsoluteFill>
  );
};
