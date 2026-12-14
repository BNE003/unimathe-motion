// Mathematik des Taylorreihen-Videos: Teilsummen um 0 (Bogenmaß), Deckungszone, Ziffern bei x = 1.
// Alle Zahlen, die im Video stehen, kommen von hier und werden beim Laden geprüft.

export const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));

// Koeffizient von x^k in der Reihe
export type Fn = 'sin' | 'cos' | 'exp';
export const coef = (f: Fn, k: number): number => {
  if (f === 'exp') return 1 / fact(k);
  if (f === 'sin') return k % 2 === 1 ? (((k - 1) / 2) % 2 === 0 ? 1 : -1) / fact(k) : 0;
  return k % 2 === 0 ? ((k / 2) % 2 === 0 ? 1 : -1) / fact(k) : 0;
};
export const exact = (f: Fn, x: number) => (f === 'sin' ? Math.sin(x) : f === 'cos' ? Math.cos(x) : Math.exp(x));

// Teilsumme bis Grad d; der letzte Term (Grad d) läuft mit Anteil s ∈ [0, 1] ein (fließende Verformung)
export const partial = (f: Fn, d: number, x: number, s = 1): number => {
  let sum = 0;
  let p = 1;
  for (let k = 0; k <= d; k++) {
    const c = coef(f, k);
    if (c !== 0) sum += (k === d ? s : 1) * c * p;
    p *= x;
  }
  return sum;
};

// Grade mit Term ≠ 0
export const degrees = (f: Fn, max: number) => Array.from({length: max + 1}, (_, k) => k).filter((k) => coef(f, k) !== 0);

// Deckungszone: größtes R, sodass |P − f| < TOL für alle |x| ≤ R (Abtastung 0,001)
export const TOL = 0.01;
export const zone = (f: Fn, d: number, s = 1, tol = TOL): [number, number] => {
  const side = (dir: number) => {
    let x = 0;
    while (x < 40 && Math.abs(partial(f, d, dir * (x + 0.001), s) - exact(f, dir * (x + 0.001))) < tol) x += 0.001;
    return dir * x;
  };
  return [side(-1), side(1)];
};

// Übergang zwischen zwei Teilsummen (Grad d0 → d1, Anteil s): fließende Verformung der Kurve
export const blend = (f: Fn, d0: number, d1: number, s: number, x: number) => {
  if (d0 < 0) return s * partial(f, d1, x);
  const a = partial(f, d0, x);
  return s >= 1 ? partial(f, d1, x) : a + s * (partial(f, d1, x) - a);
};
// Deckungszone des Übergangs (Schritt 0,002, zwischengespeichert)
const zcache = new Map<string, number>();
export const zoneBlend = (f: Fn, d0: number, d1: number, s: number, tol = TOL) => {
  const key = `${f}|${d0}|${d1}|${s.toFixed(3)}`;
  const hit = zcache.get(key);
  if (hit !== undefined) return hit;
  let x = 0;
  while (x < 40 && Math.abs(blend(f, d0, d1, s, x + 0.002) - exact(f, x + 0.002)) < tol && Math.abs(blend(f, d0, d1, s, -x - 0.002) - exact(f, -x - 0.002)) < tol) x += 0.002;
  zcache.set(key, x);
  return x;
};

// Dezimaldarstellung mit Komma, 10 Nachkommastellen wie auf dem Rechner
export const digits10 = (v: number) => v.toFixed(10).replace('.', ',');
export const SIN1 = digits10(Math.sin(1));
// Anzahl übereinstimmender Zeichen von links (inkl. „0,“)
export const matchLen = (a: string, b: string) => {
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return i;
};

/* ---------- Prüfungen ---------- */
const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error(`Taylor: ${msg}`);
};
check(SIN1 === '0,8414709848', `sin(1) = ${SIN1}`);
check(fact(3) === 6 && fact(5) === 120 && fact(7) === 5040, 'Fakultäten');
// Teilsummen bei x = 1 (Werte, die der Zähler zeigt)
const P1 = [1, 3, 5, 7, 9, 11, 13].map((d) => digits10(partial('sin', d, 1)));
check(P1.join(' ') === '1,0000000000 0,8333333333 0,8416666667 0,8414682540 0,8414710097 0,8414709846 0,8414709848', P1.join(' '));
check(matchLen(P1[5], SIN1) < 12 && P1[6] === SIN1, 'erst Grad 13 trifft alle 10 Stellen');
// Teilsummen stimmen mit der Reihe überein und konvergieren
for (const f of ['sin', 'cos', 'exp'] as Fn[]) for (const x of [-3, -1, 0.5, 2]) check(Math.abs(partial(f, 40, x) - exact(f, x)) < 1e-9, `${f}(${x})`);
check(Math.abs(partial('sin', 3, 2) - (2 - 8 / 6)) < 1e-12, 'x − x³/3!');
check(Math.abs(partial('sin', 5, 1, 0.5) - (1 - 1 / 6 + 0.5 / 120)) < 1e-12, 'Anteil s');
// Deckungszone wächst mit jedem Term
const Z = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25].map((d) => zone('sin', d)[1]);
Z.forEach((z, i) => check(i === 0 || z > Z[i - 1], `Zone wächst bei Grad ${2 * i + 1}`));
check(Math.abs(Z[0] - 0.39) < 0.01, `Zone x: ${Z[0]}`);
check(Z[12] > 9, `Zone Grad 25: ${Z[12]}`);
// symmetrisch (sin ist ungerade)
check(Math.abs(zone('sin', 7)[0] + zone('sin', 7)[1]) < 0.002, 'Zone symmetrisch');

export const ZONES = Z;
