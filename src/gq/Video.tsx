// Klausurvideo „Gruppentheorie: Symmetrien eines Quadrats und Untergruppen“.
// Aufgabenkarte, Fortschritts-Chips, Zusammenfassung und CTA nach src/aeq/Video.tsx (Branch video/aequivalenzrelation-klausur).
// Bühne (Quadrat, Kacheln, S₄-Raster) in Stage.tsx, Mathematik in group.ts (mit Assertions).
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import 'katex/dist/katex.min.css';
import {C, MARGIN, W} from '../theme';
import {F, useTexFonts} from '../fonts';
import {bump, clamp, easeInCubic, easeOutExpo, lerp, prog, sec, springOS} from '../math';
import {Backdrop, Grain, Mono, Tex, useSec} from '../ui';
import {E, MUSIC, SUBTITLES, T, VOICE, VOICE_PIECES} from './timeline';
import {hide, shadow, show, useTexReady} from './kit';
import {OK, RED, ResultBox, ease} from './common';
import {BigSquare, CORNER_COL, S4Grid, StartSquare, Tiles, twoRow} from './Stage';
import {COUNTER} from './group';

/* ---------- Aufgabenkarte ---------- */

const BOX_HOOK = {top: 560, h: 600};
const BOX_SMALL = {top: 300, h: 196};
const compactK = (t: number) => ease(t, T.frage - 0.15, 0.95);
const cardOut = (t: number) => easeInCubic(clamp((t - (T.cta - 0.2)) / 0.5));

const S4T = <Tex tex={'S_4'} size={36} style={{color: C.txt}} />;
const INTRO: React.ReactNode = (
  <>
    Die Ecken eines Quadrats sind gegen den Uhrzeigersinn mit 1 bis 4 nummeriert. Jede Drehung um ein Vielfaches von 90° ist ein Element der Permutationsgruppe {S4T}.
  </>
);
const TASKS: React.ReactNode[] = [
  <>
    a) Bilden die Drehungen mit der Komposition <Tex tex={'\\circ'} size={36} style={{color: C.txt}} /> eine Untergruppe von {S4T}?
  </>,
  <>b) Dazu kommen die Spiegelungen an den beiden Mittelsenkrechten. Bilden diese sechs Abbildungen eine Untergruppe?</>,
];
const TASK_TOP = [848, 972];

const TaskCard: React.FC = () => {
  const t = useSec();
  const appear = springOS(clamp((t + 0.05) / 0.55));
  const gone = cardOut(t);
  if (gone >= 1) return null;
  const k = compactK(t);
  const top = lerp(BOX_HOOK.top, BOX_SMALL.top, k);
  const h = lerp(BOX_HOOK.h, BOX_SMALL.h, k);
  const o = clamp(appear * 1.4) * (1 - gone);
  const body = 1 - clamp(k * 2.2);
  const small = clamp(k * 2 - 1);
  return (
    <>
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
        {small > 0.01 ? (
          <div style={{position: 'absolute', left: 34, right: 34, top: 74, fontFamily: F.body, fontWeight: 500, fontSize: 31, lineHeight: 1.36, color: C.txt, opacity: small}}>
            Quadrat, Ecken 1–4 gegen den Uhrzeigersinn
            <br />
            <span style={{color: C.txt2}}>
              Drehungen und Spiegelungen in <Tex tex={'S_4'} size={32} style={{color: C.txt2}} />, Verknüpfung <Tex tex={'\\circ'} size={32} style={{color: C.txt2}} />
            </span>
          </div>
        ) : null}
      </div>
      {body > 0.01 ? (
        <div style={{position: 'absolute', left: MARGIN + 36, top: 628, width: 864, fontFamily: F.body, fontWeight: 500, fontSize: 34, lineHeight: 1.3, color: C.txt, opacity: o * body * show(t, 0.15, 0.4), textShadow: shadow}}>
          {INTRO}
        </div>
      ) : null}
      {TASKS.map((txt, i) => {
        const fly = ease(t, T.frage - 0.1 + 0.1 * i, 0.7);
        if (fly >= 1) return null;
        const c = chipCenter2(i);
        const x = lerp(MARGIN + 36, c[0] - 150, fly);
        const y = lerp(TASK_TOP[i], c[1] - 20, fly);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: 864,
              transform: `scale(${lerp(1, 0.45, fly)})`,
              transformOrigin: 'left top',
              opacity: o * show(t, 0.3 + 0.15 * i, 0.4) * (1 - easeInCubic(fly)),
              fontFamily: F.body,
              fontWeight: 500,
              fontSize: 34,
              lineHeight: 1.3,
              color: C.txt,
              textShadow: shadow,
            }}
          >
            {txt}
          </div>
        );
      })}
    </>
  );
};

/* ---------- Chips ---------- */

const CHIP_Y = 520;
const CHIP_H = 60;
type Rect = {x: number; w: number};
const TWO: Rect[] = [
  {x: MARGIN, w: 456},
  {x: W - MARGIN - 456, w: 456},
];
const FOUR: Rect[] = [0, 1, 2, 3].map((i) => ({x: MARGIN + i * 237, w: 225}));
const chipCenter2 = (i: number): [number, number] => [TWO[i].x + TWO[i].w / 2, CHIP_Y + CHIP_H / 2];
const mixRect = (p: Rect, q: Rect, k: number): Rect => ({x: lerp(p.x, q.x, k), w: lerp(p.w, q.w, k)});

type ChipState = 'idle' | 'active' | 'ok' | 'fail' | 'skip';
const Chip: React.FC<{r: Rect; o: number; st: ChipState; pulse: number; mark: string; label: React.ReactNode; okText?: string; small?: boolean}> = ({r, o, st, pulse, mark, label, okText, small}) => {
  if (o <= 0.01) return null;
  const border = st === 'ok' ? OK : st === 'fail' ? RED : st === 'active' ? C.eig : 'rgba(255,255,255,.22)';
  const tint = st === 'active' ? 'rgba(255,194,71,.10)' : st === 'ok' ? 'rgba(123,234,156,.08)' : st === 'fail' ? 'rgba(255,92,92,.10)' : 'rgba(255,255,255,0)';
  const glowCol = st === 'fail' ? '255,92,92' : st === 'ok' ? '123,234,156' : '255,194,71';
  const markTxt = small ? (st === 'ok' ? '✓' : st === 'fail' ? '✗' : st === 'skip' ? '–' : mark) : st === 'fail' ? '✗' : mark;
  const dim = st === 'idle' || st === 'skip';
  return (
    <div
      style={{
        position: 'absolute',
        left: r.x,
        top: CHIP_Y,
        width: r.w,
        height: CHIP_H,
        boxSizing: 'border-box',
        borderRadius: 18,
        border: `2.5px ${st === 'skip' ? 'dashed' : 'solid'} ${border}`,
        background: `linear-gradient(${tint}, ${tint}), rgba(10,11,32,.94)`,
        boxShadow: st === 'active' ? '0 0 30px rgba(255,194,71,.25)' : pulse > 0.02 ? `0 0 ${30 * pulse}px rgba(${glowCol},${0.45 * pulse})` : undefined,
        display: 'flex',
        alignItems: 'center',
        gap: small ? 9 : 12,
        paddingLeft: small ? 10 : 14,
        opacity: o * (st === 'skip' ? 0.6 : 1),
        transform: `scale(${1 + 0.06 * pulse})`,
        overflow: 'hidden',
        whiteSpace: 'nowrap',
      }}
    >
      <span
        style={{
          flex: '0 0 auto',
          width: small ? 30 : 32,
          height: small ? 30 : 32,
          borderRadius: 16,
          border: `2px solid ${dim ? C.txt2 : border}`,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: markTxt.length === 1 && /[✓✗–]/.test(markTxt) ? F.display : F.mono,
          fontWeight: 700,
          fontSize: small ? 18 : 19,
          color: dim ? C.txt2 : border,
        }}
      >
        {markTxt}
      </span>
      <span style={{fontFamily: F.display, fontWeight: 700, fontSize: small ? 23 : 27, color: st === 'fail' && !small ? RED : dim ? C.txt2 : C.txt}}>{label}</span>
      {okText && (st === 'ok' || st === 'fail') ? <span style={{marginLeft: 'auto', marginRight: 14, fontFamily: F.display, fontWeight: 800, fontSize: 26, color: st === 'ok' ? OK : RED}}>{okText}</span> : null}
    </div>
  );
};

const PROPS = ['abgeschlossen', 'assoziativ', 'neutral', 'invers'];
const B_MERGE = E(46) + 0.3;

const Chips: React.FC = () => {
  const t = useSec();
  const out = 1 - cardOut(t);
  if (out <= 0) return null;
  const splitA = ease(t, T.ug + 0.1, 0.7) * (1 - ease(t, T.aOk + 0.05, 0.7));
  const splitB = ease(t, T.teilB + 0.15, 0.7) * (1 - ease(t, B_MERGE, 0.7));
  const items: React.ReactNode[] = [];
  // a: Drehungen
  {
    const p = springOS(clamp((t - (T.q1 + 0.2)) / 0.6));
    const st: ChipState = t >= T.aOk + 0.3 ? 'ok' : t >= T.teilA ? 'active' : 'idle';
    const pulse = Math.max(bump(t, T.q1 + 0.4, 0.7), bump(t, T.aOk + 0.3, 0.8));
    const r = {x: TWO[0].x - 560 * splitB, w: TWO[0].w};
    items.push(<Chip key="a" r={r} o={clamp(p * 1.4) * out * (1 - clamp(splitA * 3)) * (1 - splitB)} st={st} pulse={pulse} mark="a" label="Drehungen" okText="Untergruppe ✓" />);
  }
  // b: mit Spiegelungen
  {
    const p = springOS(clamp((t - (T.q2 + 0.2)) / 0.6));
    const st: ChipState = t >= B_MERGE + 0.3 ? 'fail' : t >= T.teilB ? 'active' : 'idle';
    const pulse = Math.max(bump(t, T.q2 + 0.4, 0.7), bump(t, T.teilB, 0.6), bump(t, B_MERGE + 0.3, 0.8));
    const r = {x: TWO[1].x + 520 * splitA, w: TWO[1].w};
    items.push(<Chip key="b" r={r} o={clamp(p * 1.4) * out * (1 - splitA) * (1 - clamp(splitB * 3))} st={st} pulse={pulse} mark="b" label={st === 'fail' ? 'keine Untergruppe' : '+ 2 Spiegelungen'} okText={st === 'fail' ? '' : undefined} />);
  }
  // Eigenschaften Teil a
  if (splitA > 0.01) {
    const tA: [number, number][] = [
      [T.abg, T.abgOk],
      [T.assoz, T.assozOk],
      [T.neutral, T.neutralOk],
      [T.inverse, T.invOk],
    ];
    tA.forEach(([on, ok], i) => {
      const st: ChipState = t >= ok ? 'ok' : t >= on ? 'active' : 'idle';
      const pulse = Math.max(bump(t, T.ug + 0.6 + 0.25 * i, 0.6), bump(t, on, 0.5), bump(t, ok, 0.6));
      items.push(<Chip key={`a${i}`} r={mixRect(TWO[0], FOUR[i], splitA)} o={clamp(splitA * 3 - 0.3) * out} st={st} pulse={pulse} mark={`${i + 1}`} label={PROPS[i]} small />);
    });
  }
  // Eigenschaften Teil b
  if (splitB > 0.01) {
    PROPS.forEach((name, i) => {
      let st: ChipState = 'idle';
      if (i === 0) st = t >= T.verletzt ? 'fail' : t >= T.bRot ? 'active' : 'idle';
      else if (t >= T.daAlle + 0.6) st = 'skip';
      const pulse = i === 0 ? Math.max(bump(t, T.bRot, 0.5), bump(t, T.verletzt, 0.8)) : bump(t, T.daAlle + 0.6 + 0.2 * i, 0.6);
      items.push(<Chip key={`b${i}`} r={mixRect(TWO[1], FOUR[i], splitB)} o={clamp(splitB * 3 - 0.3) * out} st={st} pulse={pulse} mark={`${i + 1}`} label={name} small />);
    });
  }
  return <>{items}</>;
};

/* ---------- Formelzeilen ---------- */

// Zeile aus Teilen, die nacheinander erscheinen; jede Ebene zeigt einen Teil, die anderen als \phantom (gleiche Breite, kein Springen)
const Reveal: React.FC<{y: number; size: number; parts: [string, number][]; from: number; to: number; color?: string}> = ({y, size, parts, from, to, color = C.txt}) => {
  const t = useSec();
  const o = show(t, from, 0.4) * hide(t, to, 0.35);
  if (o <= 0.01) return null;
  return (
    <>
      {parts.map(([tex, at], i) => {
        const po = show(t, at, 0.4);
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

const Line: React.FC<{y: number; size: number; tex: string; from: number; to: number; color?: string}> = ({y, size, tex, from, to, color = C.txt}) => {
  const t = useSec();
  const o = show(t, from, 0.4) * hide(t, to, 0.35);
  if (o <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 540, top: y, transform: `translate(-50%, -50%) translateY(${(1 - o) * 8}px)`, opacity: o, whiteSpace: 'nowrap', textShadow: shadow}}>
      <Tex tex={tex} size={size} style={{color}} />
    </div>
  );
};

// erst ausgeführt = amber (wie τ), danach = cyan (wie σ)
const am = (s: string) => `\\textcolor{${C.eig}}{${s}}`;
const cy = (s: string) => `\\textcolor{${C.cyan}}{${s}}`;
const red = (s: string) => `\\textcolor{${RED}}{${s}}`;
const D90 = [2, 3, 4, 1];

// Zweizeilenform von d₉₀, Spalte für Spalte (unten erscheint, wo die Ecke landet)
const permD90 = (n: number) => {
  const bot = D90.map((v, i) => (i < n ? `\\textcolor{${CORNER_COL[i]}}{${v}}` : `\\phantom{${v}}`));
  const top = [1, 2, 3, 4].map((v, i) => `\\textcolor{${CORNER_COL[i]}}{${v}}`);
  return `d_{90} = \\begin{pmatrix} ${top.join(' & ')} \\\\ ${bot.join(' & ')} \\end{pmatrix}`;
};
const PermD90: React.FC = () => {
  const t = useSec();
  const o = show(t, T.e1 - 0.2, 0.4) * hide(t, T.s4 - 0.2, 0.35);
  if (o <= 0.01) return null;
  const n = [T.e1 + 0.5, T.e2 + 0.3, T.e3 + 0.3, T.e4 + 0.3].filter((a) => t >= a).length;
  return (
    <div style={{position: 'absolute', left: 540, top: 1282, transform: 'translate(-50%, -50%)', opacity: o, whiteSpace: 'nowrap'}}>
      <Tex tex={permD90(n)} size={50} style={{color: C.txt}} />
    </div>
  );
};

// σ ∘ τ mit Leserichtung von rechts nach links
const Compose: React.FC = () => {
  const t = useSec();
  const o = show(t, T.verkn + 0.3, 0.4) * hide(t, T.teilA - 0.3, 0.4);
  if (o <= 0.01) return null;
  const Y = 1240;
  const xs = 430;
  const xt = 650;
  const k = easeOutExpo(clamp((t - T.erst) / 0.9));
  const l1 = show(t, T.erst, 0.4);
  const l2 = show(t, T.dannS, 0.4);
  const sym = (tex: string, x: number, color: string, g: number) => (
    <div style={{position: 'absolute', left: x, top: Y, transform: 'translate(-50%, -50%)', whiteSpace: 'nowrap', textShadow: g > 0.02 ? `0 0 ${12 + 26 * g}px ${color}` : shadow}}>
      <Tex tex={tex} size={84} style={{color}} />
    </div>
  );
  // Pfeil oberhalb: von τ nach σ
  const n = 40;
  let d = '';
  for (let j = 0; j <= n * k; j++) {
    const u = j / n;
    const x = lerp(xt, xs, u);
    const y = Y - 78 - 46 * Math.sin(Math.PI * u);
    d += `${j ? 'L' : 'M'}${x},${y}`;
  }
  const ex = lerp(xt, xs, k);
  const ey = Y - 78 - 46 * Math.sin(Math.PI * k);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      {sym('\\sigma', xs, C.cyan, bump(t, T.dannS, 0.9))}
      {sym('\\circ', 540, C.txt, 0)}
      {sym('\\tau', xt, C.eig, bump(t, T.erst, 0.9))}
      <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {k > 0.02 ? (
          <>
            <path d={d} fill="none" stroke={C.txt} strokeWidth={4} strokeLinecap="round" />
            <polygon points={`${ex - 14},${ey} ${ex + 6},${ey - 10} ${ex + 6},${ey + 10}`} fill={C.txt} opacity={k > 0.9 ? 1 : 0} />
          </>
        ) : null}
      </svg>
      <div style={{position: 'absolute', left: xt, top: Y + 92, transform: 'translate(-50%, -50%)', opacity: l1, fontFamily: F.display, fontWeight: 700, fontSize: 32, color: C.eig, whiteSpace: 'nowrap', textShadow: shadow}}>
        1. erst
      </div>
      <div style={{position: 'absolute', left: xs, top: Y + 92, transform: 'translate(-50%, -50%)', opacity: l2, fontFamily: F.display, fontWeight: 700, fontSize: 32, color: C.cyan, whiteSpace: 'nowrap', textShadow: shadow}}>
        2. dann
      </div>
    </div>
  );
};

const PermLabel: React.FC = () => {
  const t = useSec();
  const o = show(t, T.perm + 0.3, 0.4) * hide(t, T.s4 - 0.2, 0.35);
  if (o <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 540, top: 1392, transform: 'translate(-50%, -50%)', opacity: o, whiteSpace: 'nowrap', fontFamily: F.display, fontWeight: 700, fontSize: 34, color: C.txt, textShadow: shadow}}>
      Permutation von <Tex tex={'\\{1, 2, 3, 4\\}'} size={38} style={{color: C.txt}} />
    </div>
  );
};

const FY = 1338; // Formelzeile in Teil a und b (unter den Kacheln)
const ROTSET = '\\{d_0,\\ d_{90},\\ d_{180},\\ d_{270}\\}';
const SIXSET = '\\{d_0,\\ d_{90},\\ d_{180},\\ d_{270},\\ s_v,\\ s_h\\}';
const counterPm = twoRow([1, 2, 3, 4], COUNTER, true);

const Formulas: React.FC = () => {
  const t = useSec();
  const okBox = show(t, T.aOk - 0.05, 0.45) * hide(t, T.teilB - 0.2, 0.35);
  return (
    <>
      <PermD90 />
      <PermLabel />
      <Compose />
      {/* Teil a */}
      <Line y={FY} size={48} tex={`${ROTSET} \\subseteq S_4`} from={T.dlist + 0.3} to={T.dann180} />
      <Reveal y={FY} size={56} from={T.dann180 + 0.05} to={T.allg - 0.15} parts={[[`${cy('d_{180}')} \\circ ${am('d_{90}')}`, T.dann180 + 0.05], ['\\;=\\; d_{270}', T.zusammen + 0.5]]} />
      <Reveal y={FY} size={52} from={T.allg + 1.6} to={T.volle + 0.1} parts={[['180^\\circ + 270^\\circ', T.allg + 1.6], ['\\;=\\; 450^\\circ', T.allg + 3.3]]} />
      <Reveal y={FY} size={52} from={T.volle + 0.35} to={T.bleibt + 0.1} parts={[['450^\\circ - 360^\\circ', T.volle + 0.35], ['\\;=\\; 90^\\circ', T.volle + 0.9]]} />
      <Line y={FY} size={50} tex={'d_\\alpha \\circ d_\\beta = d_{(\\alpha+\\beta) \\bmod 360^\\circ}'} from={T.bleibt + 0.35} to={T.assoz - 0.2} />
      <Line y={FY - 4} size={48} tex={'(\\sigma \\circ \\tau) \\circ \\rho = \\sigma \\circ (\\tau \\circ \\rho)'} from={T.assoz + 0.3} to={T.neutral - 0.2} />
      <Line y={FY + 58} size={30} color={C.txt2} tex={'\\text{gilt in ganz } S_4 \\;\\Rightarrow\\; \\text{auch in jeder Teilmenge}'} from={T.erbt + 0.1} to={T.neutral - 0.2} />
      <Line y={FY + 12} size={38} tex={`d_0 = ${twoRow([1, 2, 3, 4], [1, 2, 3, 4], true)}`} from={T.neutral + 0.3} to={T.inverse - 0.2} />
      <Reveal y={FY} size={56} from={T.inv90 + 0.1} to={T.inv180 - 0.15} parts={[[`${cy('d_{270}')} \\circ `, T.inv270], [am('d_{90}'), T.inv90 + 0.1], ['\\;=\\; d_0', T.inv270 + 2.0]]} />
      <Reveal y={FY} size={56} from={T.inv180 + 0.1} to={T.alles} parts={[[`${cy('d_{180}')} \\circ ${am('d_{180}')}`, T.inv180 + 0.1], ['\\;=\\; d_0', T.inv180 + 2.3]]} />
      <ResultBox cx={540} cy={FY} w={600} h={92} o={okBox} glow={bump(t, T.aOk + 0.3, 1.0)} />
      <Line y={FY} size={48} tex={`${ROTSET} \\le S_4`} from={T.aOk - 0.05} to={T.teilB - 0.2} />
      {/* Teil b */}
      <Line y={FY} size={44} tex={`${SIXSET}`} from={T.dazu + 0.3} to={T.bRot - 0.1} />
      <Reveal y={FY} size={58} from={T.bRot + 0.1} to={T.vergl + 0.1} parts={[[`${cy('s_v')} \\circ `, T.bFlip + 0.2], [am('d_{90}'), T.bRot + 0.1]]} />
      <Line y={FY + 12} size={38} tex={`s_v \\circ d_{90} = ${counterPm}`} from={T.vergl + 0.35} to={T.durch13 + 0.2} />
      <Line y={FY} size={56} tex={`s_v \\circ d_{90} = \\textcolor{${CORNER_COL[0]}}{s_{13}}`} from={T.durch13 + 0.45} to={T.nicht + 0.1} />
      <Line y={FY} size={44} tex={`s_{13} \\;${red('\\notin')}\\; ${SIXSET}`} from={T.nicht + 0.35} to={T.acht - 0.2} />
    </>
  );
};

// Abschluss: D₄ neben dem Raster der acht Symmetrien
const D4Label: React.FC = () => {
  const t = useSec();
  const o = show(t, T.d4 + 0.05, 0.45) * hide(t, T.cta - 0.25, 0.4);
  if (o <= 0.01) return null;
  const g = bump(t, T.d4 + 0.1, 1.2);
  return (
    <div style={{position: 'absolute', left: 540, top: 1384, transform: 'translate(-50%, -50%)', opacity: o, whiteSpace: 'nowrap', textShadow: g > 0.02 ? `0 0 ${14 + 26 * g}px rgba(123,234,156,.8), ${shadow}` : shadow, display: 'flex', alignItems: 'center', gap: 18}}>
      <Tex tex={'D_4'} size={54} style={{color: OK}} />
      <span style={{fontFamily: F.display, fontWeight: 700, fontSize: 34, color: C.txt}}>Diedergruppe · 8 Symmetrien</span>
    </div>
  );
};

/* ---------- Logo, CTA ---------- */

const LogoMark: React.FC = () => {
  const t = useSec();
  const a = show(t, 3.2, 0.7);
  if (a <= 0) return null;
  const k = prog(t, T.cta, 0.9);
  const size = lerp(56, 248, k);
  const cx = lerp(W - MARGIN - 34 - 28, 540, k);
  const cy0 = lerp(336, 700, k);
  const glint = clamp((t - 3.2) / 1.1);
  return (
    <div style={{position: 'absolute', left: cx - size / 2, top: cy0 - size / 2, width: size, height: size, opacity: a * lerp(0.85, 1, k)}}>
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

const Centered: React.FC<{y: number; at: number; size: number; color?: string; weight?: number; children: React.ReactNode}> = ({y: Y, at, size, color = C.txt, weight = 800, children}) => {
  const t = useSec();
  const p = easeOutExpo(clamp((t - at) / 0.5));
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
        top: 1180,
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
        {word.slice(0, n)}
        <span style={{opacity: caret ? 1 : 0, color: C.blue, fontWeight: 400}}>|</span>
      </span>
    </div>
  );
};

const Outro: React.FC = () => {
  const t = useSec();
  if (t < T.cta) return null;
  return (
    <AbsoluteFill>
      <Centered y={846} at={T.cta + 0.35} size={104}>
        UniMathe
      </Centered>
      <Centered y={980} at={T.cta + 0.7} size={42} color={C.txt2} weight={600}>
        Mathe verstehen und üben.
      </Centered>
      <Mono x={540} y={1120} at={T.such - 0.2} anchor="center" color={C.txt2}>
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
  const fl = Math.max(bump(t, T.aOk + 0.3, 0.4) * 0.6, bump(t, T.jetzt + 0.9, 0.4) * 0.5);
  return fl > 0 ? <AbsoluteFill style={{background: C.txt, opacity: 0.08 * fl}} /> : null;
};

/* ---------- Ton ---------- */

const SFX: [number, string, number][] = [
  [0, 'whoosh', 0.4],
  [0.1, 'click', 0.3],
  [T.frage - 0.1, 'whoosh', 0.28],
  ...[0, 1, 2, 3].map((i) => [T.ecken + 0.9 + 0.45 * i, 'tick', 0.2] as [number, string, number]),
  [T.q1 + 0.3, 'tick', 0.24],
  [T.q2 + 0.3, 'tick', 0.24],
  [T.dreh + 0.25, 'whoosh', 0.22],
  ...[T.e1, T.e2, T.e3, T.e4].map((a) => [a + 0.1, 'tick', 0.22] as [number, string, number]),
  [T.s4 + 0.1, 'whoosh', 0.22],
  [T.s4 + 1.3, 'accent', 0.2],
  [T.verkn + 0.3, 'whoosh', 0.2],
  [T.erst, 'whoosh', 0.18],
  [T.ug + 0.1, 'click', 0.26],
  [T.teilA, 'click', 0.3],
  ...[T.w0, T.w90, T.w180, T.w270].map((a) => [a - 0.1, 'tick', 0.2] as [number, string, number]),
  [T.erst90 + 0.05, 'whoosh', 0.2],
  [T.dann180 + 0.05, 'whoosh', 0.2],
  [T.zusammen + 0.6, 'accent', 0.22],
  [T.allg + 0.35, 'whoosh', 0.16],
  [T.allg + 1.75, 'whoosh', 0.18],
  [T.allg + 3.35, 'accent', 0.2],
  [T.abgOk, 'lock_hi', 0.32],
  [T.assozOk, 'lock_hi', 0.32],
  [T.neutralOk, 'lock_hi', 0.32],
  [T.inv90 + 0.05, 'whoosh', 0.16],
  [T.inv270 + 0.1, 'whoosh', 0.18],
  [T.inv180 + 0.1, 'whoosh', 0.16],
  [T.inv180 + 1.3, 'whoosh', 0.16],
  [T.invOk, 'lock_hi', 0.32],
  [T.aOk + 0.3, 'lock_hi', 0.42],
  [T.aOk + 0.3, 'accent', 0.28],
  [T.teilB, 'click', 0.3],
  [T.teilB + 0.2, 'swell', 0.2],
  [T.dazu + 0.6, 'tick', 0.22],
  [T.dazu + 1.6, 'tick', 0.22],
  [T.bRot + 0.15, 'whoosh', 0.22],
  [T.bFlip + 0.45, 'whoosh', 0.26],
  [T.vergl + 0.1, 'tick', 0.22],
  [T.getauscht + 0.1, 'tick', 0.22],
  [T.diag + 0.7, 'whoosh', 0.2],
  [T.diag + 2.45, 'accent', 0.24],
  ...[0, 1, 2, 3, 4, 5].map((i) => [T.nicht + 0.4 + i * 0.18, 'tick', 0.16] as [number, string, number]),
  [T.verletzt, 'collapse', 0.3],
  [B_MERGE + 0.3, 'collapse', 0.24],
  [T.acht + 0.2, 'swell', 0.24],
  [T.acht + 0.4, 'tick', 0.2],
  [T.acht + 0.9, 'tick', 0.2],
  [T.jetzt + 0.9, 'lock_hi', 0.4],
  [T.jetzt + 0.9, 'accent', 0.28],
  [T.cta - 0.1, 'swell', 0.34],
  ...Array.from({length: 8}, (_, i) => [T.tippt + i * 0.075, 'tick', 0.18] as [number, string, number]),
];

/* ---------- Komposition ---------- */

export type GQProps = {music: boolean; voice: boolean};

export const VideoGQ: React.FC<GQProps> = ({music, voice}) => {
  useTexFonts();
  const ready = useTexReady();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Backdrop gx={540} gy={950} strength={0.85} />
      {ready ? (
        <>
          <BigSquare />
          <StartSquare />
          <S4Grid />
          <Tiles />
          <Formulas />
          <D4Label />
          <TaskCard />
          <Chips />
        </>
      ) : null}
      <Outro />
      <LogoMark />
      <Subtitles />
      <Flash />
      <Grain />
      {SFX.map(([at, name, vol], i) => (
        <Sequence key={`sfx-${i}`} from={sec(Math.max(0, at))} durationInFrames={sec(3.5)} layout="none">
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
