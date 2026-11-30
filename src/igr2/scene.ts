// GR-V2: Drehen und Wenden. Das Dreieck als Platte im Raum (vorn himmelblau, hinten lavendel): r dreht, s wendet.
// Sechs Symmetrien als Raster, s∘r gegen r∘s, die Uhr von hinten, die Seitenregel und Socken und Schuhe.
import {CamP, makeCam, V3} from '../ds/canvas3d/camera';
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, life, prog} from '../ds/motion';
import {arrowPx, check, cross, label, linePx, XY} from '../img/kitSet';
import {CHALK, chip, clockFace, clockHand, D3, I3, KOR, LAV, M3, MINT, MIST, Move, plate3D, plateFlat, pose, poseOf, SKY, table, YEL} from '../igr/kitGroup';
import './math';
import {T} from './timeline';

export const C2: XY = [1370, 520];
const sm = (x: number) => x * x * (3 - 2 * x);

/* ---------- die Platte im Raum ---------- */
const MOVES_A = (): Move[] => [
  {kind: 'r', at: T.dreh + 1.4, dur: 1.8},
  {kind: 'r', at: T.nach3 + 0.2, dur: 0.9},
  {kind: 'r', at: T.nach3 + 1.2, dur: 0.9},
  {kind: 's', at: T.wend + 0.5, dur: 2.0},
];
const PLACE: {k: string; v: V3}[] = [
  {k: 'oben', v: [0, 0, 1]},
  {k: 'links', v: [-Math.sqrt(3) / 2, 0, -0.5]},
  {k: 'rechts', v: [Math.sqrt(3) / 2, 0, -0.5]},
];
const phasePlate = (ctx: Ctx, t: number) => {
  const a = prog(t, T.hier, 0.8) * (1 - prog(t, T.damit, 0.7));
  if (a <= 0.005) return;
  const orbit = prog(t, T.vorne + 0.2, 1.1) - prog(t, T.ecken - 1.2, 1.1);
  const tilt = prog(t, T.raum, 1.0) - prog(t, T.rueck + 0.6, 1.0);
  const P: CamP = {th: 14 + 10 * tilt, ph: 262 + 180 * sm(clamp(orbit)) - 18 * tilt, tg: [0, 0, 0], D: 16, u: 112, cx: 1370, cy: 520};
  const cam = makeCam(P);
  const R = 2.1;
  // fester Umriss (Plätze)
  const out = PLACE.map((p) => cam.p([p.v[0] * R * 1.1, 0.12, p.v[2] * R * 1.1]));
  ctx.globalAlpha = a * 0.6;
  ctx.strokeStyle = MIST;
  ctx.lineWidth = 2.5;
  ctx.setLineDash([10, 9]);
  ctx.beginPath();
  out.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
  const pl = a * life(t, T.sym + 0.6, T.damit, 0.5, 0.4) * (1 - clamp(orbit) * 0.9);
  PLACE.forEach((p, i) => {
    const q = cam.p([p.v[0] * R * 1.42, 0, p.v[2] * R * 1.42 - (i === 0 ? 0 : 0.15)]);
    label(ctx, q, p.k, {size: 24, color: MIST, alpha: pl, weight: 700});
  });
  // senkrechte Achse für das Wenden
  const ax = a * life(t, T.spieg + 0.4, T.rueck + 1.0, 0.5, 0.5);
  if (ax > 0.005) linePx(ctx, cam.p([0, 0, R * 1.35]), cam.p([0, 0, -R * 0.85]), {color: YEL, alpha: ax, width: 3, dash: [12, 10]});
  const M = pose(MOVES_A(), t, sm);
  plate3D(ctx, cam, [0, 0, 0], R, M, {alpha: a, glow: bump(t, T.obere + 0.3, 1.6) * 0.6});
  // Drehpfeil
  const rr = a * life(t, T.dreh + 0.4, T.nach3 + 2.4, 0.4, 0.4);
  if (rr > 0.005) {
    const c = cam.p([0, 0, 0]);
    const rad = R * 1.35 * cam.scale([0, 0, 0]);
    ctx.globalAlpha = rr;
    ctx.strokeStyle = SKY;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(c[0], c[1], rad, -Math.PI / 2 - 0.15, -Math.PI / 2 - 2.0, true);
    ctx.stroke();
    ctx.globalAlpha = 1;
    const e: XY = [c[0] + rad * Math.cos(-Math.PI / 2 - 2.0), c[1] + rad * Math.sin(-Math.PI / 2 - 2.0)];
    const e0: XY = [c[0] + rad * Math.cos(-Math.PI / 2 - 1.9), c[1] + rad * Math.sin(-Math.PI / 2 - 1.9)];
    arrowPx(ctx, e0, e, {color: SKY, alpha: rr, width: 0.01, head: 20});
    label(ctx, [c[0] - rad * 0.95, c[1] - rad * 0.75], 'r: 120°', {size: 30, color: SKY, alpha: rr, weight: 800});
  }
  // Zähler beim Weiterdrehen
  const cnt = ['r', 'r²', 'r³ = e'];
  cnt.forEach((s, i) => {
    const at = i === 0 ? T.dreh + 2.4 : T.nach3 + 0.2 + i * 1.0;
    chip(ctx, [1090 + i * 150, 900], s, i === 2 ? MINT : SKY, {alpha: a * life(t, at, T.spieg, 0.3, 0.4), size: 26});
  });
  // Spiegeln in der Ebene: links und rechts tauschen
  const sw = a * life(t, T.ebene, T.raum + 0.6, 0.4, 0.4);
  if (sw > 0.005) {
    const L = cam.p([-R * 0.9, 0, -R * 0.95]);
    const Rr = cam.p([R * 0.9, 0, -R * 0.95]);
    arrowPx(ctx, L, Rr, {color: LAV, alpha: sw, width: 4, head: 16, bend: 40});
    arrowPx(ctx, Rr, L, {color: LAV, alpha: sw, width: 4, head: 16, bend: 40});
  }
  label(ctx, [1370, 900], 'Spiegeln = Wenden', {size: 36, color: YEL, alpha: a * life(t, T.obere + 1.0, T.damit, 0.5, 0.4), weight: 800});
};

/* ---------- sechs Symmetrien ---------- */
const GX = [1110, 1390, 1670];
const GY = [380, 680];
const phaseSix = (ctx: Ctx, t: number) => {
  const a = prog(t, T.damit + 0.3, 0.7) * (1 - prog(t, T.reihen - 0.3, 0.6));
  if (a <= 0.005) return;
  D3.forEach((d, i) => {
    const x = GX[i % 3];
    const y = GY[d.side > 0 ? 0 : 1];
    const k = a * prog(t, T.damit + 0.5 + i * 0.25, 0.5);
    plateFlat(ctx, [x, y], 92, poseOf(d.p), {alpha: k, glow: bump(t, T.ecke1 + 0.8 + (i % 3) * 0.7, 1.0) * 0.7});
    label(ctx, [x, y + 112], d.name, {size: 32, color: d.side > 0 ? SKY : LAV, alpha: k, weight: 800, italic: true});
  });
  label(ctx, [930, GY[0]], 'vorn', {size: 28, color: SKY, alpha: a * prog(t, T.ecke1 + 3.0, 0.5), weight: 700, align: 'right'});
  label(ctx, [930, GY[1]], 'hinten', {size: 28, color: LAV, alpha: a * prog(t, T.ecke1 + 3.0, 0.5), weight: 700, align: 'right'});
  label(ctx, [1390, 920], 'Ecke 1: 3 Plätze  ·  2 Seiten', {size: 32, color: CHALK, alpha: a * prog(t, T.ecke1 + 0.4, 0.5), weight: 700});
  label(ctx, [1390, 975], '3 · 2 = 6 Symmetrien', {size: 34, color: YEL, alpha: a * prog(t, T.dreimal, 0.5), weight: 800});
};

/* ---------- Reihenfolge ---------- */
const PL: XY = [1110, 450];
const PR: XY = [1640, 450];
const phaseOrder = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reihen, 0.6) * (1 - prog(t, T.seiten - 0.3, 0.6));
  if (a <= 0.005) return;
  const ML = pose([{kind: 'r', at: T.snr + 0.5, dur: 1.2}, {kind: 's', at: T.snr + 2.0, dur: 1.4}], t, sm);
  const MR = pose([{kind: 's', at: T.erstw + 0.3, dur: 1.2}, {kind: 'r', at: T.erstw + 1.7, dur: 1.1}], t, sm);
  const aR = a * prog(t, T.erstw - 0.3, 0.5);
  plateFlat(ctx, PL, 130, ML, {alpha: a, outline: 1, glow: bump(t, T.oben3 + 0.2, 1.4) * 0.6});
  plateFlat(ctx, PR, 130, MR, {alpha: aR, outline: 1, glow: bump(t, T.zwei + 0.2, 1.4) * 0.6});
  label(ctx, [PL[0], 640], 'erst r, dann s', {size: 30, color: CHALK, alpha: a * prog(t, T.snr + 0.3, 0.5), weight: 700});
  label(ctx, [PR[0], 640], 'erst s, dann r', {size: 30, color: CHALK, alpha: aR, weight: 700});
  // Leseband von rechts nach links
  const g = a * life(t, T.gel, T.oben3 + 1.0, 0.4, 0.4);
  arrowPx(ctx, [PL[0] + 70, 300], [PL[0] - 70, 300], {color: YEL, alpha: g, width: 3, head: 14});
  label(ctx, [PL[0], 690], 'oben: 3', {size: 30, color: YEL, alpha: a * prog(t, T.oben3 + 0.4, 0.5), weight: 800});
  label(ctx, [PR[0], 690], 'oben: 2', {size: 30, color: YEL, alpha: aR * prog(t, T.erstw + 3.0, 0.5), weight: 800});
  label(ctx, [(PL[0] + PR[0]) / 2, 450], '≠', {size: 80, color: KOR, alpha: a * prog(t, T.zwei, 0.5), weight: 800});
  // die Uhr von hinten
  const w = a * prog(t, T.hinten, 0.6);
  if (w > 0.005) {
    const c: XY = [(PL[0] + PR[0]) / 2, 850];
    const flip = Math.cos(Math.PI * prog(t, T.hinten + 0.8, 1.2));
    const k = (t - T.hinten) * 2.2;
    ctx.save();
    ctx.translate(c[0], c[1]);
    ctx.scale(flip, 1);
    ctx.translate(-c[0], -c[1]);
    clockFace(ctx, c, 62, 12, {alpha: w, dot: 4, labels: false});
    clockHand(ctx, c, 62, 12, k, {alpha: w, color: flip > 0 ? CHALK : LAV, width: 4});
    ctx.restore();
    label(ctx, [c[0] - 150, 850], 'von vorn', {size: 24, color: MIST, alpha: w * (1 - prog(t, T.hinten + 1.2, 0.5)), weight: 700, align: 'right'});
    label(ctx, [c[0] + 110, 850], 'von hinten: andersherum', {size: 26, color: LAV, alpha: w * prog(t, T.hinten + 1.8, 0.5), weight: 700, align: 'left'});
  }
};

/* ---------- Seitenregel ---------- */
const phaseSides = (ctx: Ctx, t: number) => {
  const a = prog(t, T.seiten, 0.6) * (1 - prog(t, T.wie - 0.3, 0.6));
  if (a <= 0.005) return;
  const at = (i: number, j: number) => (i === 0 && j === 0 ? T.zweiD : i === 1 && j === 1 ? T.zweimalW : T.nur + 0.4);
  table(ctx, 1080, 300, 190, 'nach', ['Drehung', 'Wendung'], [['vorn', 'hinten'], ['hinten', 'vorn']], {
    alpha: a,
    size: 32,
    headCol: CHALK,
    fill: (i, j) => (i === j ? SKY : LAV),
    cellA: (i, j) => prog(t, at(i, j), 0.5),
  });
  const n = a * prog(t, T.desh2, 0.5);
  plateFlat(ctx, [1200, 900], 52, poseOf(D3[3].p), {alpha: n, size: 18});
  if (n > 0.005) {
    ctx.globalAlpha = n;
    ctx.strokeStyle = CHALK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(1270, 900, 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  plateFlat(ctx, [1340, 900], 52, poseOf(D3[4].p), {alpha: n, size: 18});
  label(ctx, [1420, 900], '=', {size: 36, color: CHALK, alpha: n, weight: 700});
  plateFlat(ctx, [1500, 900], 52, poseOf(D3[1].p), {alpha: n * prog(t, T.desh2 + 0.8, 0.4), size: 18, ring: KOR, ringA: 1});
  label(ctx, [1660, 900], 'keine Wendung', {size: 28, color: KOR, alpha: n * prog(t, T.desh2 + 1.2, 0.5), weight: 700, align: 'left'});
};

/* ---------- Socken und Schuhe ---------- */
const start: M3 = I3;
const RS: Move[] = [
  {kind: 's', at: 0, dur: 1},
  {kind: 'r', at: 1, dur: 1},
];
const phaseUndo = (ctx: Ctx, t: number) => {
  const a = prog(t, T.wie, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  // Socken und Schuhe
  const m = a * life(t, T.morgens, T.zuerst + 0.6, 0.4, 0.5);
  chip(ctx, [1180, 300], 'Socken an', SKY, {alpha: m * prog(t, T.morgens + 0.6, 0.4), size: 26});
  arrowPx(ctx, [1275, 300], [1340, 300], {color: MIST, alpha: m * prog(t, T.morgens + 1.2, 0.4), width: 3, head: 12});
  chip(ctx, [1430, 300], 'Schuhe an', LAV, {alpha: m * prog(t, T.morgens + 1.4, 0.4), size: 26});
  chip(ctx, [1180, 370], 'Schuhe aus', LAV, {alpha: m * prog(t, T.abends + 0.6, 0.4), size: 26});
  arrowPx(ctx, [1275, 370], [1340, 370], {color: MIST, alpha: m * prog(t, T.abends + 1.2, 0.4), width: 3, head: 12});
  chip(ctx, [1430, 370], 'Socken aus', SKY, {alpha: m * prog(t, T.abends + 1.4, 0.4), size: 26});
  // richtig: erst zurückdrehen, dann zurückwenden
  const L: XY = [1130, 560];
  const Rp: XY = [1630, 560];
  const base = RS.map((x) => ({...x, at: T.wie + 0.8 + x.at * 1.3, dur: 1.1}));
  const ML = pose([...base, {kind: 'r', dir: -1, at: T.zuerst + 1.4, dur: 1.1}, {kind: 's', dir: -1, at: T.zuerst + 2.8, dur: 1.1}], t, sm, start);
  const MR = pose([...base, {kind: 's', dir: -1, at: T.wer + 0.6, dur: 1.1}, {kind: 'r', dir: -1, at: T.wer + 2.0, dur: 1.1}], t, sm, start);
  plateFlat(ctx, L, 120, ML, {alpha: a, outline: 1});
  label(ctx, [L[0], 730], 'zurückdrehen, dann zurückwenden', {size: 26, color: MINT, alpha: a * prog(t, T.zuerst + 0.8, 0.5), weight: 700});
  check(ctx, [L[0], 800], 30, MINT, a * prog(t, T.zuerst + 4.0, 0.4), clamp((t - T.zuerst - 4.0) / 0.5));
  const ar = a * prog(t, T.wer, 0.5);
  plateFlat(ctx, Rp, 120, MR, {alpha: ar, outline: 1});
  label(ctx, [Rp[0], 730], 'zurückwenden, dann zurückdrehen', {size: 26, color: KOR, alpha: ar * prog(t, T.wer + 0.3, 0.5), weight: 700});
  cross(ctx, [Rp[0], 800], 22, KOR, ar * prog(t, T.wer + 3.4, 0.4));
  label(ctx, [Rp[0], 860], 'richtig herum, aber verdreht', {size: 26, color: KOR, alpha: ar * prog(t, T.wer + 3.6, 0.5), weight: 700});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phasePlate(ctx, t);
  phaseSix(ctx, t);
  phaseOrder(ctx, t);
  phaseSides(ctx, t);
  phaseUndo(ctx, t);
};
