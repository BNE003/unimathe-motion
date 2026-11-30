// IN-V2: Ein Schritt für jedes n. Der Verdacht (IV), die Schablone stempelt Pfeile in die Kette, die Treppe als alter
// Fall plus neue Spalte, die Fachwörter an der Kette. Formeln liegen als Tex im Video, hier nur die Bühne.
import {Ctx} from '../ds/canvas3d/draw';
import {bump, life, prog} from '../ds/motion';
import {frame, sentenceCard} from '../ilg/kitLogic';
import {label, linePx, XY} from '../img/kitSet';
import {chainArrow, chainCard, chainLayout, KOR, LAV, MINT, MIST, pill, SKY, Slot, YEL} from '../iin/kitInduction';
import {INST} from './math';
import {T} from './timeline';

export const C2: XY = [1400, 560];

/* ---------- der Verdacht ---------- */
const phaseDoubt = (ctx: Ctx, t: number) => {
  const a = prog(t, T.annahme, 0.6) * (1 - prog(t, T.gauss - 0.2, 0.6));
  if (a <= 0.005) return;
  sentenceCard(ctx, [1410, 420], 'Voraussetzung:  A(n) gilt', {alpha: a, size: 36, glow: bump(t, T.verdacht + 0.4, 1.6)});
  label(ctx, [1410, 540], 'Das wollten wir doch beweisen?', {size: 34, color: KOR, alpha: a * prog(t, T.setzen, 0.6), weight: 600, italic: true});
  const q = a * prog(t, T.nein + 1.0, 0.6);
  pill(ctx, [1270, 680], 'für alle n', MIST, {alpha: q, active: 0.5, size: 30});
  pill(ctx, [1550, 680], 'für ein n', MIST, {alpha: q, active: 0.5, size: 30});
  label(ctx, [1410, 680], '?', {size: 40, color: MIST, alpha: q, weight: 700});
};

/* ---------- Schablone: Pfeile in die Kette ---------- */
const KS: Slot[] = chainLayout(5, {x0: 1000, y: 800, w0: 120, gap0: 62});
// Zeitpunkt, zu dem der Pfeil n → n + 1 gestempelt wird
const stampAt = (n: number) => (n === 3 ? T.wenn3 + 1.6 : n === 4 ? T.vier + 1.2 : n === 1 ? T.platzh + 0.6 : T.platzh + 1.2);
const phaseStamp = (ctx: Ctx, t: number) => {
  const a = prog(t, T.behauptet, 0.6) * (1 - prog(t, T.ziel - 0.2, 0.6));
  if (a <= 0.005) return;
  // Rahmen um die Schablone (Tex liegt im Video)
  frame(ctx, [975, 210, 1860, 420], SKY, a * prog(t, T.behauptet, 0.6), {width: 2.5, dash: [10, 8], r: 18, fill: 0.05});
  label(ctx, [1000, 236], 'SCHABLONE', {size: 20, color: SKY, alpha: a, weight: 700, align: 'left'});
  frame(ctx, [975, 470, 1860, 640], YEL, a * prog(t, T.drei, 0.5) * 0.9, {width: 2, r: 18, fill: 0.04});
  KS.forEach((sl, i) => {
    chainCard(ctx, sl, `A(${i + 1})`, {alpha: a * prog(t, T.drei + i * 0.15, 0.5), size: 32});
    if (i < 4) {
      const n = i + 1;
      const k = prog(t, stampAt(n), 0.6);
      chainArrow(ctx, sl, KS[i + 1], {alpha: a, ok: 1, draw: k, glow: bump(t, stampAt(n) + 0.3, 1.4)});
      const inst = INST[i];
      label(ctx, [(sl.c[0] + KS[i + 1].c[0]) / 2, sl.c[1] + 72], `${inst.a} ⇒ ${inst.b}`, {size: 22, color: MINT, alpha: a * k, weight: 700, mono: true});
    }
  });
  const l = KS[4];
  for (let k = 0; k < 3; k++) label(ctx, [l.c[0] + l.w / 2 + 22 + k * 12, l.c[1]], '·', {size: 34, color: MIST, alpha: a * prog(t, T.platzh + 2.0, 0.6), weight: 700});
  label(ctx, [1417, 920], 'ein Beweis, alle Pfeile', {size: 32, color: MINT, alpha: a * prog(t, T.platzh + 2.2, 0.6), weight: 700});
};

/* ---------- Treppe ---------- */
const CELL = 60;
const BX = 1000;
const BY = 860;
const phaseStairs = (ctx: Ctx, t: number) => {
  const a = prog(t, T.jetzt, 0.6) * (1 - prog(t, T.wort - 0.2, 0.6));
  if (a <= 0.005) return;
  const neu = prog(t, T.jetzt + 2.2, 0.7);
  const old = prog(t, T.steckt, 0.6);
  for (let k = 1; k <= 5; k++) {
    const isNew = k === 5;
    for (let j = 0; j < k; j++) {
      const x = BX + (k - 1) * CELL;
      const y = BY - (j + 1) * CELL - (isNew ? 30 * (1 - neu) : 0);
      const col = isNew ? LAV : old > 0.5 ? SKY : MIST;
      const al = a * (isNew ? neu : prog(t, T.jetzt + 0.2 + k * 0.12, 0.4));
      ctx.globalAlpha = al * 0.35;
      ctx.fillStyle = col;
      ctx.fillRect(x + 3, y + 3, CELL - 6, CELL - 6);
      ctx.globalAlpha = al;
      ctx.strokeStyle = col;
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 3, y + 3, CELL - 6, CELL - 6);
      ctx.globalAlpha = 1;
    }
  }
  label(ctx, [BX + 2 * CELL, BY + 36], 'alter Fall: 10', {size: 26, color: SKY, alpha: a * old, weight: 700});
  label(ctx, [BX + 4.5 * CELL, BY - 5 * CELL - 30], '+ 5', {size: 28, color: LAV, alpha: a * neu, weight: 700});
  label(ctx, [BX + 2.5 * CELL, BY - 5 * CELL - 90], 'n = 4  →  n + 1 = 5', {size: 26, color: MIST, alpha: a * prog(t, T.jetzt + 0.6, 0.5), weight: 600});
  // Häkchen-Linie zum Ziel
  linePx(ctx, [1340, 850], [1840, 850], {color: YEL, alpha: a * prog(t, T.istziel, 0.6) * 0.6, width: 2, dash: [8, 8]});
};

/* ---------- Fachwörter an der Kette ---------- */
const WS: Slot[] = chainLayout(3, {x0: 990, y: 560, w0: 140, gap0: 200});
const phaseWords = (ctx: Ctx, t: number) => {
  const a = prog(t, T.wort, 0.6) * (1 - prog(t, T.voiceEnd + 1.6, 0.8));
  if (a <= 0.005) return;
  WS.forEach((sl, i) => {
    chainCard(ctx, sl, `A(${i + 1})`, {alpha: a * prog(t, T.wort + 0.2 + i * 0.12, 0.5), state: i === 0 ? prog(t, T.ia + 0.4, 0.5) : 0, size: 36, glow: i === 0 ? bump(t, T.ia + 0.5, 1.4) : 0});
    if (i < 2) chainArrow(ctx, sl, WS[i + 1], {alpha: a, ok: 1, glow: i === 1 ? bump(t, T.is + 0.4, 1.6) : 0});
  });
  const lw = WS[2];
  for (let k = 0; k < 3; k++) label(ctx, [lw.c[0] + lw.w / 2 + 22 + k * 12, lw.c[1]], '·', {size: 34, color: MIST, alpha: a, weight: 700});
  const p: XY = [WS[1].c[0] + WS[1].w / 2 + 12, WS[1].c[1]];
  const q: XY = [WS[2].c[0] - WS[2].w / 2 - 12, WS[2].c[1]];
  pill(ctx, [WS[0].c[0], 420], 'IA', YEL, {alpha: a * prog(t, T.ia, 0.5), size: 30});
  label(ctx, [WS[0].c[0], 368], 'erste Karte', {size: 22, color: YEL, alpha: a * prog(t, T.ia + 0.3, 0.5), weight: 600});
  pill(ctx, [p[0], 700], 'IV', SKY, {alpha: a * prog(t, T.iv, 0.5), size: 30});
  label(ctx, [p[0], 752], 'Fuß', {size: 22, color: SKY, alpha: a * prog(t, T.iv + 0.3, 0.5), weight: 600});
  linePx(ctx, [p[0], 672], [p[0], 590], {color: SKY, alpha: a * prog(t, T.iv + 0.2, 0.5), width: 2, dash: [5, 5]});
  pill(ctx, [q[0], 700], 'IB', YEL, {alpha: a * prog(t, T.ib, 0.5), size: 30});
  label(ctx, [q[0], 752], 'Spitze', {size: 22, color: YEL, alpha: a * prog(t, T.ib + 0.3, 0.5), weight: 600});
  linePx(ctx, [q[0], 672], [q[0], 590], {color: YEL, alpha: a * prog(t, T.ib + 0.2, 0.5), width: 2, dash: [5, 5]});
  pill(ctx, [(p[0] + q[0]) / 2, 420], 'IS', MINT, {alpha: a * prog(t, T.is, 0.5), size: 30});
  label(ctx, [(p[0] + q[0]) / 2, 368], 'beweist den Pfeil', {size: 22, color: MINT, alpha: a * prog(t, T.is + 0.3, 0.5), weight: 600});
  label(ctx, [1417, 860], 'bewiesen wird der Pfeil', {size: 34, color: MINT, alpha: a * life(t, T.bewiesen + 0.4, Infinity, 0.6), weight: 700});
};

export const drawScene = (ctx: Ctx, t: number) => {
  phaseDoubt(ctx, t);
  phaseStamp(ctx, t);
  phaseStairs(ctx, t);
  phaseWords(ctx, t);
};
