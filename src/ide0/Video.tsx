// DE-V0 „Eine Zahl für eine Abbildung“ – kurzes Intro der Lektion Determinanten (Designsystem „Blaupause“, 16:9, ohne Musik).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Ctx} from '../ds/canvas3d/draw';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {FONT, useTexFonts} from '../ds/fonts';
import {bump, clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Chip, Kicker, Lead, Marker} from '../ds/type';
import {arrow2, drawAxes2, L2, M2, mul, P2, px, Win, withClip} from '../ima/kit2d';
import {Lab, OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {drawWarpGrid, Map2} from '../ila/warp';
import {det, lerpM} from '../ima/kit2d';
import {drawScene as draw1} from '../ide1/scene';
import {T as T1} from '../ide1/timeline';
import {drawScene as draw2} from '../ide2/scene';
import {T as T2} from '../ide2/timeline';
import {drawScene as draw3} from '../ide3/scene';
import {T as T3} from '../ide3/timeline';
import {drawScene as draw4} from '../ide4/scene';
import {T as T4} from '../ide4/timeline';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const [FX, FY, FW, FH] = [800, 250, 1050, 620];
const W0: Win = {ox: 1250, oy: 700, u: 105, clip: [930, 190, 1850, 1000]};
const id: Map2 = (p) => p;
const A5: M2 = [
  [3, 1],
  [1, 2],
];
const S: M2 = [
  [0, 1],
  [1, 0],
];
const Q: M2 = [
  [1, 2],
  [2, 4],
];
const I2m: M2 = [
  [1, 0],
  [0, 1],
];
export const MatAt = (t: number): M2 => {
  if (t < T.vorz) return lerpM(I2m, A5, prog(t, T.faktor + 0.3, 2.0));
  if (t < T.null) return lerpM(A5, S, prog(t, T.vorz + 0.3, 1.8));
  if (t < T.fangen) return lerpM(S, Q, prog(t, T.null + 0.3, 1.8));
  return lerpM(Q, I2m, prog(t, T.fangen, 1.0));
};
const mapAt = (t: number): Map2 => {
  const M = MatAt(t);
  return (p) => mul(M, p);
};
const HOUSE: P2[] = [
  [0.25, 0.2],
  [1.05, 0.2],
  [1.05, 0.8],
  [0.65, 1.2],
  [0.25, 0.8],
];


const drawMain = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.p1 - 0.6, 0.6)) + prog(t, T.fangen, 0.8);
  if (a <= 0.005) return;
  const m = mapAt(t);
  withClip(ctx, W0, () => {
    drawWarpGrid(ctx, W0, id, {alpha: 0.1 * a, n: 9});
    drawWarpGrid(ctx, W0, m, {alpha: 0.45 * a, n: 9, colA: MATH.sky.base, colB: MATH.coral.base, width: 1.5});
    drawAxes2(ctx, W0, {alpha: 0.7 * a, x: [-3, 5.6], y: [-3, 4.8]});
    // Haus
    const h = a * prog(t, T.zahl + 0.6, 0.8);
    const pts = HOUSE.map((q) => px(W0, m(q)));
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.globalAlpha = 0.28 * h;
    ctx.fillStyle = MATH.mint.base;
    ctx.fill();
    ctx.globalAlpha = h;
    ctx.strokeStyle = MATH.mint.base;
    ctx.lineWidth = 3.5;
    ctx.stroke();
    ctx.globalAlpha = 1;
    // Ursprung
    const o = px(W0, m([0, 0]));
    ctx.globalAlpha = a;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(o[0], o[1], 8 + 4 * bump(t, T.null + 1.8, 1.4), 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    const eA = a * life(t, T.zahl, T.fangen, 0.6, 0.6);
    arrow2(ctx, W0, [0, 0], m([1, 0]), {color: MATH.sky.base, alpha: eA, width: 7, head: 26, glow: 0.4 + bump(t, T.faktor, 1.6)});
    arrow2(ctx, W0, [0, 0], m([0, 1]), {color: MATH.coral.base, alpha: eA, width: 7, head: 26, glow: 0.4 + bump(t, T.faktor, 1.6)});
  });
};

const PREVIEWS = [
  {at: () => T.p1, end: () => T.p2, src: () => T1.dreh, speed: 1.4, draw: draw1, box: [920, 200, 1840, 1010], title: 'Der Flächenfaktor'},
  {at: () => T.p2, end: () => T.p3, src: () => T2.schiebe + 0.6, speed: 1.0, draw: draw2, box: [920, 200, 1840, 1010], title: 'Drei Regeln für eine Fläche'},
  {at: () => T.p3, end: () => T.p4, src: () => T3.zuerst, speed: 1.6, draw: draw3, box: [900, 150, 1840, 1000], title: 'Ein Spat wird zum Quader'},
  {at: () => T.p4, end: () => T.fangen + 0.3, src: () => T4.bQ, speed: 1.4, draw: draw4, box: [920, 200, 1840, 1010], title: 'Faktoren multiplizieren sich'},
];

export const VideoIDE0: React.FC = () => {
  useTexFonts();
  const t = useT();
  const s1 = life(t, T.zahl, T.lektion, 0.6, 0.5);
  const s4 = life(t, T.lektion, T.fangen, 0.6, 0.5);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1250, 560]} />
      <Canvas3D t={t} draw={drawMain} />
      {PREVIEWS.map((p, i) => {
        const a = life(t, p.at(), p.end(), 0.5, 0.4);
        if (a <= 0.005) return null;
        const tp = p.src() + (t - p.at()) * p.speed;
        const [x0, y0, x1, y1] = p.box;
        const sc = Math.min(FW / (x1 - x0), FH / (y1 - y0));
        const ox = (FW - (x1 - x0) * sc) / 2 - x0 * sc;
        const oy = (FH - (y1 - y0) * sc) / 2 - y0 * sc;
        return (
          <div key={i} style={{position: 'absolute', left: FX, top: FY, width: FW, height: FH, overflow: 'hidden', borderRadius: 18, border: '2px solid rgba(169,190,255,0.25)', background: 'rgba(8,16,44,0.55)', opacity: a}}>
            <Canvas3D t={tp} draw={p.draw} style={{left: ox, top: oy, width: 1920, height: 1080, transform: `scale(${sc})`, transformOrigin: '0 0'}} />
          </div>
        );
      })}

      <Kicker x={X} y={110} p={s1}>Eine Zahl</Kicker>
      <Kicker x={X} y={110} p={s4}>In dieser Lektion</Kicker>
      <Lead x={X} y={300} size={44} width={760} p={life(t, T.faktor, T.vorz, 0.6, 0.4)}>
        Fläche mal <Marker p={prog(t, T.faktor + 1.6, 0.7)}>det A = 5</Marker>
      </Lead>
      <Lead x={X} y={300} size={44} width={760} p={life(t, T.vorz, T.null, 0.6, 0.4)}>
        Minus: die Ebene wird <Marker p={prog(t, T.vorz + 1.6, 0.7)}>umgedreht.</Marker>
      </Lead>
      <Lead x={X} y={300} size={44} width={760} p={life(t, T.null, T.lektion, 0.6, 0.4)}>
        Null: alles auf einer Geraden, <Marker p={prog(t, T.null + 1.8, 0.7)}>keine Umkehrung.</Marker>
      </Lead>
      <Tex tex={String.raw`\det = ${(Math.round(det(MatAt(t)) * 10) / 10).toFixed(1).replace('.', '{,}')}`} x={X} y={470} size={64} opacity={life(t, T.faktor, T.lektion, 0.6, 0.4)} />
      {PREVIEWS.map((p, i) => {
        const a = s4 * prog(t, p.at() - 0.2, 0.5);
        const cur = life(t, p.at(), p.end(), 0.3, 0.3);
        return (
          <div key={i} style={{position: 'absolute', left: X, top: 300 + i * 120, display: 'flex', alignItems: 'center', gap: 26, opacity: clamp(a * 2) * (0.5 + 0.5 * cur)}}>
            <Chip n={i + 1} p={a} size={58} />
            <span style={{fontFamily: FONT.body, fontWeight: 600, fontSize: 36, color: TEXT.primary}}>{p.title}</span>
          </div>
        );
      })}
      <Lab x={FX} y={FY - 26} a={s4 * prog(t, T.p1 - 0.2, 0.5)} align={0} size={24}>
        Videos dieser Lektion
      </Lab>

      <TitleLayer t={t} T={T} origin={[W0.ox, W0.oy]} step={W0.u} kicker="Determinanten · Einstieg" title="Eine Zahl für eine Abbildung" size={116} lead={<>Fläche, Orientierung, <Marker p={prog(t, T.mark, 0.7)}>Umkehrbarkeit.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[W0.ox, W0.oy]} step={W0.u} kicker="Determinanten" title="Los geht’s" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.faktor + 1.6} src="sfx/accent_small.wav" vol={0.1} />
      {[T.p1, T.p2, T.p3, T.p4].map((a, i) => (
        <Sfx key={i} at={a} src="sfx/tick.wav" vol={0.08} />
      ))}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
