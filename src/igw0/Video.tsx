// GW-V0 „Null durch null“ – kurzes Intro der Lektion Grenzwerte (Designsystem „Blaupause“, 16:9, ohne Musik).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Ctx} from '../ds/canvas3d/draw';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {FONT, useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Chip, Kicker, Lead, Marker} from '../ds/type';
import {label, linePx, ok} from '../img/kitSet';
import {useCanvasFonts} from '../img/useCanvasFonts';
import {dotPx} from '../ilg/kitLogic';
import {axes, CHALK, fgraph, GF, gp, KOR, LAV, lerpN, MIST, point, YEL} from '../igw/kitLimits';
import {Lab, OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {drawScene as draw1} from '../igw1/scene';
import {T as T1} from '../igw1/timeline';
import {drawScene as draw2} from '../igw2/scene';
import {T as T2} from '../igw2/timeline';
import {drawScene as draw3} from '../igw3/scene';
import {T as T3} from '../igw3/timeline';
import {drawScene as draw4} from '../igw4/scene';
import {T as T4} from '../igw4/timeline';
import {drawScene as draw5} from '../igw5/scene';
import {T as T5} from '../igw5/timeline';
import {drawScene as draw6} from '../igw6/scene';
import {T as T6} from '../igw6/timeline';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const [FX, FY, FW, FH] = [800, 250, 1050, 620];

// Fallweg s = 5t², Durchschnittsgeschwindigkeit zwischen 1 und 1 + h ist 10 + 5h
const s = (tau: number) => 5 * tau * tau;
const avg = (h: number) => (s(1 + h) - s(1)) / h;
ok([1, 0.1, 0.01].every((h) => Math.abs(avg(h) - (10 + 5 * h)) < 1e-9) && avg(1) === 15, 'Sekanten 15; 10,5; 10,05');
ok(Math.abs(s(1.1) - s(1) - 1.05) < 1e-12, 'im ersten Zehntel 1,05 m');

const G: GF = {o: [1180, 930], ux: 330, uy: 33};
const drawMain = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.du - 0.4, 0.6));
  if (a <= 0.005) return;
  // Fallweg links
  const fx = 960;
  const aF = a * prog(t, T.stein, 0.5);
  linePx(ctx, [fx, gp(G, 0, 0)[1] - 20 * G.uy], [fx, gp(G, 0, 0)[1]], {color: MIST, alpha: aF * 0.6, width: 2});
  [0, 5, 10, 15, 20].forEach((m) => {
    const y = gp(G, 0, 20 - m)[1];
    linePx(ctx, [fx - 8, y], [fx + 8, y], {color: MIST, alpha: aF * 0.7, width: 2});
    label(ctx, [fx - 18, y], `${m} m`, {size: 20, color: MIST, alpha: aF, weight: 600, mono: true, align: 'right'});
  });
  const tau = 2 * prog(t, T.stein + 0.3, 2.4) * (1 - prog(t, T.wie + 1.0, 0.4)) + prog(t, T.wie + 1.0, 0.5);
  dotPx(ctx, [fx, gp(G, 0, 20 - s(tau))[1]], 13, CHALK, aF, 0.3);
  // Graph s(t)
  const aG = a * prog(t, T.nach, 0.6);
  axes(ctx, G, [0, 2.1], [0, 21.5], {alpha: aG, xt: [1, 2], yt: [{v: 5, s: '5'}, {v: 20, s: '20'}], xName: 't', yName: 's'});
  fgraph(ctx, G, s, 0, 2.02, {alpha: aG, draw: prog(t, T.nach + 0.4, 1.4)});
  // Sekante: h von 1 über 0,1 nach 0,01
  const lh = lerpN(0, 1, prog(t, T.zehntel, 1.4)) + lerpN(0, 1, prog(t, T.hundert, 1.4));
  const h = 10 ** -lh;
  const aS = a * prog(t, T.sek, 0.5) * (1 - prog(t, T.trotz + 0.6, 0.6) * 0.7);
  const m = avg(h);
  const sec = (x: number) => 5 + m * (x - 1);
  fgraph(ctx, G, sec, 0.45, 2.05, {alpha: aS, color: LAV, width: 3, yr: [-1, 22], N: 20});
  point(ctx, gp(G, 1, 5), {alpha: aG, r: 9, color: YEL});
  point(ctx, gp(G, 1 + h, s(1 + h)), {alpha: aS, r: 8, color: LAV});
  label(ctx, [1520, 250], `${m.toFixed(lh < 0.5 ? 0 : lh < 1.5 ? 1 : 2).replace('.', ',')} m/s`, {size: 40, color: LAV, alpha: aS * (1 - prog(t, T.trotz + 0.3, 0.4)), weight: 800, mono: true});
  label(ctx, [1520, 300], `h = ${h < 0.015 ? '0,01' : h < 0.15 ? '0,1' : '1'} s`, {size: 26, color: MIST, alpha: aS * (1 - prog(t, T.trotz + 0.3, 0.4)), weight: 700, mono: true});
  // 0/0
  const aN = a * prog(t, T.aber + 1.6, 0.5) * (1 - prog(t, T.trotz + 0.4, 0.5));
  label(ctx, [gp(G, 1, 5)[0] + 120, gp(G, 1, 5)[1] + 30], '0 m / 0 s', {size: 34, color: KOR, alpha: aN, weight: 800, mono: true});
  // Tangente und Grenzwert
  const aT = a * prog(t, T.trotz + 0.6, 0.6);
  fgraph(ctx, G, (x) => 5 + 10 * (x - 1), 0.5, 2.05, {alpha: aT, color: YEL, width: 3.5, yr: [-1, 22], N: 10});
  label(ctx, [1520, 250], '→ 10 m/s', {size: 44, color: YEL, alpha: aT, weight: 800, mono: true});
  label(ctx, [1520, 340], 'Grenzwert', {size: 52, color: YEL, alpha: a * prog(t, T.zahl + 2.6, 0.6), weight: 800});
};

const PREVIEWS = [
  {at: () => T.du, end: () => T.p2, src: () => T1.zu - 0.4, speed: 1.0, draw: draw1, box: [880, 150, 1890, 1010], title: 'Nur die Nähe zählt'},
  {at: () => T.p2, end: () => T.p3, src: () => T2.kasten - 0.5, speed: 1.2, draw: draw2, box: [880, 150, 1890, 1010], title: 'Der ε-δ-Kasten'},
  {at: () => T.p3, end: () => T.p4, src: () => T3.rechne, speed: 1.4, draw: draw3, box: [880, 150, 1890, 1010], title: 'Links, rechts, unendlich'},
  {at: () => T.p4, end: () => T.p5, src: () => T4.erste - 0.5, speed: 1.4, draw: draw4, box: [880, 150, 1890, 1010], title: 'Null durch null'},
  {at: () => T.p5, end: () => T.p6, src: () => T5.vergr, speed: 1.6, draw: draw5, box: [880, 150, 1890, 1010], title: 'Kleine Winkel, große Zahlen'},
  {at: () => T.p6, end: () => T.an + 0.6, src: () => T6.zeichne + 0.4, speed: 1.8, draw: draw6, box: [880, 150, 1890, 1010], title: 'Es muss eine Stelle geben'},
];

export const VideoIGW0: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawMain(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.stein, T.trotz, 0.6, 0.5);
  const s2 = life(t, T.trotz, T.du, 0.6, 0.5);
  const s4 = life(t, T.du, T.an + 0.6, 0.6, 0.5);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1340, 540]} />
      <Canvas3D t={t} draw={draw} />
      {fonts &&
        PREVIEWS.map((p, i) => {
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

      <Kicker x={X} y={110} p={s1}>Ein fallender Stein</Kicker>
      <Kicker x={X} y={110} p={s2}>Was man nie einsetzt</Kicker>
      <Kicker x={X} y={110} p={s4}>In dieser Lektion</Kicker>

      <Lead x={X} y={230} size={36} width={600} p={s1 * prog(t, T.wie, 0.6)}>
        Wie schnell ist der Stein <Marker p={prog(t, T.wie + 1.4, 0.6)}>genau nach einer Sekunde?</Marker>
      </Lead>
      <Lead x={X} y={380} size={32} width={600} p={s1 * prog(t, T.geschw, 0.6)} color={TEXT.secondary}>
        Geschwindigkeit ist Weg durch Zeit: 15, dann 10,5, dann 10,05 Meter pro Sekunde.
      </Lead>
      <Lead x={X} y={520} size={36} width={600} p={s1 * prog(t, T.aber, 0.6)}>
        Im Zeitpunkt selbst: <span style={{color: MATH.coral.base}}>0 Meter durch 0 Sekunden.</span>
      </Lead>
      <Lead x={X} y={230} size={38} width={600} p={s2 * prog(t, T.trotz, 0.6)}>
        Trotzdem steuern die Werte klar auf 10 zu.
      </Lead>
      <Lead x={X} y={400} size={36} width={600} p={s2 * prog(t, T.zahl, 0.6)}>
        Eine Zahl, die man nie einsetzt und trotzdem sicher kennt: ein <Marker p={prog(t, T.zahl + 2.6, 0.6)}>Grenzwert.</Marker>
      </Lead>

      {PREVIEWS.map((p, i) => {
        const a = s4 * prog(t, (i === 0 ? T.du : p.at()) - 0.2, 0.5);
        const cur = life(t, p.at(), p.end(), 0.3, 0.3);
        return (
          <div key={i} style={{position: 'absolute', left: X, top: 260 + i * 100, display: 'flex', alignItems: 'center', gap: 26, opacity: clamp(a * 2) * (0.5 + 0.5 * cur)}}>
            <Chip n={i + 1} p={a} size={54} />
            <span style={{fontFamily: FONT.body, fontWeight: 600, fontSize: 33, color: TEXT.primary}}>{p.title}</span>
          </div>
        );
      })}
      <Lab x={FX} y={FY - 26} a={s4 * prog(t, T.du - 0.2, 0.5)} align={0} size={24}>
        Videos dieser Lektion
      </Lab>

      <TitleLayer t={t} T={T} origin={[1340, 560]} step={60} kicker="Grenzwerte · Einstieg" title="Null durch null" size={116} lead={<>Was man nie einsetzt <Marker p={prog(t, T.mark, 0.7)}>und trotzdem kennt.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[1340, 560]} step={60} kicker="Grenzwerte" title="Los geht’s" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.stein + 2.6} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.aber + 1.6} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={T.zahl + 2.6} src="sfx/accent_small.wav" vol={0.1} />
      {PREVIEWS.map((p, i) => (
        <Sfx key={i} at={p.at()} src="sfx/tick.wav" vol={0.08} />
      ))}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
