// GR-V0 „Drehen, rechnen, rückgängig machen“ – kurzes Intro der Lektion Gruppen (Designsystem „Blaupause“, 16:9, ohne Musik).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Ctx} from '../ds/canvas3d/draw';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {FONT, useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {SAFE, TEXT} from '../ds/tokens';
import {Chip, Kicker, Lead, Marker} from '../ds/type';
import {arrowPx, label, linePx, XY} from '../img/kitSet';
import {useCanvasFonts} from '../img/useCanvasFonts';
import {CHALK, chip, clockArc, clockFace, clockHand, MINT, MIST, plateFlat, pose, SKY, YEL} from '../igr/kitGroup';
import {Lab, OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {drawScene as draw1} from '../igr1/scene';
import {T as T1} from '../igr1/timeline';
import {drawScene as draw2} from '../igr2/scene';
import {T as T2} from '../igr2/timeline';
import {drawScene as draw3} from '../igr3/scene';
import {T as T3} from '../igr3/timeline';
import {drawScene as draw4} from '../igr4/scene';
import {T as T4} from '../igr4/timeline';
import {drawScene as draw5} from '../igr5/scene';
import {T as T5} from '../igr5/timeline';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const [FX, FY, FW, FH] = [800, 250, 1050, 620];
const sm = (x: number) => x * x * (3 - 2 * x);
const TRI: XY = [1000, 470];
const CLK: XY = [1385, 470];
const LX = (v: number) => 1610 + v * 30;

const drawMain = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.lektion - 0.4, 0.6));
  if (a <= 0.005) return;
  // Dreieck: 120° und zurück
  const aT = a * prog(t, T.dreieck - 0.3, 0.6);
  const M = pose([{kind: 'r', at: T.dreieck + 0.5, dur: 1.2}, {kind: 'r', dir: -1, at: T.rueck + 0.3, dur: 1.2}], t, sm);
  plateFlat(ctx, TRI, 110, M, {alpha: aT, outline: 1});
  // Uhr: 9 + 5 = 2, dann + 7 zurück
  const aC = a * prog(t, T.uhr - 0.3, 0.6);
  const d1 = prog(t, T.uhr + 0.5, 1.2);
  const d2 = prog(t, T.rueck + 0.6, 1.2);
  clockFace(ctx, CLK, 120, 12, {alpha: aC, dot: 7, size: 22});
  clockArc(ctx, CLK, 120, 12, 9, 5, {alpha: aC * (1 - d2 * 0.6), color: SKY, draw: d1, off: 18, width: 4});
  clockArc(ctx, CLK, 120, 12, 2, 7, {alpha: aC, color: SKY, draw: d2, off: 36, width: 3.5, dash: [10, 8]});
  clockHand(ctx, CLK, 120, 12, 9 + 5 * d1 + 7 * d2, {alpha: aC, color: CHALK, width: 5});
  // Zahlengerade: + 3, dann − 3
  const aL = a * prog(t, T.zahl - 0.3, 0.6);
  linePx(ctx, [LX(-0.5), 470], [LX(8.5), 470], {color: MIST, alpha: aL * 0.7, width: 2.5});
  for (let v = 0; v <= 8; v++) label(ctx, [LX(v), 500], String(v), {size: 20, color: CHALK, alpha: aL * 0.75, weight: 600, mono: true});
  arrowPx(ctx, [LX(2), 462], [LX(5), 462], {color: SKY, alpha: aL, width: 4, head: 14, bend: -30, draw: prog(t, T.zahl + 0.5, 0.8)});
  arrowPx(ctx, [LX(5), 478], [LX(2), 478], {color: SKY, alpha: aL, width: 3.5, head: 14, bend: -30, dash: [10, 8], draw: prog(t, T.rueck + 0.9, 0.8)});
  // gemeinsame Chips
  const cs = [
    {s: 'verknüpfen', c: CHALK, at: T.man},
    {s: 'nichts tun', c: MINT, at: T.nichts},
    {s: 'rückgängig', c: SKY, at: T.rueck},
  ];
  cs.forEach((c, i) => chip(ctx, [1040 + i * 340, 700], c.s, c.c, {alpha: a * prog(t, c.at, 0.5), size: 32}));
  label(ctx, [1385, 260], 'Gruppe', {size: 72, color: YEL, alpha: a * prog(t, T.gruppe + 0.6, 0.6), weight: 800});
  label(ctx, [1385, 850], 'einmal bewiesen, überall gültig', {size: 32, color: YEL, alpha: a * prog(t, T.was + 0.4, 0.6), weight: 700});
};

const PREVIEWS = [
  {at: () => T.lektion, end: () => T.p2, src: () => T1.bleibt - 0.6, speed: 1.1, draw: draw1, box: [840, 220, 1900, 780], title: 'Drei Welten, vier Regeln'},
  {at: () => T.p2, end: () => T.p3, src: () => T2.wend + 0.2, speed: 1.0, draw: draw2, box: [1030, 230, 1710, 820], title: 'Drehen und Wenden'},
  {at: () => T.p3, end: () => T.p4, src: () => T3.fuenf - 0.4, speed: 1.6, draw: draw3, box: [960, 260, 1860, 800], title: 'Schritte auf der Uhr'},
  {at: () => T.p4, end: () => T.p5, src: () => T4.daraus, speed: 1.6, draw: draw4, box: [960, 270, 1880, 790], title: 'Verschobene Kopien'},
  {at: () => T.p5, end: () => T.an + 0.6, src: () => T5.wick + 0.6, speed: 1.4, draw: draw5, box: [960, 180, 1820, 1000], title: 'Abbildungen, die mitrechnen'},
];

export const VideoIGR0: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawMain(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.dreieck, T.gruppe, 0.6, 0.5);
  const s2 = life(t, T.gruppe, T.lektion, 0.6, 0.5);
  const s4 = life(t, T.lektion, T.an + 0.6, 0.6, 0.5);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1385, 520]} />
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

      <Kicker x={X} y={110} p={s1}>Drei Beispiele</Kicker>
      <Kicker x={X} y={110} p={s2}>Eine Struktur</Kicker>
      <Kicker x={X} y={110} p={s4}>In dieser Lektion</Kicker>
      <Lead x={X} y={230} size={42} width={640} p={s1 * prog(t, T.dreieck, 0.6)}>
        Drehen, Uhrzeit, Zahlen: <Marker p={prog(t, T.drei + 1.0, 0.6)}>Sie verhalten sich gleich.</Marker>
      </Lead>
      <Lead x={X} y={400} size={34} width={640} p={s1 * prog(t, T.man, 0.6)} color={TEXT.secondary}>
        Hintereinander ausführen, nichts tun, rückgängig machen.
      </Lead>
      <Lead x={X} y={260} size={42} width={640} p={s2 * prog(t, T.gruppe, 0.6)}>
        Diese gemeinsame Struktur heißt <Marker p={prog(t, T.gruppe + 1.4, 0.6)}>Gruppe.</Marker>
      </Lead>
      <Lead x={X} y={420} size={34} width={640} p={s2 * prog(t, T.was, 0.6)} color={TEXT.secondary}>
        Was man für Gruppen beweist, gilt in allen Beispielen.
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
        Videos dieser Lektion
      </Lab>

      <TitleLayer t={t} T={T} origin={[1385, 520]} step={60} kicker="Gruppen · Einstieg" title="Drehen, rechnen, rückgängig machen" size={96} lead={<>Eine Struktur, <Marker p={prog(t, T.mark, 0.7)}>viele Beispiele.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[1385, 520]} step={60} kicker="Gruppen" title="Los geht’s" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.man} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.nichts} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.rueck} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.gruppe + 0.6} src="sfx/lock.wav" vol={0.1} />
      {PREVIEWS.map((p, i) => (
        <Sfx key={i} at={p.at()} src="sfx/tick.wav" vol={0.08} />
      ))}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
