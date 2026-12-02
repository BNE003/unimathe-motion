// Kamera und Bühnenzustand. Canvas und Overlays lesen beide nur von hier.
// Welt: x entlang der Dominoreihe (Mo links, Fr rechts), y in die Tiefe (Rückwand bei y = WALL_Y), z nach oben.
// Oberseite der Plattform z = 0, Boden z = FLOOR_Z.
import {V2, clamp, easeInOutCubic, easeOutCubic, lerp, prog} from '../math';
import {V3, dot3} from '../space';
import {LEAN, N, SLAB, pivotX, solveChain} from './logic';
import {T} from './timeline';

export const FLOOR_Z = -0.5;
export const WALL_Y = 4.2;
export const PLAT = {x0: -5.3, x1: 4.6, y0: -0.95, y1: 0.95, z0: FLOOR_Z, z1: 0};
export const WINDOW = {x0: -3.5, x1: -1.9, z0: 2.1, z1: 3.2};
export const DOOR = {x0: 3.5, x1: 5.1, z0: FLOOR_Z, z1: 2.9};

/* ---------- Kamera ---------- */

export type Cam = {
  p: (q: V3) => V2;
  depth: (q: V3) => number;
  scale: (q: V3) => number;
  pos: V3;
  fw: V3;
  r: V3;
  up: V3;
};

export const makeCam = (theta: number, phi: number, tg: V3, D: number, u: number, cx: number, cy: number): Cam => {
  const th = (theta * Math.PI) / 180;
  const ph = (phi * Math.PI) / 180;
  const r: V3 = [-Math.sin(ph), Math.cos(ph), 0];
  const up: V3 = [-Math.sin(th) * Math.cos(ph), -Math.sin(th) * Math.sin(ph), Math.cos(th)];
  const fw: V3 = [Math.cos(th) * Math.cos(ph), Math.cos(th) * Math.sin(ph), Math.sin(th)];
  const pos: V3 = [tg[0] + fw[0] * D, tg[1] + fw[1] * D, tg[2] + fw[2] * D];
  const rel = (q: V3): V3 => [q[0] - tg[0], q[1] - tg[1], q[2] - tg[2]];
  const depth = (q: V3) => D - dot3(rel(q), fw);
  return {
    p: (q) => {
      const d = rel(q);
      const f = (u * D) / Math.max(0.05, D - dot3(d, fw));
      return [cx + f * dot3(d, r), cy - f * dot3(d, up)];
    },
    depth,
    scale: (q) => (u * D) / Math.max(0.05, depth(q)),
    pos,
    fw,
    r,
    up,
  };
};

type CP = {th: number; ph: number; x: number; y: number; z: number; D: number; u: number; cy: number};
const K = (th: number, ph: number, x: number, y: number, z: number, D: number, u: number, cy = 960): CP => ({th, ph, x, y, z, D, u, cy});

// Einstellungen. ph nie ≡ 45° mod 90° (nicht über die Kante schauen); starke Perspektive (D 7–12)
const HOOK = K(13, 296, 0.25, 0, 0.75, 10.5, 126, 1090);
const WIDE = K(17, 291, 0.2, 0, 0.7, 11.5, 122, 1120);
const FRI = K(11, 302, 2.2, 0, 0.9, 7.6, 150, 1090);
const THU = K(13, 298, 1.0, 0, 0.8, 8.8, 148, 1100);
const CHAIN = K(19, 292, -0.8, 0, 0.5, 10.5, 138, 1110);
const TOP = K(52, 284, -0.9, 0, 0.2, 12, 116, 1300);
const LOW = K(24, 288, -0.6, 0.4, 0.5, 11.5, 132, 1110);
const DOORV = K(12, 300, 1.3, 1.4, 1.0, 11.5, 118, 1060);
const TOTALE = K(26, 290, -0.4, 0.4, 0.4, 12, 120, 1120);
const PLATV = K(5, 283, -0.6, -0.9, -0.05, 7.4, 150, 1090);
const RISE = K(16, 292, 0.1, 0.2, 0.6, 11, 124, 1130);

const PARA = K(20, 290, -0.2, 0.4, 0.4, 12, 108, 1310);
const LOOP = K(13, 296, 0.25, 0, 0.75, 10.5, 112, 1300);

const KEYS: [number, number, CP][] = [
  [0, 4.4, HOOK],
  [T.urteil - 0.3, 2.2, WIDE],
  [T.nachdenken, 2.6, FRI],
  [T.interessant - 0.1, 1.8, THU],
  [T.logik - 0.3, 2.0, CHAIN],
  [T.induktion + 0.2, 2.2, TOP],
  [T.zufrieden, 4.0, LOW],
  [T.tuerSatz - 0.1, 1.6, DOORV],
  [T.paradox - 0.1, 2.0, TOTALE],
  [T.sollte - 0.3, 1.8, PARA],
  [T.frage - 0.3, 3.6, LOOP],
]

export const camParams = (t: number): CP => {
  let c: CP = {...HOOK, D: 12.4, ph: 291, th: 15, u: 118};
  for (const [at, dur, k] of KEYS) {
    const e = easeInOutCubic(clamp((t - at) / dur));
    if (e <= 0) break;
    c = {th: lerp(c.th, k.th, e), ph: lerp(c.ph, k.ph, e), x: lerp(c.x, k.x, e), y: lerp(c.y, k.y, e), z: lerp(c.z, k.z, e), D: Math.exp(lerp(Math.log(c.D), Math.log(k.D), e)), u: lerp(c.u, k.u, e), cy: lerp(c.cy, k.cy, e)};
  }
  return c;
};

export const camAt = (t: number) => {
  const c = camParams(t);
  // sanftes Atmen der Kamera, damit nichts stillsteht
  const br = 0.25 * Math.sin(t * 0.37);
  return makeCam(c.th + 0.3 * Math.sin(t * 0.23), c.ph + br, [c.x, c.y, c.z], c.D, c.u, 540, c.cy);
};

export const project = (t: number, q: V3) => camAt(t).p(q);

/* ---------- Dominosteine ---------- */

const MAXTH = Math.PI / 2;
const fall = (t: number, at: number, dur: number) => MAXTH * Math.pow(clamp((t - at) / dur), 2);
const rise = (t: number, at: number, dur: number) => 1 - easeInOutCubic(clamp((t - at) / dur));

// Hook: Kette fällt schnell von Fr nach Mo, dann rückwärts wieder auf
const HOOK_START = (i: number) => T.hookFall + (N - 1 - i) * 0.2;
const hookWant = (i: number, t: number) => fall(t, HOOK_START(i), 0.42) * rise(t, T.rewind + i * 0.07, 0.6);

// Story: Fr (hypothetisch), Do, Mi, Di, Mo
export const STORY_FALL = [T.moFall, T.diFall, T.miFall, T.doFall, T.frFall];
const STORY_DUR = [0.42, 0.42, 0.5, 0.6, 0.55];
export const MI_RISE = T.tuer + 0.35;
export const ALL_RISE = (i: number) => T.voraus + 0.2 + i * 0.16;
export const twistOf = (t: number) => prog(t, MI_RISE, 1.0) * (1 - prog(t, ALL_RISE(2), 1.0));

export const wantAngle = (i: number, t: number) => {
  if (t < T.urteil) return hookWant(i, t);
  let th = fall(t, STORY_FALL[i], STORY_DUR[i]);
  // Mittwoch richtet sich beim Twist auf
  if (i === 2) th *= rise(t, MI_RISE, 1.3);
  th *= rise(t, ALL_RISE(i), 0.9);
  return th;
};

const cache = new Map<number, number[]>();
export const anglesAt = (t: number) => {
  const key = Math.round(t * 600);
  const hit = cache.get(key);
  if (hit) return hit;
  const a = solveChain(Array.from({length: N}, (_, i) => wantAngle(i, t)));
  if (cache.size > 4000) cache.clear();
  cache.set(key, a);
  return a;
};

// Zeitpunkt, an dem ein Stein seinen Nachbarn trifft bzw. flach liegt (für Klack-Geräusche)
export const contactTime = (at: number, dur: number, th: number) => at + dur * Math.sqrt(th / MAXTH);
export const HOOK_CLACKS = Array.from({length: N}, (_, k) => {
  const i = N - 1 - k;
  return contactTime(HOOK_START(i), 0.42, i === 0 ? MAXTH : LEAN);
});
export const STORY_CLACKS = STORY_FALL.map((at, i) => contactTime(at, STORY_DUR[i], i === 0 ? MAXTH : LEAN));

// Weltpunkt auf der Seitenfläche (y = −w/2) eines Steins: lokale (u, v) in Einheiten der Seitenansicht
export const slabBaseZ = (t: number) => lerp(0, FLOOR_Z, platSink(t));
export const slabPoint = (i: number, th: number, u: number, v: number, y: number, z0: number): V3 => {
  const px = pivotX(i);
  const c = Math.cos(th);
  const s = Math.sin(th);
  return [px + u * c - v * s, y, z0 + u * s + v * c];
};
// Mitte des Etiketts auf der Kamera-Seite
export const labelPoint = (i: number, t: number): V3 => slabPoint(i, anglesAt(t)[i], SLAB.d / 2, SLAB.h * 0.6, -SLAB.w / 2 - 0.01, slabBaseZ(t));

/* ---------- Zustände ---------- */

// ausgeschlossen: wie weit ein Stein gekippt ist (0 stehend, 1 angelehnt oder mehr)
export const excluded = (i: number, t: number) => clamp(anglesAt(t)[i] / (LEAN * 0.9));

// Gedankenexperiment „Donnerstagabend“: Mo–Do werden Geister, Mondlicht
export const ghost = (i: number, t: number) => (i < 4 ? prog(t, T.donnerstagabend - 0.25 + i * 0.22, 0.35) * (1 - prog(t, T.wach, 0.6)) : 0);
export const moon = (t: number) => prog(t, T.donnerstagabend - 0.4, 0.8) * (1 - prog(t, T.wach, 0.9));

// Lichtkegel auf einem Stein
export const spot = (i: number, t: number) => {
  if (i === 4) return prog(t, T.nurFreitag - 0.2, 0.5) * (1 - prog(t, T.wach, 0.6));
  if (i === 3) return prog(t, T.letzter - 0.2, 0.5) * (1 - prog(t, T.doFall + 0.4, 0.5));
  if (i === 2) return prog(t, MI_RISE, 0.8) * (1 - prog(t, T.grenze, 1.0));
  return 0;
};

// Tür: geht beim Twist auf, schließt sich bei „Das Problem liegt …“ bis auf einen Spalt
export const doorAngle = (t: number) => {
  const open = prog(t, T.tuer - 0.15, 1.5, easeOutCubic);
  const close = prog(t, T.grenze, 1.6);
  return lerp(0, 1.25, open) * (1 - close) + 0.05 * close * open;
};
export const doorLight = (t: number) => clamp(doorAngle(t) / 1.25);
// Lichtspalt unter der Tür ab dem Ende
export const doorSlit = (t: number) => 0.35 + 0.65 * prog(t, T.frage - 0.5, 1.2);

// Plattform: in v2 nur Sockel, ohne Schrift und ohne Bruch
export const platLabel = (t: number) => 0.32 + 0 * t;
export const platCrack = (t: number) => 0 * t;
export const platSink = (t: number) => 0 * t;

// Szenenhelligkeit: am Ende ins Schwarz
export const stageVis = (t: number) => 1 - prog(t, T.end + 2.2, 0.9);

// Rückspul-Effekt
export const rewindFx = (t: number) => clamp((t - T.rewind) / 0.1) * (1 - clamp((t - T.rewind - 0.7) / 0.15));
