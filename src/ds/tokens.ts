// UniMathe In-App-Designsystem „Blaupause“ – Design-Tokens
// Querformat 16:9 für Lernvideos in der App. Alle Komponenten in src/ds/ lesen nur von hier.

export const W = 1920;
export const H = 1080;
export const FPS = 60;

/* ---------- Flächen ---------- */
// Bühne: hier läuft die Mathematik, minutenlang ruhig. Markenfläche: nur Titel, Kapitel, Zusammenfassung.
export const SURFACE = {
  stage: '#0A1430', // tiefes Navy
  stageLift: '#13214A', // Lichtfleck der Bühne
  stageGrid: 'rgba(108,150,255,0.085)', // feines Raster auf der Bühne
  stageGridMajor: 'rgba(108,150,255,0.16)',
  brand: '#1F6BFF', // UniMathe-Blau (Website)
  brandDeep: '#1858E0',
  brandGrid: 'rgba(255,255,255,0.13)',
  brandGridMajor: 'rgba(255,255,255,0.22)',
  ink: '#0B1530', // Text auf Gelb
};

/* ---------- Farben für mathematische Objekte ----------
   Regel: ein Objekt behält seine Farbe in Bild UND Formel.
   Gelb ist reserviert für Erkenntnis (in der Demo: Eigenrichtung). */
export type Tone = {base: string; soft: string; glow: string};
const tone = (base: string, r: number, g: number, b: number): Tone => ({
  base,
  soft: `rgba(${r},${g},${b},0.16)`,
  glow: `rgba(${r},${g},${b},0.55)`,
});
export const MATH = {
  yellow: tone('#FFD43B', 255, 212, 59),
  coral: tone('#FF7A59', 255, 122, 89),
  mint: tone('#2ED3B7', 46, 211, 183),
  sky: tone('#6CB8FF', 108, 184, 255),
  lavender: tone('#A99BFF', 169, 155, 255),
  chalk: tone('#E9EDF8', 233, 237, 248),
  mist: tone('#7F8BB3', 127, 139, 179),
};
export type ToneName = keyof typeof MATH;

/* ---------- Text ---------- */
export const TEXT = {
  primary: '#F2F5FD',
  secondary: 'rgba(225,232,250,0.68)',
  tertiary: 'rgba(225,232,250,0.42)',
  onBrand: '#FFFFFF',
  onBrand2: 'rgba(255,255,255,0.78)',
  onYellow: SURFACE.ink,
};

/* ---------- Typografie (Pixel bei 1080p) ----------
   Mindestgrößen für Smartphones quer: Fließtext 34, Labels 28, Formeln 60. */
export const TYPE = {
  hero: 168, // Titel auf der Markenfläche
  h1: 104,
  h2: 72,
  lead: 44,
  body: 36,
  label: 28,
  kicker: 26,
  tex: 72, // Standard-Formelgröße
  texSmall: 60,
  texLarge: 96,
};

/* ---------- Raum ---------- */
export const SAFE = 96; // Rand, in dem kein Text liegt
export const GRID = 60; // Rastermaß in px (die Website nutzt ein ähnlich großes Raster)
export const SP = {xs: 8, s: 16, m: 24, l: 40, xl: 64, xxl: 96};
export const RADIUS = {s: 10, m: 18, l: 28, pill: 999};

/* ---------- Schatten & Licht ---------- */
// Harte Versatzkante wie bei den Website-Buttons, nur für gelbe Elemente
export const HARD_SHADOW = (c = 'rgba(11,21,48,0.85)') => `0 6px 0 ${c}`;
export const SOFT_SHADOW = '0 24px 60px rgba(3,8,28,0.45), 0 4px 14px rgba(3,8,28,0.35)';
