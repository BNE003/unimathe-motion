// IR-V0 „Streifen für Streifen“ – kurzes Intro der Lektion Integralrechnung (Designsystem „Blaupause“, 16:9, ohne Musik).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Ctx} from '../ds/canvas3d/draw';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {FONT, useTexFonts} from '../ds/fonts';
import {bump, clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {SAFE, TEXT} from '../ds/tokens';
import {Chip, Kicker, Lead, Marker} from '../ds/type';
import {label, linePx} from '../img/kitSet';
import {useCanvasFonts} from '../img/useCanvasFonts';
import {area, axes, CHALK, fgraph, fmt, gfAt, gp, meter, MIST, point, riemann, SKY, sqr, strips, YEL} from '../iir/kitIntegral';
import {Lab, OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {drawScene as draw1} from '../iir1/scene';
import {T as T1} from '../iir1/timeline';
import {drawScene as draw2} from '../iir2/scene';
import {T as T2} from '../iir2/timeline';
import {drawScene as draw3} from '../iir3/scene';
import {T as T3} from '../iir3/timeline';
import {drawScene as draw4} from '../iir4/scene';
import {T as T4} from '../iir4/timeline';
import {drawScene as draw5} from '../iir5/scene';
import {T as T5} from '../iir5/timeline';
import {drawScene as draw6} from '../iir6/scene';
import {T as T6} from '../iir6/timeline';
import {drawScene as draw7} from '../iir7/scene';
import {T as T7} from '../iir7/timeline';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const [FX, FY, FW, FH] = [800, 250, 1050, 620];
const G = gfAt([1470, 660], 1, 2, 330, 88);
const GC: [number, number] = [1010, 380];

// Tacho: Halbkreis, Nadel nach v
const gauge = (ctx: Ctx, v: number, alpha: number) => {
  if (alpha <= 0.005) return;
  const R = 120;
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = CHALK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(GC[0], GC[1], R, Math.PI, 2 * Math.PI);
  ctx.stroke();
  ctx.globalAlpha = 1;
  for (let k = 0; k <= 4; k++) {
    const th = Math.PI + (k / 4) * Math.PI;
    linePx(ctx, [GC[0] + Math.cos(th) * (R - 16), GC[1] + Math.sin(th) * (R - 16)], [GC[0] + Math.cos(th) * R, GC[1] + Math.sin(th) * R], {color: MIST, alpha, width: 2.5});
  }
  const th = Math.PI + clamp(v / 4) * Math.PI;
  linePx(ctx, GC, [GC[0] + Math.cos(th) * (R - 22), GC[1] + Math.sin(th) * (R - 22)], {color: YEL, alpha, width: 5});
  point(ctx, GC, {alpha, r: 9});
  label(ctx, [GC[0], GC[1] + 34], `v = ${fmt(v, 1)}`, {size: 26, color: YEL, alpha, weight: 800, mono: true});
};

const drawMain = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.du - 0.4, 0.6));
  if (a <= 0.005) return;
  const tau = 2 * prog(t, T.tacho + 0.4, T.zerlege - T.tacho, (x) => x);
  axes(ctx, G, [0, 2.45], [0, 4.6], {alpha: a, xt: [1, 2], yt: [4], xName: 't', yName: 'v'});
  const n = t < T.n8 ? 4 : t < T.n16 ? 8 : t < T.n64 ? 16 : 64;
  const aS = a * prog(t, T.zerlege, 0.6) * (1 - prog(t, T.diese + 0.6, 0.8));
  strips(ctx, G, sqr, 0, 2, n, {alpha: aS, show: t < T.vier ? 4 * prog(t, T.jedem, 3.0) : n});
  area(ctx, G, sqr, 0, 2, {alpha: a * prog(t, T.diese + 0.6, 0.8), fill: 0.4});
  fgraph(ctx, G, sqr, 0, Math.max(tau, 0.001), {alpha: a});
  fgraph(ctx, G, sqr, tau, 2.1, {alpha: a * prog(t, T.zerlege, 0.6)});
  point(ctx, gp(G, tau, sqr(tau)), {alpha: a * (1 - prog(t, T.zerlege, 0.5)), r: 9});
  gauge(ctx, sqr(tau), a * (1 - prog(t, T.vier, 0.6)));
  label(ctx, [GC[0], GC[1] - 160], 'Tacho', {size: 26, color: SKY, alpha: a * (1 - prog(t, T.vier, 0.6)), weight: 800});
  const done = t >= T.diese;
  meter(ctx, [1300, 330], done ? 'Integral' : `Summe · n = ${n}`, done ? '8/3 ≈ 2,67' : fmt(riemann(sqr, 0, 2, n, 'l'), 2), {
    alpha: a * prog(t, T.vier, 0.5),
    w: 280,
    size: 36,
    glow: bump(t, T.diese, 1.2),
  });
};

const BOX: [number, number, number, number] = [800, 120, 1910, 1010];
const PREVIEWS = [
  {at: () => T.du, end: () => T.p2, src: () => T1.schieb - 0.6, speed: 1.2, draw: draw1, title: 'Vom Tacho zur Strecke'},
  {at: () => T.p2, end: () => T.p3, src: () => T2.von, speed: 1.8, draw: draw2, title: 'Fläche mit Vorzeichen'},
  {at: () => T.p3, end: () => T.p4, src: () => T3.solange, speed: 3.0, draw: draw3, title: 'Die wachsende Fläche'},
  {at: () => T.p4, end: () => T.p5, src: () => T4.streifen + 1.0, speed: 2.0, draw: draw4, title: 'Die gedehnte Achse'},
  {at: () => T.p5, end: () => T.p6, src: () => T5.teilt + 0.6, speed: 2.4, draw: draw5, title: 'Das Rechteck rückwärts'},
  {at: () => T.p6, end: () => T.p7, src: () => T6.integ + 1.0, speed: 3.0, draw: draw6, title: 'Unendlich lang, endlich groß'},
  {at: () => T.p7, end: () => T.an + 0.6, src: () => T7.schneide, speed: 1.6, draw: draw7, title: 'Zerlegen, annähern, aufsummieren'},
];

export const VideoIIR0: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawMain(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.tacho, T.fast, 0.6, 0.5);
  const s2 = life(t, T.fast, T.du, 0.6, 0.5);
  const s4 = life(t, T.du, T.an + 0.6, 0.6, 0.5);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1340, 540]} />
      <Canvas3D t={t} draw={draw} />
      {fonts &&
        PREVIEWS.map((p, i) => {
          const a = life(t, p.at(), p.end(), 0.4, 0.3);
          if (a <= 0.005) return null;
          const tp = p.src() + (t - p.at()) * p.speed;
          const [x0, y0, x1, y1] = BOX;
          const sc = Math.min(FW / (x1 - x0), FH / (y1 - y0));
          const ox = (FW - (x1 - x0) * sc) / 2 - x0 * sc;
          const oy = (FH - (y1 - y0) * sc) / 2 - y0 * sc;
          return (
            <div key={i} style={{position: 'absolute', left: FX, top: FY, width: FW, height: FH, overflow: 'hidden', borderRadius: 18, border: '2px solid rgba(169,190,255,0.25)', background: 'rgba(8,16,44,0.55)', opacity: a}}>
              <Canvas3D t={tp} draw={p.draw} style={{left: ox, top: oy, width: 1920, height: 1080, transform: `scale(${sc})`, transformOrigin: '0 0'}} />
            </div>
          );
        })}

      <Kicker x={X} y={110} p={s1}>Strecke aus dem Tacho</Kicker>
      <Kicker x={X} y={110} p={s2}>Der rote Faden</Kicker>
      <Kicker x={X} y={110} p={s4}>In dieser Lektion</Kicker>

      <Lead x={X} y={230} size={36} width={600} p={s1 * prog(t, T.tacho, 0.6)}>
        Der Tacho zeigt nur, wie schnell. <Marker p={prog(t, T.wie, 0.6)}>Wie weit?</Marker>
      </Lead>
      <Lead x={X} y={380} size={34} width={600} p={s1 * prog(t, T.jedem, 0.6)} color={TEXT.secondary}>
        Jeder kurze Abschnitt: Geschwindigkeit mal Dauer, ein schmaler Streifen.
      </Lead>
      <Lead x={X} y={540} size={38} width={600} p={s1 * prog(t, T.diese, 0.6)}>
        Die Zahl, der die Summen zustreben: <Marker p={prog(t, T.diese + 0.8, 0.6)}>das Integral.</Marker>
      </Lead>
      <Lead x={X} y={300} size={40} width={620} p={s2 * prog(t, T.fast, 0.6)}>
        Streifen für Streifen: Fast alles in der Integralrechnung folgt <Marker p={prog(t, T.fast + 1.8, 0.6)}>aus diesem Bild.</Marker>
      </Lead>

      {PREVIEWS.map((p, i) => {
        const a = s4 * prog(t, (i === 0 ? T.du : p.at()) - 0.2, 0.5);
        const cur = life(t, p.at(), p.end(), 0.3, 0.3);
        return (
          <div key={i} style={{position: 'absolute', left: X, top: 220 + i * 92, display: 'flex', alignItems: 'center', gap: 24, opacity: clamp(a * 2) * (0.5 + 0.5 * cur)}}>
            <Chip n={i + 1} p={a} size={50} />
            <span style={{fontFamily: FONT.body, fontWeight: 600, fontSize: 30, color: TEXT.primary}}>{p.title}</span>
          </div>
        );
      })}
      <Lab x={FX} y={FY - 26} a={s4 * prog(t, T.du - 0.2, 0.5)} align={0} size={24}>
        Videos dieser Lektion
      </Lab>

      <TitleLayer t={t} T={T} origin={[1340, 560]} step={60} kicker="Integralrechnung · Einstieg" title="Streifen für Streifen" size={116} lead={<>Wie viel sich <Marker p={prog(t, T.mark, 0.7)}>insgesamt ansammelt.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[1340, 560]} step={60} kicker="Integralrechnung" title="Los geht’s" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.vier} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.n64} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.diese} src="sfx/accent_small.wav" vol={0.1} />
      {PREVIEWS.map((p, i) => (
        <Sfx key={i} at={p.at()} src="sfx/tick.wav" vol={0.08} />
      ))}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
