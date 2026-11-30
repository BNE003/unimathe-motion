// RI-V1: Strecken, spiegeln, verteilen. „Mal a“ als Bewegung der Zahlengeraden. Das Distributivgesetz heißt:
// mal a nimmt die Addition mit. Daraus a·0 = 0, a(−b) = −(ab), mal −1 = Spiegeln, (−1)(−1) = 1 und die Gegenprobe.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, clamp, life, prog} from '../ds/motion';
import {check, label, linePx, XY} from '../img/kitSet';
import {chip} from '../igr/kitGroup';
import {axis, bead, CHALK, KOR, LAV, lineArrow, MINT, MIST, NL, nx, pulse, SKY, sm, YEL} from '../iri/kitRing';
import './math';
import {T} from './timeline';

export const C1: XY = [1360, 520];
const NLA: NL = {ox: 1360, y: 560, u: 46};
const BEADS = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
const nm = (v: number) => (v < 0 ? `−${-v}` : String(v));

/* ---------- Akt 1: Verschieben und Strecken ---------- */
const phaseFaces = (ctx: Ctx, t: number) => {
  const a = prog(t, T.auf - 0.2, 0.6) * (1 - prog(t, T.was - 0.2, 0.6));
  if (a <= 0.005) return;
  axis(ctx, NLA, -10, 10, {alpha: a});
  const sh = sm(prog(t, T.plus3 + 0.5, 1.4, (x) => x)) - sm(prog(t, T.mal2 - 1.0, 0.9, (x) => x));
  const st = sm(prog(t, T.jede - 0.2, 1.8, (x) => x));
  lineArrow(ctx, NLA, 0, 3 * sh, {alpha: a * life(t, T.plus3 + 0.4, T.mal2 - 0.8, 0.3, 0.3), color: SKY, lift: 80, text: '+3'});
  label(ctx, [nx(NLA, 0), NLA.y - 170], '· 2', {size: 40, color: LAV, alpha: a * life(t, T.mal2, T.was, 0.4, 0.4), weight: 800, mono: true});
  BEADS.forEach((v) => {
    const pos = (v + 3 * sh) * (1 + st);
    if (st > 0.01 && v !== 0) linePx(ctx, [nx(NLA, v), NLA.y + 64], [nx(NLA, pos), NLA.y + 64], {color: LAV, alpha: a * 0.5 * prog(t, T.jede, 0.5), width: 3});
    const hl = (v === 1 || v === 3) && t > T.eins ? bump(t, T.eins + (v === 1 ? 0.3 : 1.2), 1.6) : 0;
    const zero = v === 0 ? 0.5 + bump(t, T.null + 0.3, 1.6) : 0;
    bead(ctx, NLA, pos, {alpha: a, color: v === 0 ? MINT : hl > 0.05 ? YEL : CHALK, glow: hl + zero, name: nm(v), r: v === 0 ? 13 : 11});
  });
  label(ctx, [nx(NLA, 0), NLA.y + 120], 'die Null bleibt', {size: 28, color: MINT, alpha: a * prog(t, T.null, 0.5), weight: 700});
};

/* ---------- Akt 2: Verteilen ---------- */
const phaseDistr = (ctx: Ctx, t: number) => {
  const a = prog(t, T.was, 0.6) * (1 - prog(t, T.folgt - 0.3, 0.6));
  if (a <= 0.005) return;
  axis(ctx, NLA, -2, 10, {alpha: a});
  const g = 1 + sm(prog(t, T.strecke + 0.4, 1.8, (x) => x));
  const d1 = prog(t, T.lege + 0.3, 0.8);
  const d2 = prog(t, T.lege + 1.1, 0.8);
  lineArrow(ctx, NLA, 0, 2 * g, {alpha: a, color: SKY, lift: 46, draw: d1, text: g < 1.5 ? '2' : '4'});
  lineArrow(ctx, NLA, 2 * g, 5 * g, {alpha: a * prog(t, T.lege + 1.0, 0.3), color: SKY, lift: 46, draw: d2, text: g < 1.5 ? '3' : '6'});
  const endA = a * prog(t, T.fuenf, 0.5);
  bead(ctx, NLA, 5 * g, {alpha: endA, color: YEL, r: 12, glow: bump(t, T.fuenf + 0.2, 1.2) + bump(t, T.aus + 2.4, 1.4)});
  label(ctx, [nx(NLA, 5 * g), NLA.y - 110], g < 1.5 ? '5' : '10 = 2 · 5', {size: 30, color: YEL, alpha: endA, weight: 800, mono: true});
  label(ctx, [nx(NLA, 4), NLA.y - 190], 'alles · 2', {size: 34, color: LAV, alpha: a * life(t, T.strecke, T.erst, 0.4, 0.4), weight: 800});
  // zwei Wege
  const r1 = a * prog(t, T.erst, 0.6);
  const r2 = a * prog(t, T.erst + 1.8, 0.6);
  label(ctx, [960, 740], 'erst addieren, dann strecken:', {size: 30, color: MIST, alpha: r1, weight: 600, align: 'left'});
  label(ctx, [1450, 740], '2 + 3 = 5  →  10', {size: 34, color: CHALK, alpha: r1, weight: 700, mono: true, align: 'left'});
  label(ctx, [960, 810], 'erst strecken, dann addieren:', {size: 30, color: MIST, alpha: r2, weight: 600, align: 'left'});
  label(ctx, [1450, 810], '4 + 6 = 10', {size: 34, color: CHALK, alpha: r2, weight: 700, mono: true, align: 'left'});
  check(ctx, [1780, 775], 40, YEL, a * prog(t, T.distr - 0.4, 0.5), prog(t, T.distr - 0.4, 0.6));
  chip(ctx, [1360, 920], 'mal a nimmt die Addition mit', LAV, {alpha: a * prog(t, T.homo, 0.5), size: 30});
};

/* ---------- Akt 3: Folgerungen ---------- */
const phaseCons = (ctx: Ctx, t: number) => {
  const a = prog(t, T.folgt, 0.6) * (1 - prog(t, T.m1 - 0.3, 0.6));
  if (a <= 0.005) return;
  axis(ctx, NLA, -2, 10, {alpha: a});
  // erstens: der Stummel a·0
  const s1 = life(t, T.folgt + 0.3, T.zweitens, 0.5, 0.5);
  const k = sm(prog(t, T.laenge0 + 0.2, 1.6, (x) => x));
  const L = 3 * (1 - k);
  lineArrow(ctx, NLA, 0, L, {alpha: a * s1 * prog(t, T.nach - 0.2, 0.5), color: LAV, lift: 50, text: k < 0.5 ? 'a · 0' : ''});
  lineArrow(ctx, NLA, L, 2 * L, {alpha: a * s1 * prog(t, T.nach + 1.6, 0.5) * (1 - k), color: LAV, lift: 50, dash: [10, 8], text: k < 0.5 ? 'a · 0' : ''});
  linePx(ctx, [nx(NLA, 0), NLA.y - 110], [nx(NLA, 2 * L), NLA.y - 110], {color: KOR, alpha: a * s1 * life(t, T.nach + 2.8, T.laenge0 + 0.4, 0.4, 0.4), width: 3, dash: [6, 6]});
  label(ctx, [nx(NLA, L), NLA.y - 140], 'gleich lang?', {size: 26, color: KOR, alpha: a * s1 * life(t, T.nach + 2.8, T.laenge0 + 0.4, 0.4, 0.4), weight: 700});
  bead(ctx, NLA, 0, {alpha: a * s1 * prog(t, T.laenge0 + 1.4, 0.5), color: MINT, r: 13, glow: bump(t, T.laenge0 + 1.8, 1.6)});
  label(ctx, [nx(NLA, 0), NLA.y - 100], 'a · 0 = 0', {size: 32, color: MINT, alpha: a * s1 * prog(t, T.laenge0 + 1.6, 0.5), weight: 800, mono: true});
  // zweitens: Pfeil und Gegenpfeil
  const s2 = prog(t, T.zweitens, 0.5);
  const h = 1 + sm(prog(t, T.zweitens + 2.2, 1.6, (x) => x));
  lineArrow(ctx, NLA, 0, 3 * h, {alpha: a * s2, color: SKY, lift: 50, text: h < 1.5 ? 'b' : 'ab'});
  lineArrow(ctx, NLA, 3 * h, 0, {alpha: a * prog(t, T.zweitens + 0.8, 0.5), color: SKY, lift: 110, dash: [10, 8], text: h < 1.5 ? '−b' : 'a(−b)'});
  bead(ctx, NLA, 0, {alpha: a * s2, color: MINT, r: 12, glow: bump(t, T.zweitens + 3.8, 1.4)});
  label(ctx, [1360, 760], 'heben sich auf, vor und nach dem Strecken', {size: 30, color: MINT, alpha: a * prog(t, T.zweitens + 3.4, 0.5), weight: 700});
};

/* ---------- Akt 4: Spiegeln ---------- */
const phaseMirror = (ctx: Ctx, t: number) => {
  const a = prog(t, T.m1, 0.6) * (1 - prog(t, T.waere - 0.3, 0.6));
  if (a <= 0.005) return;
  axis(ctx, NLA, -10, 10, {alpha: a});
  const aA = life(t, T.m1, T.m2 - 0.1, 0.5, 0.4);
  const aB = prog(t, T.m2, 0.5);
  const p1 = sm(prog(t, T.muss + 1.6, 1.3, (x) => x));
  const p2 = sm(prog(t, T.weil + 2.6, 1.8, (x) => x));
  // Spiegelachse
  linePx(ctx, [nx(NLA, 0), NLA.y - 230], [nx(NLA, 0), NLA.y + 70], {color: CHALK, alpha: a * 0.6 * prog(t, T.spiegel, 0.5), width: 2.5, dash: [10, 8]});
  label(ctx, [nx(NLA, 0), NLA.y - 260], 'spiegeln', {size: 30, color: LAV, alpha: a * aA * prog(t, T.spiegel, 0.5), weight: 800});
  BEADS.forEach((v) => {
    const p = v === 1 ? p1 : p2;
    const pos = v * (1 - 2 * p);
    const dy = Math.sin(Math.PI * p) * Math.abs(v) * 18;
    const one = v === 1 ? bump(t, T.muss + 1.2, 2.6) : 0;
    const back = v === -1 ? bump(t, T.landet + 0.2, 2.4) + 0.4 * prog(t, T.landet, 0.5) : 0;
    bead(ctx, NLA, pos, {alpha: a * aA, color: v === 0 ? MINT : back > 0.05 ? YEL : one > 0.05 ? SKY : CHALK, glow: one + back, name: nm(v), dy, r: v === 0 ? 12 : 10});
  });
  label(ctx, [nx(NLA, 1), NLA.y - 130], '(−1) · (−1) = 1', {size: 32, color: YEL, alpha: a * aA * prog(t, T.landet + 0.8, 0.5), weight: 800, mono: true});
  // mal −2: spiegeln, dann strecken
  const q1 = sm(prog(t, T.m3 + 0.2, 1.3, (x) => x));
  const q2 = sm(prog(t, T.m3 + 1.8, 1.4, (x) => x));
  BEADS.forEach((v) => {
    const pos = v * (1 - 2 * q1) * (1 + q2);
    const dy = Math.sin(Math.PI * q1) * Math.abs(v) * 18;
    const hl = v === -3 ? 0.4 + bump(t, T.m3 + 3.2, 1.6) : 0;
    bead(ctx, NLA, pos, {alpha: a * aB, color: v === 0 ? MINT : v === -3 ? YEL : CHALK, glow: hl, name: nm(v), dy, r: v === 0 ? 12 : 10});
  });
  label(ctx, [nx(NLA, 0), NLA.y - 260], '· (−2)', {size: 34, color: LAV, alpha: a * aB, weight: 800, mono: true});
  label(ctx, [nx(NLA, 6), NLA.y - 130], '(−2) · (−3) = 6', {size: 32, color: YEL, alpha: a * aB * prog(t, T.m3 + 3.2, 0.5), weight: 800, mono: true});
};

/* ---------- Akt 5: Gegenprobe ---------- */
const NLB: NL = {ox: 1360, y: 500, u: 90};
const phaseWrong = (ctx: Ctx, t: number) => {
  const a = prog(t, T.waere, 0.6) * (1 - prog(t, T.nichts - 0.3, 0.6));
  if (a <= 0.005) return;
  axis(ctx, NLB, -4, 4, {alpha: a, size: 28});
  const p = sm(prog(t, T.fielen + 0.4, 1.4, (x) => x));
  const hit = prog(t, T.fielen + 1.8, 0.3);
  bead(ctx, NLB, 1 - 2 * p, {alpha: a, color: hit > 0.5 ? KOR : CHALK, r: 13, name: '1', dy: Math.sin(Math.PI * p) * 60});
  bead(ctx, NLB, -1, {alpha: a, color: hit > 0.5 ? KOR : CHALK, r: 13, name: hit > 0.5 ? '' : '−1'});
  bead(ctx, NLB, 0, {alpha: a, color: MINT, r: 13, name: '0'});
  pulse(ctx, [nx(NLB, -1), NLB.y], KOR, a * hit * (0.5 + 0.5 * bump(t, T.fielen + 2.0, 1.4)), 26);
  label(ctx, [nx(NLB, -1), NLB.y - 70], 'zusammengefallen', {size: 26, color: KOR, alpha: a * prog(t, T.fielen + 2.0, 0.5) * (1 - prog(t, T.epm, 0.4)), weight: 700});
  // zwei Ergebnisse
  const e1 = a * prog(t, T.epm + 0.4, 0.5);
  pulse(ctx, [nx(NLB, 0), NLB.y], MINT, e1, 24);
  label(ctx, [nx(NLB, 0.4), NLB.y + 90], 'zusammen: 0', {size: 30, color: MINT, alpha: e1, weight: 800});
  const e2 = a * prog(t, T.einzeln + 0.6, 0.5);
  lineArrow(ctx, NLB, 0, -1, {alpha: e2, color: KOR, lift: 120, draw: prog(t, T.einzeln + 0.6, 0.6), text: '−1'});
  lineArrow(ctx, NLB, -1, -2, {alpha: e2, color: KOR, lift: 120, draw: prog(t, T.einzeln + 1.3, 0.6), text: '−1'});
  bead(ctx, NLB, -2, {alpha: a * prog(t, T.einzeln + 1.9, 0.4), color: KOR, r: 14, glow: bump(t, T.einzeln + 2.0, 1.4)});
  label(ctx, [nx(NLB, -2.4), NLB.y + 150], 'einzeln: −2', {size: 30, color: KOR, alpha: a * prog(t, T.einzeln + 2.0, 0.5), weight: 800});
  label(ctx, [nx(NLB, -1), NLB.y + 240], '0 ≠ −2', {size: 48, color: KOR, alpha: a * prog(t, T.kaputt, 0.5), weight: 800, mono: true});
};

/* ---------- Akt 6: in jedem Ring ---------- */
const RINGS = ['Polynome', 'Matrizen', 'Uhr'];
const phaseAll = (ctx: Ctx, t: number) => {
  const a = prog(t, T.nichts, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  const at = [T.deshalb + 2.6, T.deshalb + 3.4, T.deshalb + 4.2];
  RINGS.forEach((r, i) => {
    const x = 1000 + i * 360;
    const k = a * prog(t, at[i], 0.5);
    chip(ctx, [x, 380], r, CHALK, {alpha: k, size: 32});
    label(ctx, [x - 20, 480], '0 · a = 0', {size: 30, color: CHALK, alpha: k, weight: 700, mono: true});
    label(ctx, [x - 20, 545], '(−a)(−b) = ab', {size: 30, color: CHALK, alpha: k, weight: 700, mono: true});
    check(ctx, [x + 130, 480], 30, YEL, k, prog(t, at[i] + 0.3, 0.5));
    check(ctx, [x + 150, 545], 30, YEL, k, prog(t, at[i] + 0.6, 0.5));
  });
  label(ctx, [1360, 700], 'benutzt: nur das Distributivgesetz und die Addition', {size: 30, color: LAV, alpha: a * prog(t, T.benutzt, 0.5), weight: 700});
  void clamp;
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseFaces(ctx, t);
  phaseDistr(ctx, t);
  phaseCons(ctx, t);
  phaseMirror(ctx, t);
  phaseWrong(ctx, t);
  phaseAll(ctx, t);
};
