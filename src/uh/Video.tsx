import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import 'katex/dist/katex.min.css';
import {C} from '../theme';
import {F, useTexFonts} from '../fonts';
import {V2, bump, clamp, easeInOutCubic, easeOutExpo, lerp, prog, sec, springOS} from '../math';
import {Grain, Tex, col, useSec} from '../ui';
import {COL, Scene} from './Canvas';
import {DAYS, N, SLAB} from './logic';
import {ALL_RISE, HOOK_CLACKS, STORY_CLACKS, STORY_FALL, anglesAt, labelPoint, moon, project, rewindFx, slabBaseZ, slabPoint} from './world';
import {CLIPS, MUSIC, SUBTITLES, T, TOTAL, VOICE} from './timeline';

const show = (t: number, at: number, d = 0.4) => easeOutExpo(clamp((t - at) / d));
const hide = (t: number, at: number, d = 0.35) => 1 - easeInOutCubic(clamp((t - at) / d));
const shadow = `0 0 14px ${C.bg}, 0 0 30px ${C.bg}`;
const glowOf = (color: string, g: number) => `0 0 ${12 + 30 * g}px ${color}${g > 0.01 ? 'CC' : '00'}, ${shadow}`;
const AMB = COL.amber;
const CY = COL.cyan;
const CO = COL.coral;
const tx = (s: string) => `\\text{${s}}`;

const Pos: React.FC<{x: number; y: number; o: number; s?: number; rot?: number; glow?: string; g?: number; children: React.ReactNode}> = ({x, y, o, s = 1, rot = 0, glow, g = 0, children}) =>
  o > 0.01 ? (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${s})`, opacity: o, whiteSpace: 'nowrap', textShadow: glow ? glowOf(glow, g) : shadow}}>
      {children}
    </div>
  ) : null;

const Line: React.FC<{y: number; o: number; size?: number; color?: string; weight?: number; glow?: string; g?: number; children: React.ReactNode}> = ({y, o, size = 50, color = C.txt, weight = 700, glow, g, children}) => (
  <Pos x={540} y={y} o={o} glow={glow} g={g}>
    <div style={{fontFamily: F.display, fontWeight: weight, fontSize: size, color, letterSpacing: '-.01em', transform: `translateY(${(1 - Math.min(1, o)) * 14}px)`}}>{children}</div>
  </Pos>
);

/* ---------- Menge A der möglichen Tage ---------- */

const SET_Y_LOW = 640;
const SET_Y = 430;
const PITCH = 128;
const SIZE = 64;
// halbe Breite der Tagesnamen bei 64 px (KaTeX \text)
const HALF: Record<string, number> = {Mo: 37, Di: 26, Mi: 30, Do: 34, Fr: 27};

const inAt = (i: number) => T.tag - 0.2 + i * 0.13;
const member = (i: number, t: number) => {
  if (t < T.urteil) return 0;
  const inn = show(t, inAt(i), 0.55);
  const out = prog(t, STORY_FALL[i] + 0.1, 0.45);
  return inn * (1 - out);
};
const setY = (t: number) => lerp(SET_Y_LOW, SET_Y, prog(t, T.urteilEnde + 0.3, 0.9));
// beim Zählen 5 → 0 ausgeblendet, danach als ∅ zurück
const setVis = (t: number) => show(t, T.urteil + 0.5, 0.3) * hide(t, T.paradox - 0.2, 0.5) * (1 - prog(t, T.fuenf - 0.45, 0.3) * (1 - prog(t, T.leerWort - 0.4, 0.35)));

const SetFormula: React.FC = () => {
  const t = useSec();
  const vis = setVis(t);
  if (vis <= 0.01) return null;
  const y = setY(t);
  const w = Array.from({length: N}, (_, i) => member(i, t));
  const total = w.reduce((a, b) => a + b, 0);
  const left = 150;
  const width = left + total * PITCH + 30;
  const x0 = 540 - width / 2;
  const emptyK = prog(t, T.leerWort - 0.35, 0.35);
  const lock = bump(t, T.leerWort, 1.0);
  const shatter = prog(t, T.ueberrascht - 0.05, 0.4);
  let acc = 0;
  const items = DAYS.map((d, i) => {
    const xi = x0 + left + acc * PITCH + (PITCH * w[i]) / 2;
    acc += w[i];
    return {d, i, xi};
  });
  return (
    <AbsoluteFill style={{opacity: vis}}>
      <Pos x={x0 + 50} y={y} o={1}>
        <Tex tex="A=" size={SIZE} />
      </Pos>
      <Pos x={x0 + left - 10} y={y} o={1 - emptyK}>
        <Tex tex="\{" size={SIZE} />
      </Pos>
      <Pos x={x0 + left + total * PITCH + 8} y={y} o={1 - emptyK}>
        <Tex tex="\}" size={SIZE} />
      </Pos>
      {items.map(({d, i, xi}) => {
        const m = w[i];
        if (m <= 0.01) return null;
        const p = show(t, inAt(i), 0.55);
        const from = project(t, labelPoint(i, t));
        const x = lerp(from[0], xi, p);
        const yy = lerp(from[1], y, p);
        const comma = i < N - 1 && w.slice(i + 1).some((v) => v > 0.5);
        const half = HALF[d] * (0.6 + 0.4 * m);
        return (
          <React.Fragment key={d}>
            <Pos x={x} y={yy} o={Math.min(1, m * 1.4)} s={lerp(0.7, 1, p) * (0.6 + 0.4 * m)}>
              <Tex tex={col(AMB, tx(d))} size={SIZE} />
            </Pos>
            {comma ? (
              <Pos x={xi + half + 20} y={y + 4} o={m * p}>
                <Tex tex="," size={SIZE} />
              </Pos>
            ) : null}
          </React.Fragment>
        );
      })}
      {emptyK > 0.01 ? (
        <>
          <Pos x={x0 + left + 4 - 160 * shatter} y={y + 90 * shatter * shatter} o={emptyK * (1 - shatter)} s={1 + 0.25 * lock} rot={-30 * shatter} glow={CY} g={lock}>
            <div style={{clipPath: shatter > 0 ? 'polygon(0 0, 55% 0, 40% 100%, 0 100%)' : undefined}}>
              <Tex tex="\varnothing" size={SIZE * 1.15} />
            </div>
          </Pos>
          {shatter > 0 ? (
            <Pos x={x0 + left + 4 + 160 * shatter} y={y + 110 * shatter * shatter} o={emptyK * (1 - shatter)} rot={35 * shatter}>
              <div style={{clipPath: 'polygon(55% 0, 100% 0, 100% 100%, 40% 100%)'}}>
                <Tex tex="\varnothing" size={SIZE * 1.15} />
              </div>
            </Pos>
          ) : null}
        </>
      ) : null}
    </AbsoluteFill>
  );
};

/* ---------- Hook: A = ∅ knallt herein und wird zurückgespult ---------- */

const HookEmpty: React.FC = () => {
  const t = useSec();
  const p = springOS(clamp((t - T.hookEmpty) / 0.5));
  const o = clamp((t - T.hookEmpty) / 0.08) * hide(t, T.rewind + 0.1, 0.45);
  if (o <= 0.01) return null;
  const lock = bump(t, T.hookEmpty, 0.8);
  return (
    <Pos x={540} y={520} o={o} s={lerp(1.6, 1, p)} glow={CY} g={lock}>
      <Tex tex="A=\varnothing" size={120} />
    </Pos>
  );
};

/* ---------- Urteil ---------- */

const Verdict: React.FC = () => {
  const t = useSec();
  const o = show(t, T.urteil, 0.35) * hide(t, T.urteilEnde + 0.3, 0.5);
  if (o <= 0.01) return null;
  const l1 = show(t, T.urteil + 0.4, 0.4);
  const k2 = show(t, T.bedingung, 0.4);
  const l2 = show(t, T.abend, 0.4);
  const pulse = bump(t, T.abend + 1.4, 1.0);
  return (
    <div style={{position: 'absolute', left: 540, top: 430, transform: 'translate(-50%, -50%)', opacity: o, textAlign: 'center', whiteSpace: 'nowrap'}}>
      <div style={{fontFamily: F.mono, fontSize: 26, letterSpacing: '.14em', color: C.txt2, textShadow: shadow, marginBottom: 14}}>DAS URTEIL</div>
      <div style={{opacity: l1, transform: `translateY(${(1 - l1) * 14}px)`, fontFamily: F.display, fontWeight: 700, fontSize: 50, color: C.txt, textShadow: shadow, marginBottom: 30}}>
        Hinrichtung an <span style={{color: AMB}}>einem Tag</span> <span style={{color: C.txt2}}>(Mo–Fr)</span>
      </div>
      <div style={{opacity: k2, fontFamily: F.mono, fontSize: 26, letterSpacing: '.14em', color: C.txt2, textShadow: shadow, marginBottom: 14}}>BEDINGUNG</div>
      <div style={{opacity: l2, transform: `translateY(${(1 - l2) * 14}px)`, fontFamily: F.display, fontWeight: 700, fontSize: 50, color: C.txt, textShadow: glowOf(CY, pulse)}}>
        Am Vorabend <span style={{color: CY}}>weiß er es nicht.</span>
      </div>
    </div>
  );
};

/* ---------- Gedankenexperiment Donnerstagabend, Donnerstag ---------- */

const above = (t: number, i: number, dz = 0.75): V2 => {
  const a = anglesAt(t)[i];
  return project(t, slabPoint(i, a, SLAB.d / 2, SLAB.h + dz, 0, slabBaseZ(t)));
};

const Thought: React.FC = () => {
  const t = useSec();
  const m = moon(t);
  const tagO = show(t, T.donnerstagabend - 0.3, 0.4) * hide(t, T.wach - 0.1, 0.4);
  const fr = project(t, slabPoint(4, 0, SLAB.d / 2, SLAB.h, 0, slabBaseZ(t)));
  const x = clamp(fr[0] - 60, 260, 800);
  const morgen = show(t, T.nurFreitag, 0.35) * hide(t, T.frFall + 0.1, 0.3);
  const keine = show(t, T.keine, 0.35) * hide(t, T.wach + 0.2, 0.4);
  const thu = above(t, 3, 0.5);
  const last = show(t, T.letzter, 0.4) * hide(t, T.doFall + 0.1, 0.3);
  return (
    <AbsoluteFill>
      {tagO > 0.01 ? (
        <div style={{position: 'absolute', left: 540, top: 560, transform: 'translate(-50%, -50%)', opacity: tagO, fontFamily: F.mono, fontSize: 28, letterSpacing: '.12em', color: COL.moon, textShadow: shadow, whiteSpace: 'nowrap'}}>
          ☾ DONNERSTAGABEND
        </div>
      ) : null}
      <Pos x={x} y={fr[1] - 190} o={morgen}>
        <div style={{fontFamily: F.display, fontWeight: 700, fontSize: 44, color: C.txt}}>
          Morgen: <span style={{color: AMB}}>Freitag</span>
        </div>
      </Pos>
      <Pos x={x} y={fr[1] - 125} o={keine} glow={CO} g={bump(t, T.keine, 0.8)}>
        <div style={{fontFamily: F.display, fontWeight: 800, fontSize: 40, color: CO}}>keine Überraschung</div>
      </Pos>
      <Pos x={clamp(thu[0], 260, 820)} y={thu[1] - 150} o={last}>
        <div style={{fontFamily: F.display, fontWeight: 700, fontSize: 38, color: C.txt}}>letzter möglicher Tag</div>
      </Pos>
      {m > 0.01 ? <AbsoluteFill style={{background: 'radial-gradient(ellipse 90% 70% at 50% 55%, transparent 50%, rgba(10,20,60,.55) 100%)', opacity: m}} /> : null}
    </AbsoluteFill>
  );
};

/* ---------- Rückwärtsinduktion, Zählen 5 → 0 ---------- */

const Induction: React.FC = () => {
  const t = useSec();
  const o = show(t, T.rueck - 0.3, 0.4) * hide(t, T.fuenf - 0.45, 0.35);
  return (
    <Pos x={540} y={560} o={o} glow={CY} g={bump(t, T.rueck, 1.0)}>
      <div style={{fontFamily: F.display, fontWeight: 800, fontSize: 54, color: CY, letterSpacing: '-.01em'}}>Rückwärtsinduktion</div>
    </Pos>
  );
};

const COUNT: [number, number][] = [
  [5, T.fuenf],
  [4, T.vier],
  [3, T.drei],
  [2, T.zwei],
  [1, T.einer],
  [0, T.null],
];
const Counter: React.FC = () => {
  const t = useSec();
  const o = show(t, T.fuenf - 0.15, 0.3) * hide(t, T.leer + 0.2, 0.4);
  if (o <= 0.01) return null;
  let k = 0;
  COUNT.forEach(([, at], i) => {
    if (t >= at - 0.05) k = i;
  });
  const [n, at] = COUNT[k];
  const p = springOS(clamp((t - at + 0.05) / 0.35));
  return (
    <AbsoluteFill style={{opacity: o}}>
      <Pos x={540} y={540} o={1} s={lerp(1.35, 1, p)} glow={n === 0 ? CY : AMB} g={bump(t, at, 0.5)}>
        <div style={{fontFamily: F.display, fontWeight: 800, fontSize: 130, color: n === 0 ? C.txt : AMB, letterSpacing: '-.04em', lineHeight: 1}}>{n}</div>
      </Pos>
      <Pos x={540} y={625} o={1}>
        <div style={{fontFamily: F.mono, fontSize: 26, letterSpacing: '.12em', color: C.txt2}}>{n === 1 ? 'MÖGLICHER TAG' : 'MÖGLICHE TAGE'}</div>
      </Pos>
    </AbsoluteFill>
  );
};

/* ---------- Twist: Stempel „Mittwoch“ ---------- */

const Stamp: React.FC = () => {
  const t = useSec();
  const at = T.ueberrascht + 0.1;
  const p = springOS(clamp((t - at) / 0.45));
  const o = clamp((t - at) / 0.06) * hide(t, T.paradox - 0.2, 0.5);
  if (o <= 0.01) return null;
  return (
    <Pos x={540} y={SET_Y + 10} o={o} s={lerp(2.2, 1, p)} rot={-7}>
      <div style={{border: `6px solid ${CO}`, borderRadius: 18, padding: '6px 30px', fontFamily: F.display, fontWeight: 800, fontSize: 92, color: CO, letterSpacing: '.02em', boxShadow: `0 0 40px ${CO}55`, background: 'rgba(7,8,26,.9)'}}>
        MITTWOCH
      </div>
    </Pos>
  );
};

/* ---------- Paradoxon ---------- */

const Kicker: React.FC = () => {
  const t = useSec();
  const o = show(t, T.paradox + 0.3, 0.6) * hide(t, T.end + 2.2, 0.8);
  return (
    <Pos x={540} y={420} o={o}>
      <div style={{fontFamily: F.mono, fontSize: 25, letterSpacing: '.12em', color: C.txt2, textAlign: 'center', lineHeight: 1.5}}>
        DAS PARADOXON DER
        <br />
        UNERWARTETEN HINRICHTUNG
      </div>
    </Pos>
  );
};

// Satz 25/26: Beweis sagt „unmöglich“ → er glaubt ihm → er erwartet nichts → Überraschung möglich
const Paradox: React.FC = () => {
  const t = useSec();
  const end = hide(t, T.grenze - 0.2, 0.4);
  if (t < T.sollte || end <= 0.01) return null;
  const a1 = show(t, T.sollte + 0.3, 0.4);
  const a2 = show(t, T.glaubt + 0.2, 0.4);
  const a3 = show(t, T.glaubt + 1.3, 0.4);
  const a4 = show(t, T.moeglich + 0.1, 0.4);
  const strike = prog(t, T.moeglich + 0.6, 0.35);
  return (
    <AbsoluteFill style={{opacity: end}}>
      <Line y={520} o={a1}>
        <span style={{color: C.txt2}}>Beweis:</span> Überraschung{' '}
        <span style={{position: 'relative', color: CO}}>
          unmöglich
          {strike > 0 ? <span style={{position: 'absolute', left: -6, top: '54%', height: 6, width: `calc(${strike * 100}% + 12px)`, background: AMB, borderRadius: 3, boxShadow: `0 0 14px ${AMB}`}} /> : null}
        </span>
      </Line>
      <Pos x={540} y={578} o={a2}>
        <Tex tex="\Downarrow" size={48} />
      </Pos>
      <Line y={636} o={a2}>
        Er <span style={{color: CY}}>glaubt</span> seinem Beweis
      </Line>
      <Pos x={540} y={694} o={a3}>
        <Tex tex="\Downarrow" size={48} />
      </Pos>
      <Line y={752} o={a3}>
        Er rechnet mit nichts
      </Line>
      <Pos x={540} y={810} o={a4}>
        <Tex tex="\Downarrow" size={48} />
      </Pos>
      <Line y={868} o={a4} color={AMB} weight={800} size={56} glow={AMB} g={bump(t, T.moeglich + 0.1, 1.0)}>
        Überraschung möglich
      </Line>
    </AbsoluteFill>
  );
};

// Satz 27: Grenze zwischen Mathematik, Logik und Wissen
const Border: React.FC = () => {
  const t = useSec();
  const end = hide(t, T.frage - 0.1, 0.4);
  if (t < T.grenze || end <= 0.01) return null;
  const w = [
    ['Mathematik', T.mathe, C.txt],
    ['Logik', T.logikW, CY],
    ['Wissen', T.wissen, AMB],
  ] as const;
  return (
    <AbsoluteFill style={{opacity: end}}>
      {w.map(([word, at, color], i) => (
        <Line key={word} y={580 + i * 92} o={show(t, at - 0.05, 0.4)} size={64} weight={800} color={color}>
          {word}
        </Line>
      ))}
    </AbsoluteFill>
  );
};

// Satz 28: Voraussetzungen → Beweis → Schlussfolgerung, und die Schlussfolgerung verändert die Voraussetzungen
const Loop: React.FC = () => {
  const t = useSec();
  const end = hide(t, T.end + 2.2, 0.8);
  if (t < T.frage || end <= 0.01) return null;
  const a1 = show(t, T.frage + 0.2, 0.4);
  const a2 = show(t, T.frage + 0.6, 0.4);
  const a3 = show(t, T.schluss - 0.1, 0.4);
  const arrow = prog(t, T.voraus - 0.1, 0.9);
  const shake = bump(t, T.voraus + 0.8, 0.6) * 5 * Math.sin(t * 70);
  const ax = 880;
  const y1 = 570;
  const y3 = 810;
  const path = `M ${ax - 80} ${y3} C ${ax + 50} ${y3}, ${ax + 50} ${y1}, ${ax - 60} ${y1}`;
  const len = 560;
  return (
    <AbsoluteFill style={{opacity: end}}>
      <Pos x={540 + shake} y={y1} o={a1} glow={CO} g={bump(t, T.voraus + 0.8, 0.9)}>
        <div style={{fontFamily: F.display, fontWeight: 800, fontSize: 54, color: C.txt}}>Voraussetzungen</div>
      </Pos>
      <Pos x={540} y={(y1 + y3) / 2} o={a2}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <Tex tex="\Downarrow" size={48} />
          <span style={{fontFamily: F.mono, fontSize: 26, letterSpacing: '.1em', color: C.txt2}}>BEWEIS</span>
        </div>
      </Pos>
      <Pos x={540} y={y3} o={a3} glow={CY} g={bump(t, T.schluss, 0.9)}>
        <div style={{fontFamily: F.display, fontWeight: 800, fontSize: 54, color: CY}}>Schlussfolgerung</div>
      </Pos>
      {arrow > 0 ? (
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <path d={path} fill="none" stroke={CO} strokeWidth={6} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - arrow)} style={{filter: `drop-shadow(0 0 10px ${CO})`}} />
          {arrow > 0.95 ? <path d={`M ${ax - 60} ${y1} l 24 -16 M ${ax - 60} ${y1} l 24 16`} stroke={CO} strokeWidth={6} strokeLinecap="round" fill="none" /> : null}
        </svg>
      ) : null}
      <Pos x={540} y={930} o={show(t, T.end + 0.3, 0.6)}>
        <div style={{fontFamily: F.display, fontWeight: 800, fontSize: 120, color: C.txt}}>?</div>
      </Pos>
    </AbsoluteFill>
  );
};

/* ---------- Logo ---------- */

const HEAD_Y = 345;
const LOGO_AT = 3;
const LogoMark: React.FC = () => {
  const t = useSec();
  const a = show(t, LOGO_AT, 0.7) * hide(t, T.end + 2.2, 0.8);
  if (a <= 0) return null;
  const size = 60;
  const glint = clamp((t - LOGO_AT) / 1.1);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 72, top: HEAD_Y - size / 2, width: size, height: size, opacity: a * 0.86}}>
        <Img src={staticFile('unimathe-logo.webp')} style={{width: size, height: size, borderRadius: size * 0.223, boxShadow: '0 10px 30px rgba(30,139,219,.25)', display: 'block'}} />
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
      <div style={{position: 'absolute', left: 148, top: HEAD_Y, transform: 'translateY(-50%)', opacity: a * 0.82, fontFamily: F.display, fontWeight: 700, fontSize: 32, letterSpacing: '-.01em', color: C.txt, textShadow: shadow}}>
        UniMathe
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Untertitel, Blitz, Rückspulen, Stille ---------- */

const CUES = SUBTITLES.map(([a, b, text], i) => {
  const next = SUBTITLES[i + 1] ? SUBTITLES[i + 1][0] - 0.1 : Infinity;
  return {from: a - 0.05, to: Math.min(b + 0.3, next), text};
});
const SUB_TOP = 1446;

const Subtitles: React.FC = () => {
  const t = useSec();
  const c = CUES.find(({from, to}) => t >= from && t < to);
  if (!c) return null;
  const o = (t < 0.1 ? 1 : clamp((t - c.from) / 0.12)) * clamp((c.to - t) / 0.12);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: SUB_TOP, display: 'flex', justifyContent: 'center', opacity: o}}>
      <div style={{maxWidth: 800, padding: '8px 18px', borderRadius: 12, background: 'rgba(7,8,26,.62)', fontFamily: F.body, fontWeight: 500, fontSize: 30, lineHeight: 1.3, color: 'rgba(243,244,251,.88)', textAlign: 'center'}}>{c.text}</div>
    </div>
  );
};

const Flash: React.FC = () => {
  const t = useSec();
  const f = Math.max(bump(t, T.hookEmpty, 0.35) * 0.7, bump(t, T.leerWort, 0.4) * 0.5, bump(t, T.tuer, 0.6) * 1.2, bump(t, T.ueberrascht + 0.1, 0.35) * 0.6);
  const warm = t > T.tuer - 0.5 && t < T.tuer + 1;
  return f > 0 ? <AbsoluteFill style={{background: warm ? '#FFE2B0' : C.txt, opacity: 0.1 * f}} /> : null;
};

const Rewind: React.FC = () => {
  const t = useSec();
  const r = rewindFx(t);
  if (r <= 0.01) return null;
  const shift = Math.floor(t * 60) % 7;
  return (
    <AbsoluteFill style={{opacity: r}}>
      <AbsoluteFill style={{background: `repeating-linear-gradient(0deg, rgba(255,255,255,.05) 0 2px, transparent 2px ${6 + shift}px)`, mixBlendMode: 'screen'}} />
      <div style={{position: 'absolute', right: 150, top: HEAD_Y - 24, fontFamily: F.mono, fontSize: 40, color: C.txt, opacity: 0.85, textShadow: shadow}}>◀◀</div>
    </AbsoluteFill>
  );
};

// Stille vor der Tür: Bild wird enger und dunkler
const Hush: React.FC = () => {
  const t = useSec();
  const h = prog(t, T.ueberleben, 1.5) * (1 - prog(t, T.tuer - 0.2, 0.3));
  return h > 0.01 ? <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 55% at 50% 55%, transparent 35%, rgba(2,2,10,.75) 100%)', opacity: h}} /> : null;
};

/* ---------- Ton: leise, nur wo etwas passiert ---------- */

type Sfx = [number, string, number];
const ticks = (from: number, to: number, step: number, vol: number): Sfx[] => {
  const out: Sfx[] = [];
  for (let x = from; x < to; x += step) out.push([x, 'uh-clock', vol]);
  return out;
};
const SFX: Sfx[] = [
  ...HOOK_CLACKS.map((x) => [x, 'uh-clack', 0.3] as Sfx),
  [T.hookEmpty, 'lock_hi', 0.22],
  [T.rewind, 'uh-rewind', 0.25],
  ...DAYS.map((_, i) => [inAt(i) + 0.5, 'click', 0.1] as Sfx),
  ...[0, 1, 2, 3].map((i) => [T.donnerstagabend - 0.25 + i * 0.22, 'uh-clock', 0.22] as Sfx),
  ...STORY_CLACKS.map((x) => [x, 'uh-clack', 0.36] as Sfx),
  ...COUNT.slice(1).map(([, at]) => [at, 'tick', 0.12] as Sfx),
  ...ticks(T.stille + 0.15, T.tuer - 0.5, 0.5, 0.26),
  [T.tuer - 0.42, 'uh-bolt', 0.4],
  [T.tuer - 0.1, 'uh-door', 0.32],
  [T.ueberrascht + 0.1, 'lock', 0.25],
  ...Array.from({length: N}, (_, i) => [ALL_RISE(i) + 0.5, 'uh-clack', 0.16] as Sfx),
];

// Musik leise; in der Stille vor der Tür aus, nach der Überraschung zurück, am Ende ausblenden
const musicVol = (t: number) => {
  const duck = prog(t, T.stille - 0.8, 0.8) * (1 - prog(t, T.ueberrascht + 0.6, 2.0));
  const out = prog(t, T.end + 0.5, 2.5);
  return 0.16 * clamp(t / 0.4) * (1 - duck) * (1 - out);
};

const LEAD = 0.08;
const TAIL = 0.1;

export type UHProps = {music: boolean; voice: boolean};

const Stage: React.FC = () => {
  const t = useSec();
  return <Scene t={t} />;
};

const FadeOut: React.FC = () => {
  const t = useSec();
  const f = prog(t, T.end + 2.3, 0.8);
  return f > 0 ? <AbsoluteFill style={{background: '#000', opacity: f}} /> : null;
};

export const VideoUH: React.FC<UHProps> = ({music, voice}) => {
  useTexFonts();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <AbsoluteFill style={{background: `radial-gradient(circle 900px at 540px 980px, rgba(75,43,230,.16) 0%, rgba(75,43,230,0) 100%), ${C.bg}`}} />
      <Stage />
      <Hush />
      <Thought />
      <Induction />
      <Counter />
      <SetFormula />
      <HookEmpty />
      <Stamp />
      <Verdict />
      <Kicker />
      <Paradox />
      <Border />
      <Loop />
      <LogoMark />
      <Subtitles />
      <Rewind />
      <Flash />
      <Grain />
      <FadeOut />
      {SFX.map(([at, name, vol], i) => (
        <Sequence key={`sfx-${i}`} from={sec(Math.max(0, at))} durationInFrames={sec(3.5)} layout="none">
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol * (voice ? 0.75 : 1)} />
        </Sequence>
      ))}
      {music ? <Audio src={staticFile(MUSIC)} volume={(f) => musicVol(f / 60) * (voice ? 1 : 2)} /> : null}
      {voice
        ? CLIPS.map((c) => {
            const lead = Math.min(LEAD, c.from, c.at);
            return (
              <Sequence key={`v${c.i}`} from={sec(c.at - lead)} durationInFrames={sec(c.to - c.from + lead + TAIL)} layout="none">
                <Audio src={staticFile(VOICE)} trimBefore={sec(c.from - lead)} trimAfter={sec(c.to + TAIL)} />
              </Sequence>
            );
          })
        : null}
    </AbsoluteFill>
  );
};

export const TOTAL_UH = TOTAL;
