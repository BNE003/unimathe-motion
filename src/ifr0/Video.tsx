// FR-V0 „Unendlich viele Schritte“ – kurzes Intro der Lektion Folgen und Reihen (Designsystem „Blaupause“, 16:9, ohne Musik).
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
import {dotPx} from '../ilg/kitLogic';
import {chip} from '../igr/kitGroup';
import {axesN, dots, GF, hop, lerpN, LAV, MIST, NL, nlp, numberLine, SKY, YEL} from '../ifr/kitSeries';
import {Lab, OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {drawScene as draw1} from '../ifr1/scene';
import {T as T1} from '../ifr1/timeline';
import {drawScene as draw2} from '../ifr2/scene';
import {T as T2} from '../ifr2/timeline';
import {drawScene as draw3} from '../ifr3/scene';
import {T as T3} from '../ifr3/timeline';
import {drawScene as draw4} from '../ifr4/scene';
import {T as T4} from '../ifr4/timeline';
import {drawScene as draw5} from '../ifr5/scene';
import {T as T5} from '../ifr5/timeline';
import {drawScene as draw6} from '../ifr6/scene';
import {T as T6} from '../ifr6/timeline';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const [FX, FY, FW, FH] = [800, 250, 1050, 620];
const YA = 360;
const YB = 620;

// Läufer B: Position nach k Schritten (½ + ⅓ + … + 1/(k + 1))
const posB = (k: number) => {
  let s = 0;
  const K = Math.floor(k);
  for (let j = 1; j <= K; j++) s += 1 / (j + 1);
  return s + (k - K) / (K + 2);
};
const drawMain = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.du - 0.4, 0.6));
  if (a <= 0.005) return;
  const z = prog(t, T.trotz + 1.0, 2.6);
  const L = (y: number): NL => ({o: [1330, y], u: lerpN(800, 190, z), x0: lerpN(0.6, 2.25, z)});
  const LA = L(YA);
  const LB = L(YB);
  const xMax = lerpN(1.2, 4.5, z);
  const ticks = z < 0.5 ? [{v: 0, s: '0'}, {v: 0.5, s: '½'}, {v: 1, s: '1'}] : [0, 1, 2, 3, 4].map((v) => ({v, s: String(v)}));
  const aA = a * prog(t, T.zwei, 0.6);
  numberLine(ctx, LA, 0, xMax, {alpha: aA, ticks});
  numberLine(ctx, LB, 0, xMax, {alpha: a * prog(t, T.zwei + 0.4, 0.6), ticks});
  // Ziellinie bei 1
  const p0 = nlp(LA, 1, -70);
  const p1 = nlp(LB, 1, 40);
  linePx(ctx, p0, p1, {color: YEL, alpha: aA, width: 3, dash: [10, 8]});
  label(ctx, [p0[0], p0[1] - 22], 'Ziellinie', {size: 24, color: YEL, alpha: aA, weight: 800});
  // Läufer A: halbiert den Rest
  const nA = prog(t, T.erste + 1.2, 4.2) * 9;
  let x = 0;
  for (let k = 0; k < 9; k++) {
    const d = 2 ** -(k + 1);
    hop(ctx, LA, x, x + d, {alpha: a, color: SKY, draw: Math.min(1, nA - k), h: 70 * 0.7 ** k + 4});
    if (nA - k > 0.95) x += d;
  }
  dotPx(ctx, nlp(LA, x), 11, SKY, aA, bump(t, T.macht + 1.6, 1.8));
  label(ctx, [1850, YA - 110], '½ + ¼ + ⅛ + …', {size: 28, color: SKY, alpha: a * prog(t, T.erste, 0.5), weight: 800, mono: true, align: 'right'});
  // Läufer B: ½, ⅓, ¼, …, später schnell bis 82 Schritte
  const kB = 3 * prog(t, T.zweite + 1.0, 3.4) + 79 * prog(t, T.trotz + 1.2, T.nach82 - T.trotz + 0.6);
  const xs: number[] = [0];
  for (let k = 1; k <= Math.min(8, Math.ceil(kB)); k++) xs.push(posB(k));
  for (let k = 0; k < xs.length - 1; k++) hop(ctx, LB, xs[k], xs[k + 1], {alpha: a * (1 - 0.7 * z), color: LAV, draw: Math.min(1, kB - k), h: 60 * 0.75 ** k + 4});
  const xb = posB(kB);
  dotPx(ctx, nlp(LB, xb), 11, LAV, a * prog(t, T.zweite, 0.5));
  label(ctx, [1850, YB - 110], '½ + ⅓ + ¼ + …', {size: 28, color: LAV, alpha: a * prog(t, T.zweite, 0.5), weight: 800, mono: true, align: 'right'});
  label(ctx, nlp(LB, xb, 54), `${Math.max(0, Math.round(kB))} Schritte: ${xb.toFixed(2).replace('.', ',')}`, {size: 24, color: LAV, alpha: a * prog(t, T.trotz, 0.5), weight: 800, mono: true});
  // beide Schrittfolgen gegen 0
  const aP = a * prog(t, T.beide, 0.6);
  const G: GF = {o: [960, 990], ux: 55, uy: 330};
  axesN(ctx, G, 14.6, [0, 0.6], {alpha: aP, nt: [1, 5, 10]});
  dots(ctx, G, Array.from({length: 14}, (_, i) => 2 ** -(i + 1)), {alpha: aP, color: SKY, r: 7, show: prog(t, T.beide, 1.2) * 14});
  dots(ctx, G, Array.from({length: 14}, (_, i) => 1 / (i + 2)), {alpha: aP, color: LAV, r: 7, show: prog(t, T.beide + 0.4, 1.2) * 14});
  chip(ctx, [1600, 820], 'beide Schritte → 0', MIST, {alpha: aP, size: 26});
  label(ctx, [1330, 180], 'Grenzwert', {size: 56, color: YEL, alpha: a * prog(t, T.klaert + 1.2, 0.6), weight: 800});
};

const PREVIEWS = [
  {at: () => T.du, end: () => T.p2, src: () => T1.inEinen - 0.6, speed: 1.0, draw: draw1, box: [880, 150, 1870, 1010], title: 'Irgendwann für immer'},
  {at: () => T.p2, end: () => T.p3, src: () => T2.genau - 1.2, speed: 1.2, draw: draw2, box: [900, 150, 1880, 1000], title: 'Unendlich gegen unendlich'},
  {at: () => T.p3, end: () => T.p4, src: () => T3.nimm, speed: 1.8, draw: draw3, box: [880, 180, 1900, 950], title: 'Die Lücke bei Wurzel zwei'},
  {at: () => T.p4, end: () => T.p5, src: () => T4.ganze, speed: 3.2, draw: draw4, box: [940, 150, 1860, 1010], title: 'Unendlich viele Summanden'},
  {at: () => T.p5, end: () => T.p6, src: () => T5.unter + 0.4, speed: 1.8, draw: draw5, box: [900, 150, 1880, 1000], title: 'Vergleichen'},
  {at: () => T.p6, end: () => T.an + 0.6, src: () => T6.nimm, speed: 2.6, draw: draw6, box: [880, 150, 1880, 1000], title: 'Die Reihenfolge zählt'},
];

export const VideoIFR0: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawMain(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.zwei, T.beide, 0.6, 0.5);
  const s2 = life(t, T.beide, T.du, 0.6, 0.5);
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

      <Kicker x={X} y={110} p={s1}>Zwei Läufer</Kicker>
      <Kicker x={X} y={110} p={s2}>Was heißt ankommen?</Kicker>
      <Kicker x={X} y={110} p={s4}>In dieser Lektion</Kicker>

      <Lead x={X} y={230} size={36} width={600} p={s1 * prog(t, T.macht, 0.6)}>
        Unendlich viele Schritte, und doch <Marker p={prog(t, T.macht + 1.4, 0.6)}>genau bei 1.</Marker>
      </Lead>
      <Lead x={X} y={400} size={34} width={600} p={s1 * prog(t, T.trotz, 0.6)} color={TEXT.secondary}>
        Auch immer kürzere Schritte, aber er hört nie auf.
      </Lead>
      <Lead x={X} y={230} size={38} width={600} p={s2 * prog(t, T.beide, 0.6)}>
        Beide Schrittfolgen gehen gegen 0. Warum kommt nur der eine an?
      </Lead>
      <Lead x={X} y={420} size={36} width={600} p={s2 * prog(t, T.klaert, 0.6)}>
        Das klärt ein genauer Begriff: der <Marker p={prog(t, T.klaert + 1.2, 0.6)}>Grenzwert.</Marker>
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

      <TitleLayer t={t} T={T} origin={[1340, 560]} step={60} kicker="Folgen und Reihen · Einstieg" title="Unendlich viele Schritte" size={110} lead={<>Was es heißt, <Marker p={prog(t, T.mark, 0.7)}>anzukommen.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[1340, 560]} step={60} kicker="Folgen und Reihen" title="Los geht’s" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.macht + 1.6} src="sfx/lock.wav" vol={0.08} />
      <Sfx at={T.trotz + 1.0} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.klaert + 1.2} src="sfx/accent_small.wav" vol={0.1} />
      {PREVIEWS.map((p, i) => (
        <Sfx key={i} at={p.at()} src="sfx/tick.wav" vol={0.08} />
      ))}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
