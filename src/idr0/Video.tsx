// DR-V0 „Im Kleinen gerade“ – kurzes Intro der Lektion Differentialrechnung (Designsystem „Blaupause“, 16:9, ohne Musik).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Ctx} from '../ds/canvas3d/draw';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {FONT, useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {SAFE, TEXT} from '../ds/tokens';
import {Chip, Kicker, Lead, Marker} from '../ds/type';
import {label, linePx} from '../img/kitSet';
import {useCanvasFonts} from '../img/useCanvasFonts';
import {axes, fgraph, gfAt, gp, KOR, LAV, MINT, point, withClip, YEL} from '../igw/kitLimits';
import {Lab, OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {drawScene as draw1} from '../idr1/scene';
import {T as T1} from '../idr1/timeline';
import {drawScene as draw2} from '../idr2/scene';
import {T as T2} from '../idr2/timeline';
import {drawScene as draw3} from '../idr3/scene';
import {T as T3} from '../idr3/timeline';
import {drawScene as draw4} from '../idr4/scene';
import {T as T4} from '../idr4/timeline';
import {drawScene as draw5} from '../idr5/scene';
import {T as T5} from '../idr5/timeline';
import {drawScene as draw6} from '../idr6/scene';
import {T as T6} from '../idr6/timeline';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const [FX, FY, FW, FH] = [800, 250, 1050, 620];
const C: [number, number] = [1380, 600];
const CLIP: [number, number, number, number] = [880, 150, 1880, 1010];

const drawMain = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.du - 0.4, 0.6));
  if (a <= 0.005) return;
  const kb = prog(t, T.nicht - 0.2, 0.8);
  // Parabel um (1, 1)
  const aP = a * (1 - kb);
  if (aP > 0.005) {
    const z = 10 ** (2 * prog(t, T.zehn - 0.6, 6.0));
    const G = gfAt(C, 1, 1, 220 * z, 220 * z);
    const xr = 520 / (220 * z);
    withClip(ctx, CLIP, () => {
      axes(ctx, G, [-0.6, 2.6], [-0.5, 3.2], {alpha: aP * (1 - prog(t, T.zehn, 1.0)), xt: [1], yt: [1]});
      const aT = aP * prog(t, T.gerade, 0.6);
      fgraph(ctx, G, (x) => 1 + 2 * (x - 1), 1 - xr, 1 + xr, {alpha: aT, color: LAV, width: 4, N: 4, dash: [12, 9]});
      fgraph(ctx, G, (x) => x * x, 1 - xr, 1 + xr, {alpha: aP, width: 5, N: 200, draw: prog(t, T.parabel, 1.2)});
      // Steigungsdreieck in Pixeln
      const d = 110 / (220 * z);
      const aD = aP * prog(t, T.gerade + 0.8, 0.5);
      linePx(ctx, gp(G, 1, 1), gp(G, 1 + d, 1), {color: MINT, alpha: aD, width: 4});
      linePx(ctx, gp(G, 1 + d, 1), gp(G, 1 + d, 1 + 2 * d), {color: MINT, alpha: aD, width: 4});
      label(ctx, [gp(G, 1 + d, 1)[0] + 24, gp(G, 1, 1 + d)[1]], '2', {size: 30, color: MINT, alpha: aD, weight: 800, mono: true, align: 'left'});
      label(ctx, [gp(G, 1 + d / 2, 1)[0], gp(G, 1, 1)[1] + 26], '1', {size: 30, color: MINT, alpha: aD, weight: 800, mono: true});
      point(ctx, gp(G, 1, 1), {alpha: aP, r: 9, color: YEL});
    });
    label(ctx, [1760, 220], `×${Math.round(z)}`, {size: 40, color: YEL, alpha: aP * prog(t, T.zehn - 0.6, 0.5), weight: 800, mono: true});
    label(ctx, [1620, 960], 'slope 2: the derivative', {size: 34, color: LAV, alpha: aP * prog(t, T.ist, 0.5), weight: 800});
  }
  // Betrag um 0
  const aB = a * kb;
  if (aB > 0.005) {
    const z = 10 ** (2 * prog(t, T.betrag, 3.0));
    const G = gfAt(C, 0, 0.4 / z, 300 * z, 300 * z);
    const xr = 520 / (300 * z);
    withClip(ctx, CLIP, () => {
      fgraph(ctx, G, Math.abs, -xr, xr, {alpha: aB, width: 5, N: 20});
      point(ctx, gp(G, 0, 0), {alpha: aB, r: 9, color: KOR});
    });
    label(ctx, [1760, 220], `×${Math.round(z)}`, {size: 40, color: YEL, alpha: aB, weight: 800, mono: true});
    label(ctx, [1380, 960], '|x|: the kink stays', {size: 34, color: KOR, alpha: aB * prog(t, T.betrag + 1.0, 0.5), weight: 800});
  }
};

const PREVIEWS = [
  {at: () => T.du, end: () => T.p2, src: () => T1.zehn - 1.0, speed: 1.0, draw: draw1, box: [880, 150, 1890, 1010], title: 'What a tangent is'},
  {at: () => T.p2, end: () => T.p3, src: () => T2.wachsen, speed: 1.6, draw: draw2, box: [880, 150, 1890, 1010], title: 'Rectangle and gears'},
  {at: () => T.p3, end: () => T.p4, src: () => T3.fahr + 2.0, speed: 3.0, draw: draw3, box: [880, 150, 1890, 1010], title: 'Reading the derivative'},
  {at: () => T.p4, end: () => T.p5, src: () => T4.versch, speed: 1.6, draw: draw4, box: [880, 150, 1890, 1010], title: 'Exactly 120 at some moment'},
  {at: () => T.p5, end: () => T.p6, src: () => T5.newton + 0.6, speed: 2.0, draw: draw5, box: [880, 150, 1890, 1010], title: 'The tangent as a tool'},
  {at: () => T.p6, end: () => T.an + 0.6, src: () => T6.daraus, speed: 1.6, draw: draw6, box: [880, 150, 1890, 1010], title: 'More than a straight line'},
];

export const VideoIDR0: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawMain(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.zoom, T.nicht, 0.6, 0.5);
  const s2 = life(t, T.nicht, T.du, 0.6, 0.5);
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

      <Kicker x={X} y={110} p={s1}>Zooming into a curve</Kicker>
      <Kicker x={X} y={110} p={s2}>Not every curve</Kicker>
      <Kicker x={X} y={110} p={s4}>In this lesson</Kicker>

      <Lead x={X} y={230} size={36} width={600} p={s1 * prog(t, T.zehn, 0.6)}>
        ×10: almost straight. ×100: <Marker p={prog(t, T.zehn + 3.0, 0.6)}>a line.</Marker>
      </Lead>
      <Lead x={X} y={380} size={34} width={600} p={s1 * prog(t, T.sagt, 0.6)} color={TEXT.secondary}>
        Its slope says how fast the function changes exactly here.
      </Lead>
      <Lead x={X} y={530} size={38} width={600} p={s1 * prog(t, T.ist, 0.6)}>
        This is the <Marker p={prog(t, T.ist + 0.8, 0.6)}>derivative.</Marker>
      </Lead>
      <Lead x={X} y={230} size={36} width={600} p={s2 * prog(t, T.betrag, 0.6)}>
        The absolute value keeps its kink at 0, no matter how far you zoom in.
      </Lead>
      <Lead x={X} y={420} size={36} width={600} p={s2 * prog(t, T.fast, 0.6)}>
        Almost everything in differential calculus follows <Marker p={prog(t, T.fast + 1.6, 0.6)}>from this picture.</Marker>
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
        Videos in this lesson
      </Lab>

      <TitleLayer t={t} T={T} origin={[1340, 560]} step={60} kicker="Differential calculus · Introduction" title="Straight on a small scale" size={116} lead={<>What is left <Marker p={prog(t, T.mark, 0.7)}>under the magnifying glass.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[1340, 560]} step={60} kicker="Differential calculus" title="Let’s go" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.zehn} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.ist + 0.8} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.betrag + 1.0} src="sfx/buzz.wav" vol={0.05} />
      {PREVIEWS.map((p, i) => (
        <Sfx key={i} at={p.at()} src="sfx/tick.wav" vol={0.08} />
      ))}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
