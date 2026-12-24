// Kurzer Schritt nach 3D: Einheitswürfel → Spat. Echte lineare Abbildung im Raum, parallele Projektion, Licht an der Kamera.
import React, {useLayoutEffect, useRef} from 'react';
import {C, H, W} from '../theme';
import {clamp, easeInOutCubic, lerp} from '../math';
import {useSec} from '../ui';
import {mix, rgba} from './kit';
import {P, P3, S3D} from './linear';
import {BL, TQ, YE} from './Plane';
import {T} from './timeline';

const e01 = (t: number, at: number, d: number) => easeInOutCubic(clamp((t - at) / d));
export const raumO = (t: number) => e01(t, T.raum + 0.15, 0.45) * (1 - e01(t, T.cta - 0.5, 0.35));
const dotp = (p: P3, q: P3) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
const FACES = [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]];

export const Space: React.FC = () => {
  const t = useSec();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);
    const o = raumO(t);
    if (o <= 0.005) return;
    const s = e01(t, T.spat, 1.75);
    const E: P3[] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    const M = E.map((e, i) => e.map((v, k) => lerp(v, S3D[i][k], s)) as P3);
    const ap3 = (p: P3): P3 => [0, 1, 2].map((k) => M[0][k] * p[0] + M[1][k] * p[1] + M[2][k] * p[2]) as P3;
    const yaw = -0.62 + 0.16 * (t - T.raum) * 0.35;
    const pit = 0.42;
    const right: P3 = [Math.cos(yaw), Math.sin(yaw), 0];
    const fwd: P3 = [-Math.sin(yaw) * Math.cos(pit), Math.cos(yaw) * Math.cos(pit), -Math.sin(pit)];
    const up: P3 = [-Math.sin(yaw) * Math.sin(pit), Math.cos(yaw) * Math.sin(pit), Math.cos(pit)];
    const u = lerp(300, 262, s);
    const pr = (p: P3): P => {
      const q = p.map((v, k) => v - [0.5, 0.5, 0.35][k] * lerp(1, 1.75, s)) as P3;
      return [520 + u * dotp(q, right), 930 - u * dotp(q, up)];
    };
    const line = (p: P3, q: P3) => {
      const [a, b] = [pr(p), pr(q)];
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.stroke();
    };
    ctx.globalAlpha = o;
    // Bodengitter wird mit abgebildet
    ctx.lineWidth = 1.8;
    for (let k = -4; k <= 5; k++) {
      ctx.strokeStyle = rgba(BL, 0.34 * (1 - Math.abs(k - 0.5) / 6));
      line(ap3([-4, k, 0]), ap3([5, k, 0]));
      ctx.strokeStyle = rgba(YE, 0.28 * (1 - Math.abs(k - 0.5) / 6));
      line(ap3([k, -4, 0]), ap3([k, 5, 0]));
    }
    const V: P3[] = Array.from({length: 8}, (_, i) => ap3([i & 1, (i >> 1) & 1, (i >> 2) & 1]));
    const mid = ap3([0.5, 0.5, 0.5]);
    const col = mix(BL, TQ, s);
    FACES.map((f) => {
      const p = f.map((i) => V[i]);
      const c = [0, 1, 2].map((k) => p.reduce((a, q) => a + q[k], 0) / 4) as P3;
      const a = p[1].map((v, k) => v - p[0][k]);
      const b = p[3].map((v, k) => v - p[0][k]);
      let n: P3 = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
      const L = Math.hypot(...n) * Math.sign(dotp(n, c.map((v, k) => v - mid[k]) as P3));
      n = n.map((v) => v / L) as P3;
      return {p, z: dotp(c, fwd), front: -dotp(n, fwd), li: clamp(0.25 + 0.75 * Math.max(0, -dotp(n, fwd) * 0.55 + dotp(n, up) * 0.55 - dotp(n, right) * 0.2))};
    })
      .sort((a, b) => b.z - a.z)
      .forEach(({p, front, li}) => {
        ctx.beginPath();
        p.forEach((q, i) => {
          const [x, y] = pr(q);
          if (i) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        });
        ctx.closePath();
        ctx.fillStyle = front > 0 ? rgba(mix(C.bg, col, 0.3 + 0.7 * li), 0.72) : rgba(col, 0.12);
        ctx.fill();
        ctx.strokeStyle = rgba(front > 0 ? '#E9FFFF' : col, front > 0 ? 0.85 : 0.35);
        ctx.lineWidth = front > 0 ? 3.5 : 2;
        ctx.lineJoin = 'round';
        ctx.stroke();
      });
    // Kanten vom Ursprung: Bilder der drei Basisvektoren
    M.forEach((v, i) => {
      const q0 = pr([0, 0, 0]);
      const q1 = pr(v);
      const L = Math.hypot(q1[0] - q0[0], q1[1] - q0[1]);
      const d = [(q1[0] - q0[0]) / L, (q1[1] - q0[1]) / L];
      const c = [BL, YE, C.txt][i];
      ctx.save();
      ctx.strokeStyle = c;
      ctx.fillStyle = c;
      ctx.shadowColor = c;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(q0[0], q0[1]);
      ctx.lineTo(q1[0] - d[0] * 22, q1[1] - d[1] * 22);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(q1[0], q1[1]);
      ctx.lineTo(q1[0] - d[0] * 28 - d[1] * 15, q1[1] - d[1] * 28 + d[0] * 15);
      ctx.lineTo(q1[0] - d[0] * 28 + d[1] * 15, q1[1] - d[1] * 28 - d[0] * 15);
      ctx.fill();
      ctx.restore();
    });
  }, [t]);
  return <canvas ref={ref} width={W} height={H} style={{position: 'absolute', left: 0, top: 0}} />;
};
