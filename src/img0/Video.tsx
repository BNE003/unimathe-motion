// MG-V0 „Sammeln und zuordnen“ – kurzes Intro der Lektion Mengen und Abbildungen (Designsystem „Blaupause“, 16:9, ohne Musik).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Ctx} from '../ds/canvas3d/draw';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {FONT, useTexFonts} from '../ds/fonts';
import {bump, clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Chip, Kicker, Lead, Marker} from '../ds/type';
import {arrowPx, hull, label, lerpXY, token, XY} from '../img/kitSet';
import {useCanvasFonts} from '../img/useCanvasFonts';
import {Lab, OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {drawScene as draw1} from '../img1/scene';
import {T as T1} from '../img1/timeline';
import {drawScene as draw2} from '../img2/scene';
import {T as T2} from '../img2/timeline';
import {drawScene as draw3} from '../img3/scene';
import {T as T3} from '../img3/timeline';
import {drawScene as draw4} from '../img4/scene';
import {T as T4} from '../img4/timeline';
import {drawScene as draw5} from '../img5/scene';
import {T as T5} from '../img5/timeline';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const [FX, FY, FW, FH] = [800, 250, 1050, 620];
const HA: XY = [1130, 560];
const HB: XY = [1640, 560];
const A_IN: XY[] = [
  [1130, 380],
  [1130, 500],
  [1130, 620],
  [1130, 740],
];
const B_IN: XY[] = [
  [1640, 340],
  [1640, 450],
  [1640, 560],
  [1640, 670],
  [1640, 780],
];
const A_OUT: XY[] = [
  [960, 210],
  [1420, 880],
  [1000, 900],
  [1500, 240],
];
const B_OUT: XY[] = [
  [1820, 220],
  [1260, 330],
  [1840, 900],
  [1350, 760],
  [1780, 580],
];
const BL = ['a', 'b', 'c', 'd', 'e'];
const MAP = [1, 3, 1, 4]; // 1 → b, 2 → d, 3 → b, 4 → e

const drawMain = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.lektion - 0.4, 0.6)) + prog(t, T.an, 0.8);
  if (a <= 0.005) return;
  const g = prog(t, T.sammeln + 0.2, 1.8);
  const back = t > T.an ? 1 : g;
  const h = a * prog(t, T.sammeln + 1.2, 0.8);
  hull(ctx, HA, [120, 260], {color: MATH.sky.base, alpha: h, fill: 0.07, glow: bump(t, T.mehr + 0.4, 1.6)});
  hull(ctx, HB, [120, 300], {color: MATH.lavender.base, alpha: h, fill: 0.07, glow: bump(t, T.mehr + 0.4, 1.6)});
  label(ctx, [HA[0], HA[1] - 300], 'A', {size: 40, color: MATH.sky.base, alpha: h, weight: 700});
  label(ctx, [HB[0], HB[1] - 340], 'B', {size: 40, color: MATH.lavender.base, alpha: h, weight: 700});
  MAP.forEach((j, i) => {
    const d = prog(t, T.zuordnen + 1.0 + i * 0.5, 0.8);
    arrowPx(ctx, [A_IN[i][0] + 36, A_IN[i][1]], [B_IN[j][0] - 36, B_IN[j][1]], {color: MATH.yellow.base, alpha: a, width: 4, draw: d, glow: 0.3 * bump(t, T.zuordnen + 1.8 + i * 0.5, 1.0)});
  });
  A_IN.forEach((p, i) => token(ctx, lerpXY(A_OUT[i], p, back), String(i + 1), {alpha: a * prog(t, T.reveal + 0.3 + i * 0.1, 0.5), color: MATH.sky.base, r: 32}));
  B_IN.forEach((p, i) => token(ctx, lerpXY(B_OUT[i], p, back), BL[i], {alpha: a * prog(t, T.reveal + 0.5 + i * 0.1, 0.5), color: MATH.lavender.base, r: 32}));
};

const PREVIEWS = [
  {at: () => T.lektion, end: () => T.p2, src: () => T1.zwei - 0.6, speed: 1.2, draw: draw1, box: [880, 150, 1860, 1000], title: 'Eine einzige Frage'},
  {at: () => T.p2, end: () => T.p3, src: () => T2.drehen - 0.4, speed: 1.3, draw: draw2, box: [880, 120, 1860, 1000], title: 'Acht Ecken'},
  {at: () => T.p3, end: () => T.p3 + 3.2, src: () => T3.drehen + 0.2, speed: 1.9, draw: draw3, box: [880, 150, 1860, 1010], title: 'Pfeile werden Punkte'},
  {at: () => T.p3 + 3.2, end: () => T.p5, src: () => T4.parabel + 1.4, speed: 1.4, draw: draw4, box: [880, 150, 1860, 1010], title: 'Zeilen zählen'},
  {at: () => T.p5, end: () => T.an + 0.3, src: () => T5.drei + 0.6, speed: 1.6, draw: draw5, box: [960, 150, 1780, 1010], title: 'Streifen im Gitter'},
];

export const VideoIMG0: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawMain(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.satz, T.lektion, 0.6, 0.5);
  const s4 = life(t, T.lektion, T.an, 0.6, 0.5);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1390, 560]} />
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

      <Kicker x={X} y={110} p={s1}>Zwei Bausteine</Kicker>
      <Kicker x={X} y={110} p={s4}>In dieser Lektion</Kicker>
      <Lead x={X} y={230} size={42} width={720} p={s1 * prog(t, T.sammeln, 0.6)}>
        <Marker p={prog(t, T.sammeln + 0.8, 0.6)}>Sammeln:</Marker> Dinge zu einer Menge zusammenfassen.
      </Lead>
      <Lead x={X} y={400} size={42} width={720} p={s1 * prog(t, T.zuordnen, 0.6)}>
        <Marker p={prog(t, T.zuordnen + 0.8, 0.6)}>Zuordnen:</Marker> jedem Element genau eine Stelle.
      </Lead>
      <Lead x={X} y={590} size={38} width={720} p={s1 * prog(t, T.mehr, 0.6)} color={TEXT.secondary}>
        Mehr braucht es nicht.
      </Lead>
      <Lead x={X} y={660} size={36} width={720} p={s1 * prog(t, T.vektor, 0.6)} color={TEXT.secondary}>
        Vektorräume, Funktionen, Wahrscheinlichkeiten: alles ist daraus gebaut.
      </Lead>
      {PREVIEWS.map((p, i) => {
        const a = s4 * prog(t, (i === 0 ? T.lektion : p.at()) - 0.2, 0.5);
        const cur = life(t, p.at(), p.end(), 0.3, 0.3);
        return (
          <div key={i} style={{position: 'absolute', left: X, top: 280 + i * 110, display: 'flex', alignItems: 'center', gap: 26, opacity: clamp(a * 2) * (0.5 + 0.5 * cur)}}>
            <Chip n={i + 1} p={a} size={56} />
            <span style={{fontFamily: FONT.body, fontWeight: 600, fontSize: 36, color: TEXT.primary}}>{p.title}</span>
          </div>
        );
      })}
      <Lab x={FX} y={FY - 26} a={s4 * prog(t, T.lektion - 0.2, 0.5)} align={0} size={24}>
        Videos dieser Lektion
      </Lab>

      <TitleLayer t={t} T={T} origin={[1390, 560]} step={60} kicker="Mengen und Abbildungen · Einstieg" title="Sammeln und zuordnen" size={120} lead={<>Die Sprache, in der die Mathematik <Marker p={prog(t, T.mark, 0.7)}>geschrieben ist.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[1390, 560]} step={60} kicker="Mengen und Abbildungen" title="Los geht’s" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.sammeln + 1.2} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.zuordnen + 1.0} src="sfx/rise.wav" vol={0.07} />
      {PREVIEWS.map((p, i) => (
        <Sfx key={i} at={p.at()} src="sfx/tick.wav" vol={0.08} />
      ))}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
