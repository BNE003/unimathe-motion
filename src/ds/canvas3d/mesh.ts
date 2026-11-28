// Flächen als tiefensortierte Vierecke mit Licht an der Kamera (wie das Horn in „Gabriels Horn“):
// Rückseiten dunkel, Vorderseiten glasig oder deckend, Glanzlicht und Randlicht.
import {Cam, V2, V3, cross3, dot3, norm3, sub3} from './camera';
import {Ctx, css, mixRgb, poly, rgb} from './draw';

/* ---------- Matrizen (3×3) ---------- */
export type M3 = [[number, number, number], [number, number, number], [number, number, number]];
export const I3: M3 = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];
export const mulM3 = (M: M3, p: V3): V3 => [
  M[0][0] * p[0] + M[0][1] * p[1] + M[0][2] * p[2],
  M[1][0] * p[0] + M[1][1] * p[1] + M[1][2] * p[2],
  M[2][0] * p[0] + M[2][1] * p[1] + M[2][2] * p[2],
];
// (1−t)·I + t·M: jeder Eigenvektor von M bleibt in jedem Zwischenbild auf seiner Geraden
export const lerpM3 = (M: M3, t: number): M3 => M.map((row, i) => row.map((v, j) => (i === j ? 1 : 0) * (1 - t) + v * t)) as M3;
// Inverse Transponierte (für Normalen unter linearer Abbildung)
export const invT3 = (M: M3): M3 => {
  const [[a, b, c], [d, e, f], [g, h, i]] = M;
  const A = e * i - f * h;
  const B = -(d * i - f * g);
  const C = d * h - e * g;
  const det = a * A + b * B + c * C;
  const k = 1 / det;
  // Kofaktormatrix / det = (M⁻¹)ᵀ
  return [
    [A * k, B * k, C * k],
    [-(b * i - c * h) * k, (a * i - c * g) * k, -(a * h - b * g) * k],
    [(b * f - c * e) * k, -(a * f - c * d) * k, (a * e - b * d) * k],
  ];
};

/* ---------- Flächen ---------- */
export type Face = {pts: V2[]; depth: number; back: boolean; shade: number; spec: number; rim: number};

// Parametrische Fläche (u, v ∈ [0,1]²) → Vierecke; normal(u, v) liefert die äußere Normale
export const surfaceFaces = (
  cam: Cam,
  L: V3,
  pos: (u: number, v: number) => V3,
  nu: number,
  nv: number,
  normal?: (u: number, v: number) => V3,
): Face[] => {
  const out: Face[] = [];
  for (let i = 0; i < nu; i++) {
    for (let j = 0; j < nv; j++) {
      const u0 = i / nu;
      const u1 = (i + 1) / nu;
      const v0 = j / nv;
      const v1 = (j + 1) / nv;
      const q = [pos(u0, v0), pos(u1, v0), pos(u1, v1), pos(u0, v1)];
      if (q.some((p) => cam.depth(p) < 0.3)) continue;
      const ctr: V3 = [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2, (q[0][2] + q[2][2]) / 2];
      const n = normal ? norm3(normal((u0 + u1) / 2, (v0 + v1) / 2)) : norm3(cross3(sub3(q[1], q[0]), sub3(q[3], q[0])));
      const vdir = norm3(sub3(cam.pos, ctr));
      const facing = dot3(n, vdir);
      const back = facing < 0;
      const nn: V3 = back ? [-n[0], -n[1], -n[2]] : n;
      const diff = Math.max(0, dot3(nn, L));
      const h = norm3([L[0] + vdir[0], L[1] + vdir[1], L[2] + vdir[2]]);
      out.push({
        pts: q.map((p) => cam.p(p)),
        depth: cam.depth(ctr),
        back,
        shade: diff,
        spec: Math.pow(Math.max(0, dot3(nn, h)), 28),
        rim: Math.pow(1 - Math.abs(facing), 3),
      });
    }
  }
  return out.sort((a, b) => b.depth - a.depth);
};

// Glas: Rückseiten dunkel und fast deckend, Vorderseiten hell mit Glanz, Randlicht in der Akzentfarbe
export type GlassStyle = {glass: string; dark: string; rimColor: string; front: number; back: number};
export const drawGlass = (ctx: Ctx, faces: Face[], which: 'back' | 'front', s: GlassStyle, alpha: number) => {
  if (alpha <= 0) return;
  const G = rgb(s.glass);
  const DK = rgb(s.dark);
  const RC = rgb(s.rimColor);
  ctx.globalCompositeOperation = 'source-over';
  ctx.lineWidth = 0.8;
  for (const f of faces) {
    if ((which === 'back') !== f.back) continue;
    let col: number[];
    if (f.back) {
      col = mixRgb(DK.map((v) => v * 0.6), DK, 0.3 + 0.7 * f.shade);
      ctx.globalAlpha = alpha * s.back;
    } else {
      col = mixRgb(G.map((v) => v * 0.16), G, 0.12 + 0.88 * f.shade);
      col = mixRgb(col, [255, 255, 255], f.spec * 0.75);
      col = mixRgb(col, RC, f.rim * 0.3);
      ctx.globalAlpha = alpha * Math.min(1, s.front + f.rim * 0.35 + f.spec * 0.3);
    }
    ctx.fillStyle = css(col);
    ctx.strokeStyle = css(col);
    poly(ctx, f.pts);
    ctx.fill();
    ctx.stroke();
  }
};

// Ellipsoid = Bild der Einheitskugel (Radius r) unter M; Normalen über (M⁻¹)ᵀ
export const ellipsoidFaces = (cam: Cam, L: V3, M: M3, r = 1, nu = 56, nv = 28, center: V3 = [0, 0, 0]) => {
  const N = invT3(M);
  const sph = (u: number, v: number): V3 => {
    const a = u * Math.PI * 2;
    const b = v * Math.PI;
    return [Math.sin(b) * Math.cos(a), Math.sin(b) * Math.sin(a), Math.cos(b)];
  };
  return surfaceFaces(
    cam,
    L,
    (u, v) => {
      const p = mulM3(M, sph(u, v));
      return [center[0] + p[0] * r, center[1] + p[1] * r, center[2] + p[2] * r];
    },
    nu,
    nv,
    (u, v) => mulM3(N, sph(u, v)),
  );
};

// Gleichmäßig verteilte Punkte auf der Einheitskugel (Fibonacci), z. B. für Vektorfelder
export const fibSphere = (n: number): V3[] => {
  const pts: V3[] = [];
  const g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const z = 1 - (2 * (i + 0.5)) / n;
    const r = Math.sqrt(1 - z * z);
    pts.push([r * Math.cos(g * i), r * Math.sin(g * i), z]);
  }
  return pts;
};
