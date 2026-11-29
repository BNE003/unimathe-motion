// MA-V1: zwei Bühnenhälften. Links die Eingabeebene (x₁, x₂) mit den Geraden der Gleichungen,
// rechts die Ausgabeebene mit den Spaltenpfeilen. Der Probierpunkt x koppelt beide.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, easeOut, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {add, arrow2, dot2, drawAxes2, drawGrid, I2, L2, M2, mul, P2, px, ring2, sc, seg2, Win, withClip} from '../ima/kit2d';
import {A, A1, A2, B, LINE1, LINE2, SOL, X0, X1} from './math';
import {T} from './timeline';

export const LEFT: Win = {ox: 230, oy: 900, u: 150, clip: [110, 330, 890, 1010]};
export const RIGHT: Win = {ox: 1130, oy: 900, u: 70, clip: [1030, 300, 1830, 1010]};

// Probierpunkt x(t)
export const probe = (t: number): P2 => {
  const k1 = prog(t, T.zweimal + 0.2, 2.2);
  const k2 = prog(t, T.weiter + 0.3, Math.max(1.5, T.treffer + 1.2 - (T.weiter + 0.3)));
  return L2(L2(X0, X1, k1), SOL, k2);
};
export const leftA = (t: number) => prog(t, T.reveal, 0.8);
export const rightA = (t: number) => prog(t, T.spalten + 0.2, 1.0);
// Spalten: erst einzeln vom Ursprung, ab „anhängen“ Spitze an Fuß
export const chain = (t: number) => prog(t, T.anhaengen, 1.4);
export const s6 = (t: number) => life(t, T.ganze - 0.2, T.zwei, 0.9, 0.8);
export const dep = (t: number) => life(t, T.dieselbeR, T.kap7 + 1.6, 0.7, 0.8);

export const drawScene = (ctx: Ctx, t: number) => {
  const la = leftA(t);
  const ra = rightA(t);
  const x = probe(t);
  const xA = life(t, T.probier + 0.2, Infinity, 0.5);

  /* ---------- links: Zeilenbild ---------- */
  withClip(ctx, LEFT, () => {
    drawGrid(ctx, LEFT, I2, {alpha: 0.2 * la, n: 8});
    drawAxes2(ctx, LEFT, {alpha: la, x: [-0.7, 4.3], y: [-0.7, 3.8]});
    const g1 = prog(t, T.lineI, 1.4, easeOut);
    const g2 = prog(t, T.lineII, 1.4, easeOut);
    const onI = life(t, T.links21 - 0.2, T.weiter + 0.6, 0.5, 0.6);
    seg2(ctx, LEFT, LINE1[0], LINE1[1], {color: MATH.chalk.base, alpha: 0.9 * la, width: 4 + 2 * onI, glow: onI > 0.05, draw: g1});
    seg2(ctx, LEFT, LINE2[0], LINE2[1], {color: MATH.lavender.base, alpha: 0.95 * la, width: 4, draw: g2});
    // angedeuteter Schnittpunkt (S1), voller Schnittpunkt (S5)
    const hint = life(t, T.schnitt, T.probier + 0.6, 0.5, 0.6);
    dot2(ctx, LEFT, SOL, MATH.chalk.base, 0.35 * hint, 8, 1.2 * hint);
    // Probierpunkt
    const hit = bump(t, T.schnittP, 1.8);
    dot2(ctx, LEFT, x, '#FFFFFF', xA, 11, 0.8 + 1.6 * hit);
  });

  /* ---------- rechts: Spaltenbild ---------- */
  if (ra > 0) {
    // Trennlinie
    ctx.globalAlpha = 0.25 * ra;
    ctx.strokeStyle = MATH.mist.base;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(960, 330);
    ctx.lineTo(960, 990);
    ctx.stroke();
    ctx.globalAlpha = 1;
    withClip(ctx, RIGHT, () => {
      drawGrid(ctx, RIGHT, I2, {alpha: 0.16 * ra * (1 - 0.7 * s6(t)), n: 14});
      // S6: Spann der Spalten = ganze Ebene (schräges Gitter)
      const sp = s6(t) * (1 - 0.75 * dep(t));
      const Acol: M2 = [
        [A1[0], A2[0]],
        [A1[1], A2[1]],
      ];
      if (sp > 0) drawGrid(ctx, RIGHT, Acol, {alpha: 0.55 * sp, n: 8, colA: MATH.sky.base, colB: MATH.coral.base, width: 1.6});
      drawAxes2(ctx, RIGHT, {alpha: ra, x: [-0.7, 9.6], y: [-0.7, 8.8]});
      // Hilfslinien durch b (erster bzw. zweiter Eintrag)
      const h1 = life(t, T.stimmt, T.links + 0.5, 0.6, 0.6);
      const h2 = life(t, T.weiter, T.links + 0.5, 0.6, 0.6);
      seg2(ctx, RIGHT, [B[0], -0.6], [B[0], 8.8], {color: MATH.mint.base, alpha: 0.6 * h1, width: 2.5, dash: [10, 9]});
      seg2(ctx, RIGHT, [-0.6, B[1]], [9.6, B[1]], {color: MATH.mint.base, alpha: 0.6 * h2, width: 2.5, dash: [10, 9]});
      // b als Ring
      const bA = prog(t, T.spalten + 0.6, 0.6);
      ring2(ctx, RIGHT, B, MATH.mint.base, bA, 16 + 3 * bump(t, T.treffer + 0.9, 1.2), 4.5);
      // Spaltenpfeile
      const c1 = prog(t, T.sp1 + 0.2, 0.9, easeOut);
      const c2 = prog(t, T.sp2 + 0.2, 0.9, easeOut);
      const ch = chain(t);
      const w = ch > 0 ? x : X0;
      const a1end = sc(A1, 1 + (w[0] - 1) * ch);
      const a2len = 1 + (w[1] - 1) * ch;
      const a2from = L2([0, 0], a1end, ch);
      // Ergebnis Ax
      const tip = add(a1end, sc(A2, a2len));
      const resA = prog(t, T.spitze, 0.7);
      if (resA > 0) arrow2(ctx, RIGHT, [0, 0], tip, {color: MATH.mint.base, alpha: 0.85 * resA, width: 4, head: 20});
      if (c1 > 0) arrow2(ctx, RIGHT, [0, 0], sc(a1end, c1), {color: MATH.sky.base, alpha: ra, width: 6, head: 24, glow: 0.4});
      if (c2 > 0) arrow2(ctx, RIGHT, a2from, add(a2from, sc(A2, a2len * c2)), {color: MATH.coral.base, alpha: ra, width: 6, head: 24, glow: 0.4});
      if (resA > 0) dot2(ctx, RIGHT, tip, MATH.mint.base, resA, 8, 0.8 + 1.6 * bump(t, T.derselbe, 1.4) + 1.6 * bump(t, T.schnittP, 1.8));
      // Vergleich: zwei Spalten in dieselbe Richtung, Spann nur eine Gerade
      const d = dep(t);
      if (d > 0) {
        seg2(ctx, RIGHT, [-2, -4], [5, 10], {color: MATH.mist.base, alpha: 0.85 * d, width: 5});
        arrow2(ctx, RIGHT, [0, 0], [2, 4], {color: MATH.mist.base, alpha: d, width: 5, head: 20, dash: [12, 9]});
        arrow2(ctx, RIGHT, [0, 0], [1, 2], {color: MATH.chalk.base, alpha: d, width: 5, head: 20});
      }
    });
  }
  void mul;
  void A;
  void px;
  void clamp;
};
