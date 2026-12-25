// Mathematik zum Video „Was ist eigentlich eine Determinante?“. Alle Bilder entstehen aus diesen Matrizen.
// Spalten: a = Bild von e₁, b = Bild von e₂. Zwischenbilder sind in jedem Moment echte lineare Abbildungen.
export type P = [number, number];
export type Mat = {a: P; b: P};
export const I: Mat = {a: [1, 0], b: [0, 1]};
export const A: Mat = {a: [3, 1], b: [1, 2]};
export const B: Mat = {a: [-2, 0], b: [0, 1]};
export const CC: Mat = {a: [2, 1], b: [4, 2]};

export const ap = (M: Mat, [x, y]: P): P => [M.a[0] * x + M.b[0] * y, M.a[1] * x + M.b[1] * y];
export const det = (M: Mat) => M.a[0] * M.b[1] - M.b[0] * M.a[1];
const mixP = (p: P, q: P, s: number): P => [p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s];
export const mixM = (M: Mat, N: Mat, s: number): Mat => ({a: mixP(M.a, N.a, s), b: mixP(M.b, N.b, s)});

export type Name = 'A' | 'B' | 'C';
// Weg von der Einheitsmatrix zur Zielmatrix, s = 0…1.
// A und B: (1−s)·I + s·M. C: b = 2s·a + (1−s)·a⊥/|a|² mit a = (1−s)e₁ + s·(2,1); damit gilt in jedem Bild det = 1 − s,
// das Quadrat wird also wirklich immer schmaler (die einfache Mischung würde erst bis 4/3 wachsen).
export const path = (n: Name, s: number): Mat => {
  if (n === 'A') return mixM(I, A, s);
  if (n === 'B') return mixM(I, B, s);
  const a = mixP(I.a, CC.a, s);
  const q = (1 - s) / (a[0] * a[0] + a[1] * a[1]);
  return {a, b: [2 * s * a[0] - q * a[1], 2 * s * a[1] + q * a[0]]};
};

// Vorschau im Hook: schräges Gitter, dann Zusammenfallen auf eine Gerade
export const H1: Mat = {a: [1.15, 0.15], b: [0.45, 1]};
export const H2: Mat = {a: [0.9, 0.45], b: [0.7, 0.35]};

// Zerlegung des Rechtecks 4 × 3 um das Parallelogramm von A: je zwei Teile gleicher Fläche
export const CUTS: {area: number; pts: P[]; dir: P; label: P}[][] = [
  [
    {area: 1.5, pts: [[0, 0], [3, 0], [3, 1]], dir: [0.25, -1], label: [2.12, 0.33]},
    {area: 1.5, pts: [[4, 3], [1, 3], [1, 2]], dir: [-0.25, 1], label: [1.88, 2.67]},
  ],
  [
    {area: 1, pts: [[0, 0], [1, 2], [0, 2]], dir: [-1, 0.2], label: [0.3, 1.4]},
    {area: 1, pts: [[4, 3], [3, 1], [4, 1]], dir: [1, -0.2], label: [3.7, 1.6]},
  ],
  [
    {area: 1, pts: [[3, 0], [4, 0], [4, 1], [3, 1]], dir: [0.7, -0.7], label: [3.5, 0.5]},
    {area: 1, pts: [[0, 2], [1, 2], [1, 3], [0, 3]], dir: [-0.7, 0.7], label: [0.5, 2.5]},
  ],
];

export const PT: P = [2, 0];
export const QT: P = [0, 1];

// 3D: Würfel → Spat
export type P3 = [number, number, number];
export const S3D: [P3, P3, P3] = [[1.55, 0.15, 0.1], [0.4, 1.35, 0.15], [0.35, 0.25, 1.35]];

/* ---------- Prüfungen ---------- */
const area = (p: P[]) => Math.abs(p.reduce((s, [x, y], i) => { const [u, v] = p[(i + 1) % p.length]; return s + x * v - u * y; }, 0)) / 2;
const near = (x: number, y: number, what: string) => {
  if (Math.abs(x - y) > 1e-9) throw new Error(`Mathematik: ${what}: ${x} ≠ ${y}`);
};
const SQ: P[] = [[0, 0], [1, 0], [1, 1], [0, 1]];
near(det(A), 5, 'det A');
near(det(B), -2, 'det B');
near(det(CC), 0, 'det C');
near(det(H2), 0, 'Vorschau fällt zusammen');
([['A', A], ['B', B], ['C', CC]] as [Name, Mat][]).forEach(([n, M]) => {
  [0, 1].forEach((e) => [0, 1].forEach((k) => {
    const Z = e ? M : I;
    near(path(n, e).a[k], Z.a[k], `Weg ${n}`);
    near(path(n, e).b[k], Z.b[k], `Weg ${n}`);
  }));
  for (let s = 0; s <= 1.0001; s += 0.05) near(area(SQ.map((p) => ap(path(n, s), p))), Math.abs(det(path(n, s))), `Fläche ${n} bei ${s}`);
});
for (let s = 0; s <= 1.0001; s += 0.05) near(det(path('C', s)), 1 - s, 'det auf dem Weg nach C');
[[0, 0], [3, 1], [4, 3], [1, 2]].forEach(([x, y], i) => {
  const p = ap(A, SQ[[0, 1, 2, 3][i]]);
  near(p[0], x, 'Ecke A');
  near(p[1], y, 'Ecke A');
});
for (let x = -14; x <= 14; x++) for (let y = -14; y <= 14; y++) { const p = ap(CC, [x, y]); near(p[1], p[0] / 2, 'Bild von C auf y = x/2'); }
near(ap(CC, PT)[0], 4, 'CP'); near(ap(CC, PT)[1], 2, 'CP'); near(ap(CC, QT)[0], 4, 'CQ'); near(ap(CC, QT)[1], 2, 'CQ');
CUTS.flat().forEach((c) => near(area(c.pts), c.area, 'Teilfläche'));
near(12 - CUTS.flat().reduce((s, c) => s + c.area, 0), 5, 'Rechteck minus Teilflächen');
