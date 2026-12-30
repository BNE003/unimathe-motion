// Bausteine der Lösungsvideos zu App-Übungen („Blaupause“, 16:9, ohne Musik).
// Links entsteht die Rechnung, rechts steht das Bild oder die Aufgabe.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {FONT} from '../ds/fonts';
import {clamp, easeIn, prog} from '../ds/motion';
import {BrandSurface} from '../ds/surfaces';
import {MATH, SAFE, TEXT, TYPE} from '../ds/tokens';
import {Kicker, Lead, Title} from '../ds/type';

export const sec = (s: number) => Math.round(s * 60);

export const TaskTitle: React.FC<{t: number; origin: [number, number]; reveal: number; topic: string; title: React.ReactNode; lead: React.ReactNode}> = ({t, origin, reveal, topic, title, lead}) => {
  const out = prog(t, reveal - 0.5, 0.5, easeIn);
  const hole = Math.max(0, 2600 * prog(t, reveal, 1.4));
  const mask = hole > 0 ? `radial-gradient(circle at ${origin[0]}px ${origin[1]}px, transparent ${hole}px, black ${hole + 1}px)` : undefined;
  return (
    <AbsoluteFill style={{WebkitMaskImage: mask, maskImage: mask}}>
      <BrandSurface grid={{origin, step: 90}}>
        <div style={{opacity: 1 - out, transform: `translateY(${-24 * out}px)`}}>
          <Kicker x={SAFE} y={330} p={prog(t, 0.4, 0.6)} onBrand>{topic}</Kicker>
          <Title x={SAFE - 6} y={390} size={116} p={prog(t, 0.7, 0.8)} color={TEXT.onBrand} style={{width: 1500}}>{title}</Title>
          <Lead x={SAFE} y={660} size={46} p={prog(t, 1.5, 0.7)} color={TEXT.onBrand} width={1300} style={{fontWeight: 600}}>{lead}</Lead>
        </div>
      </BrandSurface>
    </AbsoluteFill>
  );
};

export const TaskOutro: React.FC<{t: number; at: number; origin: [number, number]; children: React.ReactNode}> = ({t, at, origin, children}) => (
  <AbsoluteFill style={{clipPath: `circle(${2600 * prog(t, at, 1.3)}px at ${origin[0]}px ${origin[1]}px)`}}>
    <BrandSurface grid={{origin, step: 90}}>
      <Kicker x={SAFE} y={420} p={prog(t, at + 0.6, 0.6)} onBrand>Zurück zur Aufgabe</Kicker>
      <Title x={SAFE - 4} y={480} size={TYPE.h1} p={prog(t, at + 0.8, 0.7)} color={TEXT.onBrand}>{children}</Title>
    </BrandSurface>
  </AbsoluteFill>
);

export const Ring: React.FC<{x: number; y: number; p: number; o: number; r?: number}> = ({x, y, p, o, r = 34}) => (
  <svg width={2 * r + 12} height={2 * r + 12} style={{position: 'absolute', left: x, top: y, opacity: o}}>
    <circle cx={r + 6} cy={r + 6} r={r} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth={6} />
    <circle cx={r + 6} cy={r + 6} r={r} fill="none" stroke={MATH.yellow.base} strokeWidth={6} strokeLinecap="round" strokeDasharray={2 * Math.PI * r} strokeDashoffset={2 * Math.PI * r * (1 - clamp(p))} transform={`rotate(-90 ${r + 6} ${r + 6})`} />
  </svg>
);

// Punktestand wie am Rand der Klausur: füllt sich, wenn ein Teil gelöst ist
export const Points: React.FC<{t: number; total: number; got: [number, number][]; o: number}> = ({t, total, got, o}) => {
  const n = got.reduce((s, [at, p]) => (t >= at ? s + p : s), 0);
  const v = got.reduce((s, [at, p]) => s + p * prog(t, at, 0.8), 0);
  return (
    <div style={{position: 'absolute', right: SAFE, top: 92, width: 360, opacity: o, textAlign: 'right'}}>
      <div style={{fontFamily: FONT.body, fontWeight: 700, fontSize: 34, color: n === total ? MATH.yellow.base : TEXT.primary, fontVariantNumeric: 'tabular-nums'}}>{n} von {total} Punkten</div>
      <div style={{marginTop: 12, height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.14)', overflow: 'hidden'}}>
        <div style={{width: `${(100 * v) / total}%`, height: 8, borderRadius: 4, background: MATH.yellow.base}} />
      </div>
    </div>
  );
};

export const VoiceTrack: React.FC<{src: string; clips: {i: number; at: number; from: number; to: number}[]}> = ({src, clips}) => (
  <>
    {clips.map((c) => (
      <Sequence key={`v${c.i}`} from={sec(c.at)} durationInFrames={Math.max(1, sec(c.to - c.from))} layout="none">
        <Audio src={staticFile(src)} trimBefore={sec(c.from)} trimAfter={sec(c.to)} />
      </Sequence>
    ))}
  </>
);

export const Sfx: React.FC<{at: number; src: string; vol: number}> = ({at, src, vol}) => (
  <Sequence from={sec(at)} durationInFrames={180} layout="none">
    <Audio src={staticFile(src)} volume={vol} />
  </Sequence>
);
