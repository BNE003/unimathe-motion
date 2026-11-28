// Flächen: Bühne (Navy, Mathematik) und Markenfläche (UniMathe-Blau, Titel/Kapitel/Zusammenfassung).
// Signatur: Das Raster ist nie Deko allein – es wird zum Koordinatengitter (GridLayer mit Ursprung und Maß).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {GRID, H, SURFACE, W} from './tokens';

type GridProps = {
  origin?: [number, number]; // Pixel, durch den die Rasterlinien gehen (Ursprung des Koordinatensystems)
  step?: number; // Rastermaß in Pixeln
  color?: string;
  majorColor?: string;
  majorEvery?: number; // jede n-te Linie kräftiger (0 = keine)
  opacity?: number;
  axes?: string | null; // Farbe der Achsen durch den Ursprung
};

export const GridLayer: React.FC<GridProps> = ({
  origin = [W / 2, H / 2],
  step = GRID,
  color = SURFACE.stageGrid,
  majorColor = SURFACE.stageGridMajor,
  majorEvery = 0,
  opacity = 1,
  axes = null,
}) => {
  if (opacity <= 0 || step < 2) return null;
  const lines: React.ReactNode[] = [];
  const kx0 = Math.ceil(-origin[0] / step);
  const kx1 = Math.floor((W - origin[0]) / step);
  const ky0 = Math.ceil(-origin[1] / step);
  const ky1 = Math.floor((H - origin[1]) / step);
  const isMajor = (k: number) => majorEvery > 0 && k % majorEvery === 0;
  for (let k = kx0; k <= kx1; k++) {
    const x = origin[0] + k * step;
    lines.push(<line key={`x${k}`} x1={x} x2={x} y1={0} y2={H} stroke={isMajor(k) ? majorColor : color} strokeWidth={1.5} />);
  }
  for (let k = ky0; k <= ky1; k++) {
    const y = origin[1] + k * step;
    lines.push(<line key={`y${k}`} y1={y} y2={y} x1={0} x2={W} stroke={isMajor(k) ? majorColor : color} strokeWidth={1.5} />);
  }
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity}}>
      {lines}
      {axes && (
        <>
          <line x1={0} x2={W} y1={origin[1]} y2={origin[1]} stroke={axes} strokeWidth={2.5} />
          <line y1={0} y2={H} x1={origin[0]} x2={origin[0]} stroke={axes} strokeWidth={2.5} />
        </>
      )}
    </svg>
  );
};

// Bühne: tiefes Navy mit weichem Lichtfleck. Raster optional (bei Koordinatenszenen ist das Gitter das Raster).
export const Stage: React.FC<{grid?: boolean | GridProps; light?: [number, number]; children?: React.ReactNode}> = ({
  grid = true,
  light = [W * 0.62, H * 0.38],
  children,
}) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse 1300px 900px at ${light[0]}px ${light[1]}px, ${SURFACE.stageLift} 0%, rgba(19,33,74,0.35) 45%, rgba(10,20,48,0) 80%), ${SURFACE.stage}`,
    }}
  >
    {grid && <GridLayer {...(typeof grid === 'object' ? grid : {})} />}
    <Vignette />
    {children}
  </AbsoluteFill>
);

// Markenfläche: UniMathe-Blau mit weißem Raster wie auf der Website
export const BrandSurface: React.FC<{grid?: GridProps; children?: React.ReactNode; style?: React.CSSProperties}> = ({
  grid,
  children,
  style,
}) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse 1400px 1000px at 30% 20%, #2A78FF 0%, ${SURFACE.brand} 50%, ${SURFACE.brandDeep} 100%)`,
      ...style,
    }}
  >
    <GridLayer color={SURFACE.brandGrid} majorColor={SURFACE.brandGridMajor} {...grid} />
    {children}
  </AbsoluteFill>
);

export const Vignette: React.FC<{strength?: number}> = ({strength = 1}) => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      background: `radial-gradient(ellipse 75% 70% at 50% 50%, rgba(4,8,24,0) 60%, rgba(4,8,24,${0.55 * strength}) 100%)`,
    }}
  />
);

// Kreisförmige Enthüllung (z. B. Bühne wächst aus dem Ursprung in die Markenfläche hinein)
export const CircleReveal: React.FC<{at: [number, number]; r: number; children: React.ReactNode}> = ({at, r, children}) => (
  <AbsoluteFill style={{clipPath: `circle(${Math.max(0, r)}px at ${at[0]}px ${at[1]}px)`}}>{children}</AbsoluteFill>
);
