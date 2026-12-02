// Logik und Geometrie für „Das Paradoxon der unerwarteten Hinrichtung“.
// 1) Rückwärtsinduktion über die Menge der möglichen Tage (mit Assertions).
// 2) Dominosteine in der Seitenansicht (x nach rechts, z nach oben): Stein i kippt um seine linke untere Kante
//    nach links und darf höchstens so weit kippen, bis er einen Stein links von ihm berührt.

export const DAYS = ['Mo', 'Di', 'Mi', 'Do', 'Fr'] as const;
export const N = DAYS.length;

/* ---------- Rückwärtsinduktion ---------- */

// Unter der Annahme K („er weiß an jedem Abend sicher, dass das Urteil stimmt“):
// Der letzte noch mögliche Tag wäre am Vorabend vorhersagbar, also fällt er weg. Wiederholen.
export const backwardInduction = (knows: boolean): number[][] => {
  let A = [0, 1, 2, 3, 4];
  const steps = [A];
  while (A.length > 0) {
    const last = A[A.length - 1];
    // Am Abend vor `last` ist nur `last` übrig. Mit K weiß er es → keine Überraschung → ausgeschlossen.
    // Ohne K kann er nicht ausschließen, dass der Richter sich irrt → er weiß nichts sicher → nichts fällt weg.
    if (!knows) break;
    A = A.filter((d) => d !== last);
    steps.push(A);
  }
  return steps;
};

const withK = backwardInduction(true);
const withoutK = backwardInduction(false);
if (withK.length !== 6 || withK[5].length !== 0) throw new Error('Induktion mit K muss bei ∅ enden');
if (withK.map((s) => s[s.length - 1]).slice(0, 5).join() !== '4,3,2,1,0') throw new Error('Reihenfolge Fr, Do, Mi, Di, Mo');
if (withoutK.length !== 1 || withoutK[0].length !== 5) throw new Error('Ohne K fällt kein Tag weg');
// K enthält das Urteil, das Ergebnis von K widerspricht dem Urteil (∅ = kein Tag möglich): K widerlegt sich selbst.

/* ---------- Dominogeometrie ---------- */

export const SLAB = {d: 0.7, h: 1.9, w: 0.95}; // Dicke (x), Höhe (z), Breite (y)
export const SPACING = 1.45; // Abstand der Drehkanten
export const pivotX = (i: number) => (i - 2) * SPACING; // Mi steht in der Mitte

type P2 = [number, number];

// Ecken eines Steins in der Seitenansicht bei Kippwinkel th (0 = stehend, π/2 = flach nach links)
export const slabCorners = (i: number, th: number): P2[] => {
  const px = pivotX(i);
  const c = Math.cos(th);
  const s = Math.sin(th);
  const loc: P2[] = [
    [0, 0],
    [SLAB.d, 0],
    [SLAB.d, SLAB.h],
    [0, SLAB.h],
  ];
  return loc.map(([u, v]) => [px + u * c - v * s, u * s + v * c]);
};

// Trennende-Achsen-Test für zwei konvexe Vierecke (mit kleiner Toleranz)
const overlap = (A: P2[], B: P2[]) => {
  for (const poly of [A, B]) {
    for (let k = 0; k < poly.length; k++) {
      const p = poly[k];
      const q = poly[(k + 1) % poly.length];
      const n: P2 = [q[1] - p[1], p[0] - q[0]];
      const pa = A.map((v) => v[0] * n[0] + v[1] * n[1]);
      const pb = B.map((v) => v[0] * n[0] + v[1] * n[1]);
      if (Math.max(...pa) <= Math.min(...pb) + 1e-6 || Math.max(...pb) <= Math.min(...pa) + 1e-6) return false;
    }
  }
  return true;
};

const MAXTH = Math.PI / 2;

// größter erlaubter Winkel von Stein i bei gegebenen Winkeln der Steine links davon
export const maxAngle = (i: number, left: number[]) => {
  const hits = (th: number) => {
    const me = slabCorners(i, th);
    for (let j = 0; j < i; j++) if (overlap(me, slabCorners(j, left[j]))) return true;
    return false;
  };
  if (!hits(MAXTH)) return MAXTH;
  // grob abtasten, dann halbieren
  let lo = 0;
  let hi = MAXTH;
  for (let k = 1; k <= 45; k++) {
    const th = (k / 45) * MAXTH;
    if (hits(th)) {
      hi = th;
      lo = ((k - 1) / 45) * MAXTH;
      break;
    }
  }
  for (let k = 0; k < 24; k++) {
    const m = (lo + hi) / 2;
    if (hits(m)) hi = m;
    else lo = m;
  }
  return lo;
};

// gewünschte Winkel (frei fallend) → tatsächliche Winkel mit Kontakt, von Montag aufwärts
export const solveChain = (want: number[]) => {
  const out: number[] = [];
  for (let i = 0; i < N; i++) out.push(Math.min(want[i], maxAngle(i, out)));
  return out;
};

// Kontaktwinkel gegen einen stehenden Nachbarn
export const LEAN = maxAngle(1, [0]);
const leanDeg = (LEAN * 180) / Math.PI;
if (leanDeg < 15 || leanDeg > 30) throw new Error(`Anlehnwinkel unplausibel: ${leanDeg}`);
// Liegende Kette: Montag flach, alle anderen angelehnt, keine Durchdringung
{
  const rest = solveChain([MAXTH, MAXTH, MAXTH, MAXTH, MAXTH]);
  if (Math.abs(rest[0] - MAXTH) > 1e-9) throw new Error('Montag liegt flach');
  for (let i = 1; i < N; i++) if (!(rest[i] > 0.6 && rest[i] < MAXTH)) throw new Error(`Stein ${i} lehnt nicht: ${rest[i]}`);
  for (let i = 0; i < N; i++) for (let j = 0; j < i; j++) if (overlap(slabCorners(i, rest[i] - 1e-3), slabCorners(j, rest[j]))) throw new Error('Durchdringung');
}
