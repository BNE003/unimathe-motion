// Animationsprimitive. Alles in Sekunden; Bewegung nur, wenn sie etwas erklärt.
import {useCurrentFrame} from 'remotion';
import {FPS} from './tokens';

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const mix = (a: number[], b: number[], t: number) => a.map((v, i) => lerp(v, b[i], t));

/* ---------- Kurven ---------- */
// „glide“: die UniMathe-Standardkurve. Kurzes Anlaufen, langes, sehr weiches Ankommen (kein Überschwingen).
export const glide = (t: number) => easeInOut(Math.pow(clamp(t), 0.78));
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
export const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp(t)));
export const easeIn = (t: number) => clamp(t) ** 3;

// Feder mit ca. 6 % Überschwingen (nur für kleine Elemente: Chips, Marker, Einrasten)
export const spring = (t: number) => {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return 1 - Math.exp(-8.96 * t) * (Math.cos(10 * t) + 0.896 * Math.sin(10 * t));
};

/* ---------- Zeit ---------- */
export const useT = () => useCurrentFrame() / FPS;

// Fortschritt 0..1 zwischen at und at + dur
export const prog = (t: number, at: number, dur: number, ease: (x: number) => number = glide) => ease(clamp((t - at) / dur));

// Einblenden bei at, Ausblenden bei out (beide optional weich)
export const life = (t: number, at: number, out = Infinity, inDur = 0.5, outDur = 0.4) =>
  prog(t, at, inDur, easeOut) * (1 - prog(t, out, outDur, easeIn));

// Impuls 0 → 1 → 0 (Einrasten, Aufleuchten)
export const bump = (t: number, at: number, dur: number) => {
  const x = (t - at) / dur;
  if (x <= 0 || x >= 1) return 0;
  return Math.sin(Math.PI * x) * (1 - x * 0.4);
};

// Versatz für das i-te Element einer Reihe
export const stagger = (i: number, gap = 0.08) => i * gap;
