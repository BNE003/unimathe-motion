// KO-V0 „Teilen erlaubt“ – kurzes Intro der Lektion Körper (Designsystem „Blaupause“, 16:9, ohne Musik).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Ctx} from '../ds/canvas3d/draw';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {FONT, useTexFonts} from '../ds/fonts';
import {bump, clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {SAFE, TEXT} from '../ds/tokens';
import {Chip, Kicker, Lead, Marker} from '../ds/type';
import {label, XY} from '../img/kitSet';
import {useCanvasFonts} from '../img/useCanvasFonts';
import {chip} from '../igr/kitGroup';
import {axis, bead, NL} from '../iri/kitRing';
import {CHALK, chord, clockRing, KOR, MINT, MIST, sm, YEL} from '../iko/kitField';
import {Lab, OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {drawScene as draw1} from '../iko1/scene';
import {T as T1} from '../iko1/timeline';
import {drawScene as draw2} from '../iko2/scene';
import {T as T2} from '../iko2/timeline';
import {drawScene as draw3} from '../iko3/scene';
import {T as T3} from '../iko3/timeline';
import {drawScene as draw4} from '../iko4/scene';
import {T as T4} from '../iko4/timeline';
import {drawScene as draw5} from '../iko5/scene';
import {T as T5} from '../iko5/timeline';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const [FX, FY, FW, FH] = [800, 250, 1050, 620];
const NL0: NL = {ox: 1340, y: 540, u: 64};
const C7: XY = [1340, 600];

const drawMain = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.lektion - 0.4, 0.6));
  if (a <= 0.005) return;
  // Zahlengerade: mal 2 streckt, die Brüche nehmen es zurück
  const aL = a * (1 - prog(t, T.ring - 0.3, 0.6));
  if (aL > 0.005) {
    const st = sm(prog(t, T.ganzen, 1.2, (x) => x)) * (1 - sm(prog(t, T.brueche + 1.6, 1.4, (x) => x)));
    const hit = prog(t, T.brueche, 0.6);
    axis(ctx, NL0, -6, 6, {alpha: aL, size: 22, labelA: (v) => (st > 0.5 && v % 2 !== 0 && hit < 0.5 ? 0.3 : 0.8)});
    for (let v = -3; v <= 3; v++) bead(ctx, NL0, v * (1 + st), {alpha: aL, color: v === 0 ? MINT : CHALK, r: 10});
    for (let v = -3; v < 3; v++) bead(ctx, NL0, (v + 0.5) * (1 + st), {alpha: aL * hit, color: YEL, r: 8, glow: v === 0 ? bump(t, T.brueche + 0.8, 1.4) : 0, name: v === 0 ? '1/2' : undefined});
    label(ctx, [1340, 380], 'times 2: stretch', {size: 32, color: '#B9A8FF', alpha: aL * life(t, T.ganzen, T.brueche, 0.4, 0.4), weight: 800});
    label(ctx, [1340, 700], '2 · x = 1 ?', {size: 36, color: KOR, alpha: aL * life(t, T.ganzen + 1.0, T.brueche + 0.4, 0.4, 0.4), weight: 800, mono: true});
    label(ctx, [1340, 380], 'divide = take back stretching', {size: 32, color: YEL, alpha: aL * prog(t, T.brueche + 1.6, 0.5), weight: 800});
  }
  // Körper: ℚ, ℝ, ℂ und die Uhr mit sieben Stunden
  const aR = a * prog(t, T.ring, 0.6);
  if (aR > 0.005) {
    label(ctx, [1340, 230], 'Field', {size: 80, color: YEL, alpha: aR, weight: 800});
    ['ℚ', 'ℝ', 'ℂ'].forEach((s, i) => chip(ctx, [1160 + i * 180, 340], s, CHALK, {alpha: a * prog(t, T.rat + i * 0.5, 0.4), size: 34}));
    const u = a * prog(t, T.uhr, 0.6);
    clockRing(ctx, C7, 170, 7, {alpha: u, dot: 11, size: 28, col: (k) => (k === 0 ? MIST : CHALK)});
    const pairs: [number, number][] = [
      [2, 4],
      [3, 5],
      [1, 1],
      [6, 6],
    ];
    pairs.forEach(([p, q], i) => chord(ctx, C7, 170, 7, p, q, {alpha: u, color: YEL, width: 4, draw: prog(t, T.dort + 0.6 + i * 0.5, 0.6)}));
    label(ctx, [1660, 600], 'a · b = 1', {size: 34, color: YEL, alpha: a * prog(t, T.dort + 1.6, 0.5), weight: 800, mono: true});
  }
};

const PREVIEWS = [
  {at: () => T.lektion, end: () => T.p2, src: () => T1.landet - 0.6, speed: 1.0, draw: draw1, box: [840, 140, 1820, 940], title: 'Every typing error is noticed'},
  {at: () => T.p2, end: () => T.p3, src: () => T2.amende - 0.2, speed: 1.2, draw: draw2, box: [880, 150, 1780, 900], title: 'Shuffling and multiplying'},
  {at: () => T.p3, end: () => T.p4, src: () => T3.fuenf + 1.0, speed: 1.4, draw: draw3, box: [960, 250, 1800, 920], title: 'The trail of the 1'},
  {at: () => T.p4, end: () => T.p5, src: () => T4.quadrat - 0.2, speed: 1.3, draw: draw4, box: [1000, 180, 1700, 960], title: 'Inventing a number'},
  {at: () => T.p5, end: () => T.an + 0.6, src: () => T5.m1 - 0.4, speed: 2.4, draw: draw5, box: [880, 120, 1900, 900], title: 'Four yes, six never'},
];

export const VideoIKO0: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawMain(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.plus, T.ring, 0.6, 0.5);
  const s2 = life(t, T.ring, T.lektion, 0.6, 0.5);
  const s4 = life(t, T.lektion, T.an + 0.6, 0.6, 0.5);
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

      <Kicker x={X} y={110} p={s1}>The fourth operation</Kicker>
      <Kicker x={X} y={110} p={s2}>Field</Kicker>
      <Kicker x={X} y={110} p={s4}>In this lesson</Kicker>
      <Lead x={X} y={230} size={42} width={620} p={s1 * prog(t, T.teilen, 0.6)}>
        Plus, minus, times and <Marker p={prog(t, T.teilen + 0.8, 0.6)}>divided by.</Marker>
      </Lead>
      <Lead x={X} y={380} size={34} width={620} p={s1 * prog(t, T.ganzen, 0.6)} color={TEXT.secondary}>
        In ℤ, 2x = 1 has no solution. Only the fractions take the stretching back.
      </Lead>
      <Lead x={X} y={260} size={42} width={620} p={s2 * prog(t, T.ring, 0.6)}>
        A ring in which you can divide by everything except 0: a <Marker p={prog(t, T.ring + 2.4, 0.6)}>field.</Marker>
      </Lead>
      <Lead x={X} y={470} size={34} width={620} p={s2 * prog(t, T.uhr, 0.6)} color={TEXT.secondary}>
        The clock with seven hours, too: every hour except 0 has a partner.
      </Lead>
      {PREVIEWS.map((p, i) => {
        const a = s4 * prog(t, (i === 0 ? T.lektion : p.at()) - 0.2, 0.5);
        const cur = life(t, p.at(), p.end(), 0.3, 0.3);
        return (
          <div key={i} style={{position: 'absolute', left: X, top: 280 + i * 110, display: 'flex', alignItems: 'center', gap: 26, opacity: clamp(a * 2) * (0.5 + 0.5 * cur)}}>
            <Chip n={i + 1} p={a} size={56} />
            <span style={{fontFamily: FONT.body, fontWeight: 600, fontSize: 34, color: TEXT.primary}}>{p.title}</span>
          </div>
        );
      })}
      <Lab x={FX} y={FY - 26} a={s4 * prog(t, T.lektion - 0.2, 0.5)} align={0} size={24}>
        Videos in this lesson
      </Lab>

      <TitleLayer t={t} T={T} origin={[1340, 540]} step={60} kicker="Fields · Introduction" title="Division allowed" size={120} lead={<>Where you can divide by everything <Marker p={prog(t, T.mark, 0.7)}>except 0.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[1340, 540]} step={60} kicker="Field" title="Let’s go" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.ganzen} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.brueche + 0.8} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.ring + 0.6} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.dort + 1.6} src="sfx/tick.wav" vol={0.08} />
      {PREVIEWS.map((p, i) => (
        <Sfx key={i} at={p.at()} src="sfx/tick.wav" vol={0.08} />
      ))}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
