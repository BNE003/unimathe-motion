// VR-V4: Kamera und Welt pro Zeitpunkt. Bausteine aus src/ivr2/world.ts (gleiches Aussehen wie VR-V2).
import {CamP, camPath, makeCam, V3} from '../ds/canvas3d/camera';
import {arrow3, Ctx, dust, glowStroke, mixHex, path3, seg3} from '../ds/canvas3d/draw';
import {bump, clamp, easeOut, lerp, life, prog} from '../ds/motion';
import {MATH} from '../ds/tokens';
import {dashed, dot, drawColumn, drawFloor, drawParamEdge, drawPlane, GLASS_E, paramFaces, rectParam} from '../ivr2/world';
import {B1, B2, DIR, E1, E2, EZ, eOf, heightE, heightRot, lineDirRot, MORE, VV} from './math';
import {T} from './timeline';

/* ---------- Kamera ---------- */
export const ORIGIN: [number, number] = [1290, 560];
export const U_TOP = 105;
const CAM_TOP: CamP = {th: 90, ph: 270, tg: [0, 0, 0], D: 40, u: U_TOP, cx: ORIGIN[0], cy: ORIGIN[1]};
const CAM_A: CamP = {th: 28, ph: 248, tg: [0, 0, 0], D: 12, u: 68, cx: 1400, cy: 560};
const CAM_S: CamP = {th: 26, ph: 262, tg: [0, 0, 0], D: 12, u: 68, cx: 1400, cy: 560}; // Schnittgerade seitlich
const CAM_V: CamP = {th: 20, ph: 202, tg: [0.7, 2.5, 3.1], D: 13, u: 82, cx: 1390, cy: 520}; // v und e zugleich
const CAM_5: CamP = {th: 26, ph: 252, tg: [0.3, 0.2, 0.35], D: 10, u: 150, cx: 1400, cy: 600}; // Richtungen nah
const CAM_7: CamP = {th: 24, ph: 206, tg: [0.6, 1.3, 2.7], D: 11, u: 104, cx: 1400, cy: 540};
const CAM_6: CamP = {th: 34, ph: 248, tg: [0, 0, 0], D: 12, u: 66, cx: 1400, cy: 560}; // Lot von schräg oben

export const camAt = (t: number) =>
  makeCam(
    camPath(
      CAM_TOP,
      [
        {at: T.tilt, dur: 3.4, cam: CAM_A},
        {at: T.gerade - 0.3, dur: 3.0, cam: CAM_S},
        {at: T.erreicht, dur: 3.0, cam: CAM_V},
        {at: T.zaehlen - 0.2, dur: 2.4, cam: CAM_5},
        {at: T.mehr, dur: 2.6, cam: CAM_6},
        {at: T.ersetzen, dur: 3.0, cam: CAM_7},
      ],
      t,
    ),
  );

/* ---------- Zustände ---------- */
export const phiAt = (t: number) => {
  const go = prog(t, T.dreht - 0.6, 4.2);
  const back = prog(t, T.s6End + 0.3, 2.2);
  return ((Math.PI * 80) / 180) * (go - back);
};
// Gleitparameter t der Zerlegung (S4): zwei Zyklen hin und her, danach t = 0
export const glideT = (t: number) => {
  const s = t - (T.verschieben + 0.5);
  if (s <= 0) return 0;
  const env = prog(t, T.verschieben + 0.5, 0.8) * (1 - prog(t, T.beiden + 1.6, 1.2));
  return 1.3 * Math.sin((2 * Math.PI * s) / 3.6) * env;
};
// Zucken des E-Anteils in S7 (zeigt: nichts gibt nach)
export const jiggle = (t: number) => 0.45 * Math.sin((2 * Math.PI * (t - T.nichts)) / 1.1) * bump(t, T.nichts, 2.2);

export const yMax = (t: number) => lerp(2.5, 5.6, prog(t, T.erreicht, 1.6) - prog(t, T.zaehlen, 1.4));
export const wEmph = (t: number) => prog(t, T.bodenW, 0.8) * (1 - prog(t, T.ersetzen, 1.2));
export const lineA = (t: number) => prog(t, T.gerade + 0.2, 1.6, easeOut) * (1 - prog(t, T.ersetzen + 0.6, 1.2)) + 0.6 * prog(t, T.s8, 1.0);
export const s3A = (t: number) => life(t, T.nimm, T.zaehlen, 0.6, 0.8);

const sc = (v: V3, k: number): V3 => [v[0] * k, v[1] * k, v[2] * k];
const ad = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const L3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

const W_GLASS = {glass: '#7FA2FF', dark: '#16224E', rimColor: MATH.sky.base, front: 0.07, back: 0.07};

export const drawScene = (ctx: Ctx, t: number) => {
  const cam = camAt(t);
  const phi = phiAt(t);
  const hE = phi === 0 ? heightE : heightRot(phi);
  const w = wEmph(t);
  const floorA = (0.34 + 0.2 * w) * prog(t, T.reveal - 0.3, 0.5);
  const eIn = prog(t, T.unsereE, 1.0);
  const eA = eIn * lerp(1, 0.3, prog(t, T.zaehlen, 1) - prog(t, T.mehr, 1));
  const ym = yMax(t);
  const R = 2.5;

  /* Boden W */
  drawFloor(ctx, cam, {alpha: floorA, n: 7, fadeR: 7});
  if (w > 0) drawPlane(ctx, paramFaces(cam, rectParam(() => 0, -3, 3, -3, Math.max(3, ym)), 6), W_GLASS, w);

  /* Achsen; in S7 wird die z-Achse zu Z (Lavendel) */
  const axA = prog(t, T.reveal, 0.8);
  const zLav = prog(t, T.ersetzen, 1.2);
  ctx.strokeStyle = MATH.mist.base;
  ctx.lineWidth = 2.6;
  ctx.globalAlpha = 0.85 * axA;
  seg3(ctx, cam, [-3.4, 0, 0], [3.4, 0, 0]);
  seg3(ctx, cam, [0, -3.4, 0], [0, 3.4, 0]);
  const zLen = prog(t, T.tilt + 1.5, 1.4, easeOut);
  ctx.globalAlpha = 0.85 * axA * (1 - zLav);
  seg3(ctx, cam, [0, 0, -4.5 * zLen], [0, 0, 5.5 * zLen]);
  if (zLav > 0) glowStroke(ctx, path3(cam, [[0, 0, -4.8], [0, 0, 7.2]]), MATH.lavender.base, zLav, 3.2);
  ctx.globalAlpha = 1;

  /* Säulen (S2): kurz und gedämpft, die Höhe-0-Säulen leuchten */
  const colA = life(t, T.inE, T.schnitt + 0.6, 0.6, 1.0);
  if (colA > 0) {
    for (let x = -2; x <= 2; x++)
      for (let y = -2; y <= 2; y++) {
        const h = heightE(x, y);
        const g = prog(t, T.inE + (x + y + 4) * 0.06, 0.9, easeOut);
        if (h === 0) continue;
        drawColumn(ctx, cam, x, y, h, {alpha: colA * (h > 0 ? 0.45 : 0.3), grow: g, color: h > 0 ? '#C8D1EE' : MATH.mist.base, width: 2.2, dot: 5});
      }
  }
  // Säule über (1, 2) in S7
  const col12 = life(t, T.saeule, T.s8, 0.6, 0.8);
  if (col12 > 0) drawColumn(ctx, cam, 1, 2, 3, {alpha: col12, grow: prog(t, T.saeule, 1.0, easeOut), color: MATH.chalk.base, width: 3.6, dot: 0, glow: 0.4 + bump(t, T.saeule, 1.6)});

  /* Ebene E (bzw. gedrehte Ebene U) */
  if (eA > 0) {
    const pos = phi === 0 ? rectParam(hE, -R, R, -R, ym) : rectParamRot(phi, R);
    drawPlane(ctx, paramFaces(cam, pos, 10), GLASS_E, eA);
    drawParamEdge(ctx, cam, pos, {color: MATH.chalk.base, alpha: 0.7 * eA, width: 2});
  }
  // Boden über E (wo E unter dem Boden liegt) noch einmal zart
  if (eA > 0.05) drawFloor(ctx, cam, {alpha: floorA * 0.6 * eA, n: 7, fadeR: 7, keep: (x, y) => hE(x, y) < 0});

  /* Höhe-0-Säulen und Schnittgerade (gelb) */
  const zeroA = life(t, T.beides, T.schnitt + 0.6, 0.5, 1.0);
  for (let x = -2; x <= 2; x++) if (zeroA > 0) dot(ctx, cam, [x, -x, 0], MATH.chalk.base, zeroA, 8, 0.9 + bump(t, T.beides + 0.2 + (x + 2) * 0.12, 0.8));
  const la = lineA(t);
  if (la > 0) {
    const d = phi === 0 ? DIR : lineDirRot(phi);
    const n = Math.hypot(d[0], d[1]);
    const u: V3 = [d[0] / n, d[1] / n, 0];
    const draw = prog(t, T.gerade + 0.2, 1.6, easeOut);
    const L = 3.6 * Math.max(draw, t > T.mehr ? 1 : 0);
    glowStroke(ctx, path3(cam, [sc(u, -L), sc(u, L)]), MATH.yellow.base, Math.min(1, la) * (1 + 0.8 * bump(t, T.gelben, 1.6) + 0.6 * bump(t, T.inBeiden, 1.6)), 3.2);
    if (prog(t, T.punkt, 0.5) > 0 && t < T.erreicht + 1) dot(ctx, cam, [1, -1, 0], MATH.yellow.base, life(t, T.punkt, T.erreicht, 0.5, 0.8), 9, 1);
  }

  /* S3/S4: v = e + w, Gleiten entlang der Höhenlinie */
  const a3 = s3A(t);
  if (a3 > 0) {
    const gt = glideT(t);
    const e = eOf(gt);
    const glideLine = life(t, T.verschieben, T.zaehlen, 0.7, 0.8);
    if (glideLine > 0) {
      const col = mixHex(MATH.sky.base, MATH.yellow.base, bump(t, T.gelben, 1.6));
      dashed(ctx, cam, eOf(-2.2), eOf(2.2), col, glideLine * 0.95, 3, [14, 10]);
    }
    // Lot von v zum Boden (Orientierung)
    dashed(ctx, cam, VV, [VV[0], VV[1], 0], MATH.mist.base, a3 * 0.6 * (1 - prog(t, T.verschieben, 1)), 2);
    const up = prog(t, T.hoehe, 2.2);
    if (up > 0) arrow3(ctx, cam, [0, 0, 0], L3([0, 0, 0], e, up), {color: MATH.sky.base, alpha: a3, width: 0.07, head: 0.3, glow: 0.35});
    const side = prog(t, T.waag, 1.4);
    if (side > 0) arrow3(ctx, cam, e, L3(e, VV, side), {color: MATH.chalk.base, alpha: a3, width: 0.07, head: 0.3, glow: 0.3});
    const sum = prog(t, T.alsoV, 1.2);
    if (sum > 0) arrow3(ctx, cam, [0, 0, 0], L3([0, 0, 0], VV, sum), {color: MATH.mint.base, alpha: a3 * 0.9, width: 0.06, head: 0.28});
    dot(ctx, cam, VV, MATH.mint.base, a3, 11, 0.9);
    if (up >= 1) dot(ctx, cam, e, MATH.sky.base, a3, 8, 0.5);
    // weitere Punkte: schnell, ohne Zahlen
    MORE.forEach(({p, e: e2}, i) => {
      const at = T.klappt + 0.3 + i * 1.1;
      const a = life(t, at, T.ganzer + 1.2, 0.3, 0.6) * a3;
      if (a <= 0) return;
      dot(ctx, cam, p, MATH.mint.base, a, 8, 0.6);
      const k1 = prog(t, at + 0.2, 0.6);
      const k2 = prog(t, at + 0.7, 0.5);
      if (k1 > 0) arrow3(ctx, cam, [0, 0, 0], L3([0, 0, 0], e2, k1), {color: MATH.sky.base, alpha: a * 0.85, width: 0.05, head: 0.22});
      if (k2 > 0) arrow3(ctx, cam, e2, L3(e2, p, k2), {color: MATH.chalk.base, alpha: a * 0.85, width: 0.05, head: 0.22});
    });
  }

  /* S5: Richtungen zählen */
  const a5 = life(t, T.eZwei, T.mehr + 0.4, 0.6, 0.8);
  if (a5 > 0) {
    const gB = prog(t, T.eZwei, 1.0, easeOut);
    const gW = prog(t, T.wZwei, 1.0, easeOut);
    const fade = 1 - 0.55 * prog(t, T.doppelt, 0.8);
    arrow3(ctx, cam, [0, 0, 0], sc(B1, gB), {color: MATH.sky.base, alpha: a5 * fade, width: 0.035, head: 0.14, glow: 0.3});
    arrow3(ctx, cam, [0, 0, 0], sc(B2, gB), {color: MATH.coral.base, alpha: a5 * fade, width: 0.035, head: 0.14, glow: 0.3});
    if (gW > 0) {
      arrow3(ctx, cam, [0, 0, 0], sc(E1, gW), {color: MATH.chalk.base, alpha: a5 * fade, width: 0.035, head: 0.14});
      arrow3(ctx, cam, [0, 0, 0], sc(E2, gW), {color: MATH.chalk.base, alpha: a5 * fade, width: 0.035, head: 0.14});
    }
    // Differenzpfeile b₁ − b₂ und e₁ − e₂ wandern auf die gelbe Gerade und decken sich
    const dA = prog(t, T.doppelt, 0.7);
    const mv = prog(t, T.doppelt + 0.9, 1.8);
    if (dA > 0) {
      const d1a = ad(B2, sc(B2, -mv));
      const d2a = ad(E2, sc(E2, -mv));
      arrow3(ctx, cam, d1a, ad(d1a, DIR), {color: MATH.yellow.base, alpha: a5 * dA, width: 0.04, head: 0.16, glow: 0.5 + bump(t, T.inBeiden, 1.4)});
      arrow3(ctx, cam, d2a, ad(d2a, DIR), {color: MATH.yellow.base, alpha: a5 * dA * (1 - 0.5 * mv), width: 0.04, head: 0.16, glow: 0.4});
    }
  }

  /* S7: E ⊕ Z */
  const a7 = life(t, T.zerlegen, T.s8 + 1.2, 0.6, 0.8);
  if (prog(t, T.durchstoesst, 0.6) > 0) dot(ctx, cam, [0, 0, 0], MATH.lavender.base, life(t, T.durchstoesst, T.zerlegen + 1, 0.5, 0.8), 10, 1 + bump(t, T.durchstoesst, 1.4));
  if (a7 > 0) {
    dot(ctx, cam, VV, MATH.mint.base, a7, 11, 0.9);
    const drop = prog(t, T.senkrecht, 1.8);
    if (drop > 0) dashed(ctx, cam, VV, L3(VV, EZ, drop), MATH.lavender.base, a7 * 0.9, 3);
    const j = jiggle(t);
    const e: V3 = ad(EZ, sc(DIR, j / Math.SQRT2));
    const kE = prog(t, T.p123 + 0.4, 1.4);
    if (kE > 0) arrow3(ctx, cam, [0, 0, 0], L3([0, 0, 0], e, kE), {color: MATH.sky.base, alpha: a7, width: 0.06, head: 0.26, glow: 0.3});
    if (drop >= 1) dot(ctx, cam, e, MATH.sky.base, a7, 8, 0.6 + bump(t, T.p123, 1.2));
    const kZ = prog(t, T.rest, 1.2);
    const off = Math.abs(j) > 0.02;
    if (kZ > 0) arrow3(ctx, cam, e, L3(e, VV, kZ), {color: off ? MATH.mist.base : MATH.lavender.base, alpha: a7, width: 0.06, head: 0.26, glow: off ? 0 : 0.35});
    const kV = prog(t, T.rest + 0.9, 1.2);
    if (kV > 0) arrow3(ctx, cam, [0, 0, 0], L3([0, 0, 0], VV, kV), {color: MATH.mint.base, alpha: a7 * 0.9, width: 0.05, head: 0.24});
  }

  dust(ctx, cam, t, 0.3 * prog(t, T.tilt, 2), -1.5);
  ctx.globalAlpha = 1;
  void clamp;
};

// gedrehte Ebene: Quadrat [−R, R]² in Ebenenkoordinaten, um φ um die z-Achse gedreht
const rectParamRot = (phi: number, R: number) => (u: number, v: number): V3 => {
  const x0 = -R + 2 * R * u;
  const y0 = -R + 2 * R * v;
  const c = Math.cos(phi);
  const s = Math.sin(phi);
  return [c * x0 - s * y0, s * x0 + c * y0, x0 + y0];
};
