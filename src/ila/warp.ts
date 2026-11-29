// Gitter unter einer beliebigen (auch nichtlinearen) Abbildung: jede Gitterlinie wird abgetastet.
import {Ctx} from '../ds/canvas3d/draw';
import {clamp} from '../ds/motion';
import {GRID_COLOR, P2, px, Win} from '../ima/kit2d';

export type Map2 = (p: P2) => P2;

export const drawWarpGrid = (
  ctx: Ctx,
  w: Win,
  f: Map2,
  o: {alpha: number; n?: number; colA?: string; colB?: string; width?: number; samples?: number; fadeR?: number},
) => {
  const {alpha, n = 8, colA = GRID_COLOR, colB = GRID_COLOR, width = 1.5, samples = 48, fadeR} = o;
  if (alpha <= 0.005) return;
  ctx.lineWidth = width;
  const line = (pt: (s: number) => P2, color: string, a: number) => {
    ctx.strokeStyle = color;
    ctx.globalAlpha = a;
    ctx.beginPath();
    for (let i = 0; i <= samples; i++) {
      const s = px(w, f(pt(-n + (2 * n * i) / samples)));
      if (i) ctx.lineTo(s[0], s[1]);
      else ctx.moveTo(s[0], s[1]);
    }
    ctx.stroke();
  };
  for (let k = -n; k <= n; k++) {
    const fd = fadeR ? clamp(1.2 - Math.abs(k) / fadeR) : 1;
    if (fd <= 0) continue;
    line((s) => [s, k], colA, alpha * fd);
    line((s) => [k, s], colB, alpha * fd);
  }
  ctx.globalAlpha = 1;
};
