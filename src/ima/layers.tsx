// Gemeinsame Ebenen der In-App-Matrizen-Videos: Titel, Schlussfläche, Sprachspur, Soundeffekte.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {FONT} from '../ds/fonts';
import {easeIn, prog} from '../ds/motion';
import {BrandSurface} from '../ds/surfaces';
import {SAFE, TEXT, TYPE} from '../ds/tokens';
import {Kicker, Lead, Title} from '../ds/type';

const X = SAFE;
export const sec = (s: number) => Math.round(s * 60);

// Titel auf der Markenfläche; öffnet sich bei reveal kreisförmig aus origin
export const TitleLayer: React.FC<{
  t: number;
  T: {kick: number; title: number; lead: number; reveal: number};
  origin: [number, number];
  step: number;
  kicker: string;
  title: string;
  lead: React.ReactNode;
  size?: number;
}> = ({t, T, origin, step, kicker, title, lead, size = 130}) => {
  if (t > T.reveal + 1.5) return null;
  const out = prog(t, T.reveal - 0.5, 0.5, easeIn);
  const hole = Math.max(0, 2600 * prog(t, T.reveal, 1.4));
  const mask = hole > 0 ? `radial-gradient(circle at ${origin[0]}px ${origin[1]}px, transparent ${hole}px, black ${hole + 1}px)` : undefined;
  return (
    <AbsoluteFill style={{WebkitMaskImage: mask, maskImage: mask}}>
      <BrandSurface grid={{origin, step}}>
        <div style={{opacity: 1 - out, transform: `translateY(${-24 * out}px)`}}>
          <Kicker x={X} y={330} p={prog(t, T.kick, 0.6)} onBrand>
            {kicker}
          </Kicker>
          <Title x={X - 6} y={390} size={size} p={prog(t, T.title, 0.8)} color={TEXT.onBrand}>
            {title}
          </Title>
          <Lead x={X} y={390 + size * 1.28} size={46} p={prog(t, T.lead, 0.7)} color={TEXT.onBrand} width={1300} style={{fontWeight: 600}}>
            {lead}
          </Lead>
        </div>
      </BrandSurface>
    </AbsoluteFill>
  );
};

export const OutroLayer: React.FC<{t: number; at: number; origin: [number, number]; step: number; kicker?: string; title: string}> = ({
  t,
  at,
  origin,
  step,
  kicker = 'Continue in the lesson',
  title,
}) => {
  if (t < at) return null;
  const r = 2600 * prog(t, at, 1.3);
  return (
    <AbsoluteFill style={{clipPath: `circle(${r}px at ${origin[0]}px ${origin[1]}px)`}}>
      <BrandSurface grid={{origin, step}}>
        <Kicker x={X} y={420} p={prog(t, at + 0.6, 0.6)} onBrand>
          {kicker}
        </Kicker>
        <Title x={X - 4} y={480} size={TYPE.h1} p={prog(t, at + 0.8, 0.7)} color={TEXT.onBrand}>
          {title}
        </Title>
      </BrandSurface>
    </AbsoluteFill>
  );
};

export type Clip = {from: number; to: number; at: number; i: number};
export const VoiceTrack: React.FC<{clips: Clip[]; src: string; ready: boolean}> = ({clips, src, ready}) =>
  ready ? (
    <>
      {clips.map((c) => (
        <Sequence key={`v${c.i}`} from={sec(c.at)} durationInFrames={Math.max(1, sec(c.to - c.from))} layout="none">
          <Audio src={staticFile(src)} trimBefore={sec(c.from)} trimAfter={sec(c.to)} />
        </Sequence>
      ))}
    </>
  ) : null;

export const Sfx: React.FC<{at: number; src: string; vol: number}> = ({at, src, vol}) => (
  <Sequence from={Math.max(0, sec(at))} durationInFrames={180} layout="none">
    <Audio src={staticFile(src)} volume={vol} />
  </Sequence>
);

// Kleines Mono-Label an einer Bildschirmposition
export const Lab: React.FC<{x: number; y: number; a: number; children: React.ReactNode; size?: number; color?: string; align?: number}> = ({
  x,
  y,
  a,
  children,
  size = 30,
  color = TEXT.secondary,
  align = 0.5,
}) =>
  a > 0.005 ? (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(${-align * 100}%, -50%)`,
        fontFamily: FONT.mono,
        fontSize: size,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color,
        opacity: a,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </div>
  ) : null;
