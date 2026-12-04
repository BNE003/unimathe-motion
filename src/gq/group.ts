// Mathematik des Klausurvideos „Symmetrien eines Quadrats“. Alles hier wird beim Laden geprüft (Assertions).
// Ecken gegen den Uhrzeigersinn: 1 unten links, 2 unten rechts, 3 oben rechts, 4 oben links (Koordinaten mit y nach oben).
// Eine Abbildung g schickt Ecke i an den Platz, an dem vorher Ecke g(i) war. σ ∘ τ heißt: erst τ, dann σ.

export type Mat = [number, number, number, number]; // (a b; c d)
export type Perm = [number, number, number, number]; // Bild von 1..4

export const CORNER: [number, number][] = [
  [-1, -1],
  [1, -1],
  [1, 1],
  [-1, 1],
];

export const apply = (m: Mat, [x, y]: [number, number]): [number, number] => [m[0] * x + m[1] * y, m[2] * x + m[3] * y];
export const mul = (a: Mat, b: Mat): Mat => [a[0] * b[0] + a[1] * b[2], a[0] * b[1] + a[1] * b[3], a[2] * b[0] + a[3] * b[2], a[2] * b[1] + a[3] * b[3]];

export const rot = (deg: number): Mat => {
  const r = (deg * Math.PI) / 180;
  const c = Math.round(Math.cos(r) * 1e9) / 1e9;
  const s = Math.round(Math.sin(r) * 1e9) / 1e9;
  return [c, -s, s, c];
};

export type El = {key: string; tex: string; m: Mat; kind: 'rot' | 'ref'; deg?: number; axis?: 'v' | 'h' | 'd13' | 'd24'};
export const EL: Record<string, El> = {
  d0: {key: 'd0', tex: 'd_{0}', m: rot(0), kind: 'rot', deg: 0},
  d90: {key: 'd90', tex: 'd_{90}', m: rot(90), kind: 'rot', deg: 90},
  d180: {key: 'd180', tex: 'd_{180}', m: rot(180), kind: 'rot', deg: 180},
  d270: {key: 'd270', tex: 'd_{270}', m: rot(270), kind: 'rot', deg: 270},
  sv: {key: 'sv', tex: 's_{v}', m: [-1, 0, 0, 1], kind: 'ref', axis: 'v'},
  sh: {key: 'sh', tex: 's_{h}', m: [1, 0, 0, -1], kind: 'ref', axis: 'h'},
  s13: {key: 's13', tex: 's_{13}', m: [0, 1, 1, 0], kind: 'ref', axis: 'd13'},
  s24: {key: 's24', tex: 's_{24}', m: [0, -1, -1, 0], kind: 'ref', axis: 'd24'},
};

const near = (a: [number, number], b: [number, number]) => Math.abs(a[0] - b[0]) < 1e-9 && Math.abs(a[1] - b[1]) < 1e-9;
export const permOf = (m: Mat): Perm =>
  CORNER.map((p) => {
    const q = apply(m, p);
    const j = CORNER.findIndex((c) => near(c, q));
    if (j < 0) throw new Error('keine Symmetrie');
    return j + 1;
  }) as Perm;

export const compose = (s: Perm, t: Perm): Perm => t.map((ti) => s[ti - 1]) as Perm; // s ∘ t
const same = (a: Perm, b: Perm) => a.every((v, i) => v === b[i]);
const keyOf = (p: Perm, set: string[]) => set.find((k) => same(permOf(EL[k].m), p));

const assert = (c: boolean, msg: string) => {
  if (!c) throw new Error(`Gruppe: ${msg}`);
};

// Zweizeilenformen aus dem Plan
const EXPECT: Record<string, Perm> = {
  d0: [1, 2, 3, 4],
  d90: [2, 3, 4, 1],
  d180: [3, 4, 1, 2],
  d270: [4, 1, 2, 3],
  sv: [2, 1, 4, 3],
  sh: [4, 3, 2, 1],
  s13: [1, 4, 3, 2],
  s24: [3, 2, 1, 4],
};
Object.entries(EXPECT).forEach(([k, p]) => assert(same(permOf(EL[k].m), p), `${k} hat nicht ${p.join('')}`));

export const ROTS = ['d0', 'd90', 'd180', 'd270'];
export const SIX = [...ROTS, 'sv', 'sh'];
export const D4 = [...SIX, 's13', 's24'];

// alle 24 Permutationen von {1, 2, 3, 4}
export const S4: Perm[] = (() => {
  const out: Perm[] = [];
  const rec = (pre: number[]) => {
    if (pre.length === 4) out.push(pre as Perm);
    else [1, 2, 3, 4].filter((x) => !pre.includes(x)).forEach((x) => rec([...pre, x]));
  };
  rec([]);
  return out;
})();
assert(S4.length === 24, '|S4| ≠ 24');

const closedUnder = (set: string[]) => set.every((a) => set.every((b) => keyOf(compose(permOf(EL[a].m), permOf(EL[b].m)), set)));

// Teil a: Abgeschlossenheit, neutrales Element, Inverse
assert(closedUnder(ROTS), 'Drehungen nicht abgeschlossen');
ROTS.forEach((a) =>
  ROTS.forEach((b) => {
    const c = `d${((EL[a].deg ?? 0) + (EL[b].deg ?? 0)) % 360}`;
    assert(same(compose(permOf(EL[a].m), permOf(EL[b].m)), permOf(EL[c].m)), `${a}∘${b} ≠ ${c}`);
  }),
);
assert(same(compose(permOf(EL.d180.m), permOf(EL.d90.m)), permOf(EL.d270.m)), 'd180∘d90 ≠ d270');
assert(same(compose(permOf(EL.d270.m), permOf(EL.d90.m)), [1, 2, 3, 4]), 'd270∘d90 ≠ id');
assert(same(compose(permOf(EL.d180.m), permOf(EL.d180.m)), [1, 2, 3, 4]), 'd180∘d180 ≠ id');

// Teil b: Gegenbeispiel s_v ∘ d90 = s13 ∉ SIX
export const COUNTER = compose(permOf(EL.sv.m), permOf(EL.d90.m));
assert(same(COUNTER, permOf(EL.s13.m)), 'sv∘d90 ≠ s13');
assert(same(permOf(mul(EL.sv.m, EL.d90.m)), COUNTER), 'Matrix und Permutation passen nicht');
assert(!keyOf(COUNTER, SIX), 's13 liegt doch in der Sechsermenge');
assert(!closedUnder(SIX), 'Sechsermenge abgeschlossen?');

// Abschluss: D4 ist abgeschlossen (volle 8×8-Tafel), jede Spiegelung ist zu sich selbst invers
assert(closedUnder(D4), 'D4 nicht abgeschlossen');
D4.filter((k) => EL[k].kind === 'ref').forEach((k) => assert(same(compose(permOf(EL[k].m), permOf(EL[k].m)), [1, 2, 3, 4]), `${k} nicht involutiv`));
assert(new Set(D4.map((k) => permOf(EL[k].m).join(''))).size === 8, 'D4 hat nicht 8 Elemente');
