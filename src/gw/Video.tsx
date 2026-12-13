// Klausurvideo „Grenzwert √(n² + 6n) − n“ (Mathe 1, Folgen).
// Karte, Chips, Untertitel, Logo und CTA nach src/gq/Video.tsx (Branch video/gruppe-quadrat-klausur);
// eine Rechenzeile (Morph), die sich ruhig umformt, dazu die mitfahrende Zahlengerade (NumberLine.tsx). Mathematik in limit.ts.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import 'katex/dist/katex.min.css';
import {C, MARGIN, W} from '../theme';
import {F, useTexFonts} from '../fonts';
import {bump, clamp, easeInCubic, easeOutExpo, lerp, prog, sec, springOS} from '../math';
import {Backdrop, Grain, Mono, Tex, useSec} from '../ui';
import {MUSIC, SUBTITLES, T, VOICE, VOICE_PIECES} from './timeline';
import {Atom, atomAt, frac, hide, MState, Morph, Node, shadow, show, useTexReady} from './kit';
import {AM, CO, CY, OK, ResultBox, Strike, VI, ease, rowBounds} from './common';
import {NumberLine} from './NumberLine';
import './limit';

const am = (s: string) => `\\textcolor{${AM}}{${s}}`;
const cy = (s: string) => `\\textcolor{${CY}}{${s}}`;
const co = (s: string) => `\\textcolor{${CO}}{${s}}`;
const gr = (s: string) => `\\textcolor{${OK}}{${s}}`;
const RT = '\\sqrt{n^2+6n}';
const TASK = `\\lim\\limits_{n\\to\\infty} \\left( ${am(RT)} - ${cy('n')} \\right)`;

/* ---------- Aufgabenkarte ---------- */

const BOX_HOOK = {top: 600, h: 420};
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
      <div style={{position: 'absolute', left: 34, top: 24, fontFamily: F.mono, fontWeight: 600, fontSize: 24, letterSpacing: '.1em', color: C.eig}}>MATHE 1 · KLAUSUR</div>
      {big > 0.01 ? (
        <>
          <div style={{position: 'absolute', left: 34, top: 92, fontFamily: F.body, fontWeight: 500, fontSize: 38, color: C.txt, opacity: big * show(t, 0.15, 0.4)}}>Berechne den Grenzwert</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 250, display: 'flex', justifyContent: 'center', transform: 'translateY(-50%)', opacity: big * show(t, 0.3, 0.45)}}>
            <Tex tex={TASK} size={66} style={{color: C.txt}} />
          </div>
        </>
      ) : null}
      {small > 0.01 ? (
        <div style={{position: 'absolute', left: 34, right: 34, top: 66, display: 'flex', alignItems: 'center', gap: 18, opacity: small, whiteSpace: 'nowrap'}}>
          <span style={{fontFamily: F.body, fontWeight: 500, fontSize: 32, color: C.txt2}}>Berechne</span>
          <Tex tex={TASK} size={40} style={{color: C.txt}} />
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
  {label: 'unbestimmt', on: T.uu, ok: T.erw},
  {label: 'erweitern', on: T.erw, ok: T.untenK},
  {label: 'ausklammern', on: T.untenK, ok: T.fuerN},
  {label: 'Grenzwert', on: T.fuerN, ok: T.result + 0.3},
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
        const p = springOS(clamp((t - (T.frage + 0.5 + 0.12 * i)) / 0.6));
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

/* ---------- Rechenzeile ---------- */

const FY = 790;
const FS = 56;
const a = (id: string, tex: string, color?: string, extra: Partial<Atom> = {}): Atom => ({id, tex, color, ...extra});
const L = a('L', '\\lim\\limits_{n\\to\\infty}');
type G = Partial<Record<string, number>>;
const base = (g: G = {}, mCol: string = C.txt): Node[] => [L, a('p1', '('), a('R', RT, AM, {glow: g.R ?? 0}), a('m', '-', mCol, {glow: g.m ?? 0}), a('n', 'n', CY, {glow: g.n ?? 0}), a('p2', ')')];
// erweitert: (√ − n) · (√ + n)/(√ + n), der Bruch ist 1
const expanded = (g: G = {}): Node[] => [
  L,
  a('p1', '('),
  a('R', RT, AM, {glow: g.ab ?? 0}),
  a('m', '-'),
  a('n', 'n', CY, {glow: g.ab ?? 0}),
  a('p2', ')'),
  a('dot', '\\cdot', C.txt, {from: 'p2'}),
  frac(
    'F',
    [a('R2', RT, AM, {from: 'R', arc: 40, delay: 0.1, glow: g.top ?? 0}), a('pl', '+', CO, {glow: g.pl ?? 0, from: 'm', arc: 30, delay: 0.15}), a('n2', 'n', CY, {from: 'n', arc: 40, delay: 0.2, glow: g.top ?? 0})],
    [a('R3', RT, AM, {from: 'R', arc: -30, delay: 0.25}), a('pl2', '+', CO, {glow: g.pl ?? 0, from: 'm', arc: -20, delay: 0.3}), a('n3', 'n', CY, {from: 'n', arc: -30, delay: 0.35})],
  ),
];
const DEN0: Node[] = [a('R3', RT, AM), a('pl2', '+', CO), a('n3', 'n', CY)];
const STATES: MState[] = [
  {at: T.frage + 0.25, nodes: base()},
  {at: T.unendl - 0.3, nodes: base({R: 1, n: 1}), dur: 0.5},
  {at: T.abzieh - 0.25, nodes: base({m: 1}, CO), dur: 0.5},
  {at: T.drei - 0.15, nodes: [...base(), a('eq', '='), a('q', '3\\,?', OK, {glow: 0.8})], scale: 0.88, dur: 0.6},
  {at: T.uu - 0.2, nodes: base(), dur: 0.5},
  // erweitern
  {at: T.konj - 0.25, nodes: expanded(), dur: 1.0, scale: 0.77},
  {at: T.plus - 0.1, nodes: expanded({pl: 1}), dur: 0.5, scale: 0.77},
  {at: T.plus + 1.3, nodes: expanded(), dur: 0.5, scale: 0.77},
  {at: T.binA - 0.15, nodes: expanded({ab: 0.8}), dur: 0.5, scale: 0.77},
  {at: T.binMal + 0.1, nodes: expanded({ab: 0.8, top: 0.8}), dur: 0.5, scale: 0.77},
  // Quadrat hebt die Wurzel auf
  {
    at: T.quad + 0.1,
    nodes: [L, frac('F', [a('R', '\\left(\\sqrt{n^2+6n}\\right)^{2}', AM), a('m', '-'), a('n', 'n^2', CY)], DEN0)],
    into: {R2: 'R', n2: 'n'},
    dur: 0.9,
  },
  {
    at: T.quad + 1.25,
    nodes: [L, frac('F', [a('R', 'n^2', AM), a('ap', '+', AM, {from: 'R'}), a('a6', '6n', AM, {from: 'R'}), a('m', '-'), a('n', 'n^2', CY)], DEN0)],
    dur: 0.8,
  },
  {at: T.nurNoch + 0.35, nodes: [L, frac('F', [a('six', '6', VI, {from: 'a6'}), a('nT', 'n', CY, {from: 'a6'})], DEN0)], dur: 0.8},
  // ausklammern
  {at: T.n2aus - 0.1, nodes: [L, frac('F', [a('six', '6', VI), a('nT', 'n', CY)], [a('R3', '\\sqrt{n^2\\left(1+\\frac{6}{n}\\right)}', AM), a('pl2', '+', CO), a('n3', 'n', CY)])], dur: 0.8},
  {
    at: T.istN - 0.15,
    nodes: [L, frac('F', [a('six', '6', VI), a('nT', 'n', CY)], [a('nO', 'n', CY, {from: 'R3', arc: 30}), a('R3', '\\sqrt{1+\\frac{6}{n}}', AM), a('pl2', '+', CO), a('n3', 'n', CY)])],
    dur: 0.9,
  },
  {
    at: T.nenner - 0.1,
    nodes: [L, frac('F', [a('six', '6', VI), a('nT', 'n', CY)], [a('nO', 'n', CY, {glow: 1}), a('R3', '\\sqrt{1+\\frac{6}{n}}', AM), a('pl2', '+', CO), a('n3', 'n', CY, {glow: 1})])],
    dur: 0.5,
  },
  {
    at: T.klammern + 0.25,
    nodes: [
      L,
      frac('F', [a('six', '6', VI), a('nT', 'n', CY)], [a('nO', 'n', CY, {glow: 0.6}), a('bo', '\\big('), a('R3', '\\sqrt{1+\\frac{6}{n}}', AM), a('pl2', '+', CO), a('n3', '1'), a('bc', '\\big)')]),
    ],
    dur: 0.9,
  },
  {at: T.kuerzen - 0.1, nodes: [L, frac('F', [a('six', '6', VI), a('nT', 'n', CY, {glow: 1})], [a('nO', 'n', CY, {glow: 1}), a('bo', '\\big('), a('R3', '\\sqrt{1+\\frac{6}{n}}', AM), a('pl2', '+', CO), a('n3', '1'), a('bc', '\\big)')])], dur: 0.4},
  {at: T.kuerzen + 0.75, nodes: [L, frac('F', [a('six', '6', VI)], [a('R3', '\\sqrt{1+\\frac{6}{n}}', AM), a('pl2', '+', CO), a('n3', '1')])], dur: 0.9},
  // Grenzwert
  {at: T.geht - 0.1, nodes: [L, frac('F', [a('six', '6', VI)], [a('R3', '\\sqrt{1+\\frac{6}{n}}', AM, {glow: 0.8}), a('pl2', '+', CO), a('n3', '1')])], dur: 0.5},
  {at: T.null + 0.15, nodes: [frac('F', [a('six', '6', VI)], [a('R3', '\\sqrt{1+0}', AM), a('pl2', '+', CO), a('n3', '1')])], dur: 0.9},
  {at: T.wurzel1 - 0.05, nodes: [frac('F', [a('six', '6', VI)], [a('R3', '\\sqrt{1}', AM), a('pl2', '+', CO), a('n3', '1')])], dur: 0.6},
  {at: T.wurzel1 + 0.65, nodes: [frac('F', [a('six', '6', VI)], [a('R3', '1', AM), a('pl2', '+', CO), a('n3', '1')])], dur: 0.6},
  {at: T.zwei, nodes: [frac('F', [a('six', '6', VI)], [a('two', '2', C.txt)])], into: {R3: 'two', pl2: 'two', n3: 'two'}, dur: 0.7},
  {at: T.istDrei - 0.05, nodes: [a('three', '3', OK, {glow: 1})], into: {six: 'three', two: 'three'}, dur: 0.8},
  // Ergebnis
  {at: T.result - 0.1, nodes: [...base(), a('eq', '='), a('three', '3', OK, {glow: 0.6})], scale: 0.9, dur: 0.9},
];
const at = (id: string, t: number) => atomAt(STATES, t, id, 540, FY, FS);

// Zeile, deren Teile nacheinander erscheinen (gleiche Breite durch \phantom)
const Reveal: React.FC<{y: number; size: number; parts: [string, number][]; from: number; to: number; color?: string}> = ({y, size, parts, from, to, color = C.txt}) => {
  const t = useSec();
  const o = show(t, from, 0.4) * hide(t, to, 0.35);
  if (o <= 0.01) return null;
  return (
    <>
      {parts.map(([tex, at0], i) => {
        const po = show(t, at0, 0.4);
        if (po <= 0.01) return null;
        const full = parts.map(([p], j) => (j === i ? `{${p}}` : `\\phantom{${p}}`)).join('');
        return (
          <div key={i} style={{position: 'absolute', left: 540, top: y, transform: `translate(-50%, -50%) translateY(${(1 - po) * 8}px)`, opacity: o * po, whiteSpace: 'nowrap'}}>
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

// „→ ∞“ unter den beiden Termen im Hook
const ToInf: React.FC = () => {
  const t = useSec();
  const o = show(t, T.unendl - 0.2, 0.5) * hide(t, T.unsere - 0.2, 0.4);
  if (o <= 0.01) return null;
  return (
    <>
      {(['R', 'n'] as const).map((id, i) => {
        const p = at(id, t);
        if (!p) return null;
        const oi = o * show(t, T.unendl - 0.2 + 0.25 * i, 0.5);
        return (
          <div key={id} style={{position: 'absolute', left: p.x, top: FY + 82, transform: `translate(-50%, -50%) translateY(${(1 - oi) * -14}px)`, opacity: oi, whiteSpace: 'nowrap', textShadow: shadow}}>
            <Tex tex={'\\downarrow\\;\\infty'} size={44} style={{color: id === 'R' ? AM : CY}} />
          </div>
        );
      })}
    </>
  );
};

// „= 1“ unter dem Erweiterungsbruch
const IsOne: React.FC = () => {
  const t = useSec();
  const o = show(t, T.eins - 0.15, 0.4) * hide(t, T.quad, 0.3);
  const r = at('R3', t);
  const q = at('n3', t);
  if (o <= 0.01 || !r || !q) return null;
  const x = (r.x - r.w / 2 + q.x + q.w / 2) / 2;
  return (
    <div style={{position: 'absolute', left: x, top: r.y + 18, transform: `translateX(-50%) translateY(${(1 - o) * 8}px)`, opacity: o, whiteSpace: 'nowrap', textShadow: shadow}}>
      <Tex tex={'\\underbrace{\\hphantom{\\sqrt{n^2+6n}+n}}_{\\textstyle =\\,1}'} size={FS * 0.77 * 0.9} style={{color: OK}} />
    </div>
  );
};

const NY = 1040; // erste Notizzeile unter der Rechnung
const NY2 = 1140;

const Notes: React.FC = () => {
  const t = useSec();
  return (
    <>
      <ToInf />
      {/* ∞ − ∞ */}
      <Reveal y={NY + 40} size={64} from={T.uu} to={T.unsere - 0.2} parts={[[`${am('\\infty')} - ${cy('\\infty')}`, T.uu], ['\\;=\\;?', T.uu + 0.9]]} />
      <Text y={NY + 112} from={T.unbest} to={T.unsere - 0.2} color={CO}>
        unbestimmter Ausdruck
      </Text>
      <Reveal y={NY + 210} size={46} from={T.bsp1} to={T.unsere - 0.2} parts={[['(n+5) - n', T.bsp1], ['\\;=\\; 5', T.bsp1b + 0.15], [`\\;\\to\\; ${gr('5')}`, T.bsp1c]]} />
      <Reveal y={NY + 300} size={46} from={T.bsp2} to={T.unsere - 0.2} parts={[['n^2 - n', T.bsp2], ['\\;=\\; n(n-1)', T.bsp2 + 0.9], [`\\;\\to\\; ${co('\\infty')}`, T.bsp2b]]} />
      <IsOne />
      {/* dritte binomische Formel */}
      <Reveal y={NY} size={50} from={T.binA - 0.1} to={T.untenK - 0.2} parts={[[`(${am('a')} - ${cy('b')})(${am('a')} ${co('+')} ${cy('b')})`, T.binA - 0.1], [`\\;=\\; ${am('a')}^2 - ${cy('b')}^2`, T.binB]]} />
      <Reveal y={NY2} size={40} from={T.binB + 1.1} to={T.untenK - 0.2} parts={[[`${am('a')} = ${am(RT)}`, T.binB + 1.1], [`,\\qquad ${cy('b')} = ${cy('n')}`, T.binB + 1.5]]} />
      {/* ausklammern */}
      <Reveal y={NY + 10} size={46} from={T.untenK + 0.3} to={T.wurzelN - 0.1} parts={[['n^2+6n', T.untenK + 0.3], ['\\;=\\; n^2\\left(1+\\frac{6}{n}\\right)', T.untenK + 1.2]]} />
      <Reveal y={NY + 10} size={46} from={T.wurzelN + 0.1} to={T.fuerN - 0.2} parts={[['\\sqrt{n^2} = n', T.wurzelN + 0.1], ['\\quad (n > 0)', T.istN + 0.3]]} />
      {/* Grenzwert */}
      <Reveal y={NY + 10} size={48} from={T.fuerN + 0.2} to={T.result - 0.25} parts={[['n \\to \\infty:\\quad \\frac{6}{n}', T.fuerN + 0.2], [`\\;\\to\\; ${gr('0')}`, T.null - 0.1]]} />
      {/* kein Zufall */}
      <Reveal y={NY + 20} size={48} from={T.nPlus3 - 0.1} to={T.cta - 0.2} parts={[['(n+3)^2', T.nPlus3 - 0.1], [`\\;=\\; ${am('n^2+6n')}`, T.istN2], [`\\;${co('+\\,9')}`, T.plus9]]} />
      <Reveal y={NY2 + 40} size={40} from={T.fehlt} to={T.cta - 0.2} parts={[[`${am(RT)} = \\sqrt{(n+3)^2 ${co('-\\,9')}}`, T.fehlt], [`\\;\\approx\\; ${gr('n+3')}`, T.fehltNeun + 0.5]]} />
      <Strikes t={t} />
    </>
  );
};

// Streichungen: n² gegen n², dann n gegen n
const Strikes: React.FC<{t: number}> = ({t}) => {
  const items: React.ReactNode[] = [];
  const s = (id: string, when: number, until: number) => {
    const p = at(id, t);
    if (!p || t < when) return;
    items.push(<Strike key={id} x={p.x} y={p.y} w={p.w * 0.85} t={t} at={when} o={hide(t, until, 0.3)} />);
  };
  s('R', T.n2 + 1.5, T.nurNoch + 0.35);
  s('n', T.n2 + 1.9, T.nurNoch + 0.35);
  s('nT', T.kuerzen + 0.05, T.kuerzen + 0.75);
  s('nO', T.kuerzen + 0.3, T.kuerzen + 0.75);
  return <>{items}</>;
};

const Formula: React.FC = () => {
  const t = useSec();
  const o = 1 - cardOut(t);
  const box = show(t, T.result + 0.75, 0.45) * hide(t, T.cta - 0.25, 0.35);
  const rb = rowBounds(STATES[STATES.length - 1], 540, FY, FS);
  return (
    <>
      <ResultBox cx={rb.cx} cy={FY} w={rb.w + 56} h={128} o={box} glow={bump(t, T.result + 0.9, 1.1)} />
      <Morph t={t} states={STATES} cy={FY} size={FS} o={o} />
    </>
  );
};

/* ---------- Logo, CTA ---------- */

const LogoMark: React.FC = () => {
  const t = useSec();
  const a0 = show(t, 3.2, 0.7);
  if (a0 <= 0) return null;
  const k = prog(t, T.cta, 0.9);
  const size = lerp(56, 248, k);
  const cx = lerp(W - MARGIN - 34 - 28, 540, k);
  const cy0 = lerp(336, 680, k);
  const glint = clamp((t - 3.2) / 1.1);
  return (
    <div style={{position: 'absolute', left: cx - size / 2, top: cy0 - size / 2, width: size, height: size, opacity: a0 * lerp(0.85, 1, k)}}>
      <Img src={staticFile('unimathe-logo.webp')} style={{width: size, height: size, borderRadius: size * 0.223, boxShadow: `0 ${10 + 20 * k}px ${30 + 60 * k}px rgba(30,139,219,${0.25 + 0.2 * k})`, display: 'block'}} />
      {glint > 0 && glint < 1 ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: size * 0.223,
            background: `linear-gradient(115deg, rgba(255,255,255,0) ${glint * 140 - 40}%, rgba(255,255,255,.55) ${glint * 140 - 20}%, rgba(255,255,255,0) ${glint * 140}%)`,
          }}
        />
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

const SearchPill: React.FC = () => {
  const t = useSec();
  const p = springOS(clamp((t - (T.such - 0.1)) / 0.6));
  if (p <= 0) return null;
  const word = 'UniMathe';
  const n = Math.max(0, Math.min(word.length, Math.floor((t - T.tippt) / 0.075) + 1));
  const caret = Math.floor(t * 2.2) % 2 === 0 || n < word.length;
  return (
    <div
      style={{
        position: 'absolute',
        left: 540 - 300,
        top: 1200,
        width: 600,
        height: 100,
        borderRadius: 999,
        background: 'rgba(243,244,251,.96)',
        display: 'flex',
        alignItems: 'center',
        gap: 22,
        padding: '0 36px',
        boxSizing: 'border-box',
        opacity: clamp(p * 1.4),
        transform: `scale(${0.85 + 0.15 * p})`,
        boxShadow: '0 20px 70px rgba(30,139,219,.35)',
      }}
    >
      <svg width={40} height={40} viewBox="0 0 40 40">
        <circle cx={17} cy={17} r={11} fill="none" stroke={C.bg} strokeWidth={4} />
        <line x1={25} y1={25} x2={35} y2={35} stroke={C.bg} strokeWidth={4} strokeLinecap="round" />
      </svg>
      <span style={{fontFamily: F.display, fontWeight: 700, fontSize: 48, color: C.bg}}>
        {t >= T.tippt ? word.slice(0, n) : ''}
        <span style={{opacity: caret ? 1 : 0, color: C.blue, fontWeight: 400}}>|</span>
      </span>
    </div>
  );
};

const FEATURES: [string, number][] = [
  ['Klausuraufgaben', T.findest + 0.9],
  ['ausführliche Lösungen', T.loesungen - 0.4],
  ['Erklärvideos', T.loesungen + 1.0],
];
const Outro: React.FC = () => {
  const t = useSec();
  if (t < T.cta) return null;
  return (
    <AbsoluteFill>
      <Centered y={390} at={T.cta + 0.05} size={52} weight={700}>
        Du schreibst bald Mathe 1?
      </Centered>
      <Centered y={826} at={T.cta + 0.45} size={104}>
        UniMathe
      </Centered>
      <div style={{position: 'absolute', left: 0, right: 0, top: 966, display: 'flex', justifyContent: 'center', gap: 10}}>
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
      <Mono x={540} y={1150} at={T.such - 0.2} anchor="center" color={C.txt2}>
        Im App Store suchen
      </Mono>
      <SearchPill />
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
      <div style={{maxWidth: 820, padding: '8px 18px', borderRadius: 12, background: 'rgba(7,8,26,.62)', fontFamily: F.body, fontWeight: 500, fontSize: 30, lineHeight: 1.3, color: 'rgba(243,244,251,.88)', textAlign: 'center'}}>{c.text}</div>
    </div>
  );
};

const Flash: React.FC = () => {
  const t = useSec();
  const fl = Math.max(bump(t, T.istDrei + 0.1, 0.4) * 0.5, bump(t, T.result + 0.85, 0.4) * 0.7);
  return fl > 0 ? <AbsoluteFill style={{background: C.txt, opacity: 0.08 * fl}} /> : null;
};

/* ---------- Ton ---------- */

const SFX: [number, string, number][] = [
  [0, 'whoosh', 0.4],
  [0.1, 'click', 0.3],
  [T.frage, 'whoosh', 0.28],
  [T.unendl - 0.15, 'tick', 0.22],
  [T.unendl + 0.1, 'tick', 0.22],
  [T.drei - 0.1, 'accent', 0.24],
  [T.uu, 'click', 0.28],
  [T.unbest, 'tick', 0.2],
  [T.bsp1c, 'tick', 0.2],
  [T.bsp2b, 'tick', 0.2],
  [T.unsere + 0.1, 'whoosh', 0.22],
  [T.n10 - 0.1, 'whoosh', 0.22],
  [T.n100 - 0.05, 'whoosh', 0.22],
  [T.n1000 - 0.05, 'whoosh', 0.22],
  [T.schleicht + 0.15, 'rise', 0.2],
  [T.an3 + 0.1, 'accent_small', 0.24],
  [T.erw, 'click', 0.28],
  [T.konj - 0.2, 'whoosh', 0.24],
  [T.eins, 'tick', 0.22],
  [T.binB + 0.1, 'tick', 0.22],
  [T.quad + 0.1, 'whoosh', 0.22],
  [T.quad + 1.25, 'accent_small', 0.22],
  [T.n2 + 1.5, 'tick', 0.22],
  [T.n2 + 1.9, 'tick', 0.22],
  [T.nurNoch + 0.35, 'collapse', 0.24],
  [T.untenK, 'click', 0.28],
  [T.n2aus - 0.1, 'whoosh', 0.2],
  [T.istN - 0.15, 'whoosh', 0.22],
  [T.kuerzen + 0.05, 'tick', 0.22],
  [T.kuerzen + 0.3, 'tick', 0.22],
  [T.kuerzen + 0.75, 'collapse', 0.24],
  [T.fuerN, 'click', 0.28],
  [T.null + 0.15, 'whoosh', 0.2],
  [T.zwei, 'whoosh', 0.2],
  [T.istDrei, 'accent', 0.26],
  [T.result + 0.85, 'lock_hi', 0.42],
  [T.result + 0.85, 'accent', 0.28],
  [T.plus9, 'tick', 0.22],
  [T.cta - 0.1, 'swell', 0.34],
  ...FEATURES.map(([, a0]) => [a0, 'tick', 0.2] as [number, string, number]),
  ...Array.from({length: 8}, (_, i) => [T.tippt + i * 0.075, 'tick', 0.18] as [number, string, number]),
];

/* ---------- Komposition ---------- */

export type GWProps = {music: boolean; voice: boolean};

export const VideoGW: React.FC<GWProps> = ({music, voice}) => {
  useTexFonts();
  const ready = useTexReady();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Backdrop gx={540} gy={950} strength={0.85} />
      {ready ? (
        <>
          <NumberLine />
          <Formula />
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
