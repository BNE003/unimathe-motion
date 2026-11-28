// Typografie-Bausteine. Wenige, klare Elemente; der gelbe Marker ist das Erkennungszeichen.
import React from 'react';
import {FONT} from './fonts';
import {clamp, easeOut, glide, lerp, prog, spring} from './motion';
import {HARD_SHADOW, MATH, SURFACE, TEXT, TYPE} from './tokens';

type Pos = {x?: number; y?: number; style?: React.CSSProperties};

// Einblenden: kurzer Weg nach oben, weich ankommend
export const rise = (p: number, dist = 18): React.CSSProperties => ({
  opacity: clamp(p),
  transform: `translateY(${(1 - clamp(p)) * dist}px)`,
});

// Kicker: Mono, Versalien, kleiner gelber Strich davor
export const Kicker: React.FC<Pos & {children: React.ReactNode; p?: number; onBrand?: boolean}> = ({
  x,
  y,
  style,
  children,
  p = 1,
  onBrand,
}) => (
  <div
    style={{
      position: x !== undefined ? 'absolute' : 'relative',
      left: x,
      top: y,
      display: 'flex',
      alignItems: 'center',
      gap: 18,
      fontFamily: FONT.mono,
      fontWeight: 500,
      fontSize: TYPE.kicker,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: onBrand ? TEXT.onBrand2 : TEXT.secondary,
      ...rise(p, 10),
      ...style,
    }}
  >
    <span style={{width: 34 * easeOut(p), height: 4, borderRadius: 2, background: MATH.yellow.base}} />
    {children}
  </div>
);

export const Title: React.FC<Pos & {children: React.ReactNode; size?: number; p?: number; color?: string}> = ({
  x,
  y,
  style,
  children,
  size = TYPE.h1,
  p = 1,
  color = TEXT.primary,
}) => (
  <div
    style={{
      position: x !== undefined ? 'absolute' : 'relative',
      left: x,
      top: y,
      fontFamily: FONT.display,
      fontWeight: 800,
      fontSize: size,
      lineHeight: 0.98,
      letterSpacing: '-0.035em',
      color,
      ...rise(p, 26),
      ...style,
    }}
  >
    {children}
  </div>
);

export const Lead: React.FC<Pos & {children: React.ReactNode; size?: number; p?: number; color?: string; width?: number}> = ({
  x,
  y,
  style,
  children,
  size = TYPE.lead,
  p = 1,
  color = TEXT.secondary,
  width,
}) => (
  <div
    style={{
      position: x !== undefined ? 'absolute' : 'relative',
      left: x,
      top: y,
      width,
      fontFamily: FONT.body,
      fontWeight: 500,
      fontSize: size,
      lineHeight: 1.3,
      letterSpacing: '-0.01em',
      color,
      ...rise(p),
      ...style,
    }}
  >
    {children}
  </div>
);

// Gelber Leuchtmarker: wischt von links hinter den Text, leicht schräg wie auf der Website.
// p = 0..1 Wischfortschritt. ink = Textfarbe auf dem Marker.
export const Marker: React.FC<{p: number; children: React.ReactNode; ink?: string; pad?: number; color?: string; shadow?: boolean}> = ({
  p,
  children,
  ink = TEXT.onYellow,
  pad = 0.14,
  color = MATH.yellow.base,
  shadow = false,
}) => {
  const w = glide(clamp(p));
  return (
    <span style={{position: 'relative', display: 'inline-block', whiteSpace: 'nowrap', margin: `0 ${pad}em`}}>
      <span
        style={{
          position: 'absolute',
          left: `-${pad}em`,
          right: `-${pad}em`,
          top: '0.04em',
          bottom: '-0.06em',
          background: color,
          borderRadius: '0.12em',
          transform: `skewX(-6deg) scaleX(${w})`,
          transformOrigin: 'left center',
          boxShadow: shadow ? HARD_SHADOW('rgba(9,20,60,0.55)') : undefined,
        }}
      />
      <span style={{position: 'relative', color: w > 0.55 ? ink : undefined, transition: 'none'}}>{children}</span>
    </span>
  );
};

// Nummern-Chip wie die Website-Schritte ①②③
export const Chip: React.FC<{n: number | string; p?: number; size?: number; style?: React.CSSProperties}> = ({
  n,
  p = 1,
  size = 64,
  style,
}) => {
  const s = spring(clamp(p));
  return (
    <div
      style={{
        width: size,
        height: size,
        flex: 'none',
        borderRadius: '50%',
        background: MATH.yellow.base,
        color: SURFACE.ink,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: FONT.display,
        fontWeight: 800,
        fontSize: size * 0.5,
        boxShadow: HARD_SHADOW('rgba(6,14,40,0.55)').replace('6px', `${Math.round(size * 0.07)}px`),
        transform: `scale(${s})`,
        opacity: clamp(p * 3),
        ...style,
      }}
    >
      {n}
    </div>
  );
};

// Merksatz: die einzige „Karte“ im System – ein gelber Balken links, sonst nur Typografie.
export const Takeaway: React.FC<Pos & {label?: string; children: React.ReactNode; p?: number; width?: number; size?: number}> = ({
  x,
  y,
  style,
  label = 'Merksatz',
  children,
  p = 1,
  width = 880,
  size = 50,
}) => {
  const bar = prog(p, 0, 0.6);
  return (
    <div
      style={{
        position: x !== undefined ? 'absolute' : 'relative',
        left: x,
        top: y,
        width,
        paddingLeft: 40,
        ...style,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 6,
          bottom: 6,
          width: 8,
          borderRadius: 4,
          background: MATH.yellow.base,
          transform: `scaleY(${bar})`,
          transformOrigin: 'top',
        }}
      />
      <div
        style={{
          fontFamily: FONT.mono,
          fontSize: TYPE.kicker,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: MATH.yellow.base,
          marginBottom: 14,
          ...rise(prog(p, 0.15, 0.5), 8),
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: FONT.display,
          fontWeight: 700,
          fontSize: size,
          lineHeight: 1.18,
          letterSpacing: '-0.02em',
          color: TEXT.primary,
          ...rise(prog(p, 0.25, 0.6)),
        }}
      >
        {children}
      </div>
    </div>
  );
};

// Kleines Label (Mono) für Objekte im Bild, in der Farbe des Objekts
export const Tag: React.FC<{children: React.ReactNode; color?: string; p?: number; style?: React.CSSProperties}> = ({
  children,
  color = TEXT.secondary,
  p = 1,
  style,
}) => (
  <span
    style={{
      fontFamily: FONT.mono,
      fontWeight: 500,
      fontSize: TYPE.label,
      letterSpacing: '0.06em',
      color,
      opacity: clamp(p),
      ...style,
    }}
  >
    {children}
  </span>
);

export const fadeScale = (p: number, from = 0.92) => ({opacity: clamp(p), transform: `scale(${lerp(from, 1, clamp(p))})`});
