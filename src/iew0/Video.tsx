// EW-V0 „Richtungen, die bleiben“ – kurzes Intro der Lektion Eigenwerte (Designsystem „Blaupause“, 16:9, ohne Musik).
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
import {arrow2, drawAxes2, drawGrid, I2, lerpM, M2, mul, P2, px, seg2, Win, withClip} from '../ima/kit2d';
import {Lab, OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {drawScene as draw1} from '../iew1/scene';
import {T as T1} from '../iew1/timeline';
import {drawScene as draw2} from '../iew2/scene';
import {T as T2} from '../iew2/timeline';
import {drawScene as draw3} from '../iew3/scene';
import {T as T3} from '../iew3/timeline';
import {drawScene as draw4} from '../iew4/scene';
import {T as T4} from '../iew4/timeline';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const [FX, FY, FW, FH] = [800, 250, 1050, 620];
const W0: Win = {ox: 1390, oy: 600, u: 150, clip: [930, 160, 1850, 1040]};
const A: M2 = [
  [2, 1],
  [1, 2],
];
const N = 24;
const dir = (j: number): P2 => [Math.cos((j * 2 * Math.PI) / N), Math.sin((j * 2 * Math.PI) / N)];
// 45° und 225°: Eigenwert 3; 135° und 315°: Eigenwert 1
const eigOf = (j: number) => (j === 3 || j === 15 ? 3 : j === 9 || j === 21 ? 1 : 0);
const kAt = (t: number) => prog(t, T.schickt + 1.0, 2.6);

const drawMain = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.lektion - 0.4, 0.6)) + prog(t, T.gehen, 0.8);
  if (a <= 0.005) return;
  const M = lerpM(I2, A, kAt(t));
  const hl = prog(t, T.pfeile, 0.8);
  withClip(ctx, W0, () => {
    drawGrid(ctx, W0, I2, {alpha: 0.1 * a, n: 8});
    drawGrid(ctx, W0, M, {alpha: 0.28 * a, n: 8, colA: MATH.lavender.base, colB: MATH.lavender.base, width: 1.3});
    drawAxes2(ctx, W0, {alpha: 0.6 * a, x: [-3.1, 3.1], y: [-2.9, 2.9]});
    seg2(ctx, W0, [-4, -4], [4, 4], {color: MATH.sky.base, alpha: 0.8 * a * hl, width: 3, dash: [16, 12]});
    seg2(ctx, W0, [4, -4], [-4, 4], {color: MATH.mint.base, alpha: 0.8 * a * hl, width: 3, dash: [16, 12]});
    for (let j = 0; j < N; j++) {
      const p = dir(j);
      const e = eigOf(j);
      arrow2(ctx, W0, [0, 0], p, {color: MATH.chalk.base, alpha: 0.16 * a, width: 3, head: 12});
      const col = e === 3 ? MATH.sky.base : e === 1 ? MATH.mint.base : MATH.lavender.base;
      const al = e ? 1 : 1 - 0.6 * hl;
      arrow2(ctx, W0, [0, 0], mul(M, p), {color: e && hl > 0.3 ? col : MATH.lavender.base, alpha: a * al, width: e ? 6 : 4, head: e ? 22 : 16, glow: e ? 0.6 * hl + bump(t, T.heissen + 0.5, 1.6) : 0});
    }
  });
};

const PREVIEWS = [
  {at: () => T.lektion, end: () => T.p2, src: () => T1.r11 - 3.0, speed: 1.4, draw: draw1, box: [900, 150, 1860, 1040], title: 'Die Suche nach der Richtung'},
  {at: () => T.p2, end: () => T.p3, src: () => T2.wachsen, speed: 1.9, draw: draw2, box: [730, 160, 1870, 1040], title: 'Wo A − λI zusammenklappt'},
  {at: () => T.p3, end: () => T.p4, src: () => T3.drei, speed: 1.4, draw: draw3, box: [900, 150, 1860, 1040], title: 'Doppelt heißt nicht immer zwei'},
  {at: () => T.p4, end: () => T.gehen + 0.3, src: () => T4.zerlegen + 3, speed: 1.6, draw: draw4, box: [800, 160, 1850, 1040], title: 'Übersetzen, strecken, zurück'},
];

export const VideoIEW0: React.FC = () => {
  useTexFonts();
  const t = useT();
  const s1 = life(t, T.schickt, T.lektion, 0.6, 0.5);
  const s4 = life(t, T.lektion, T.gehen, 0.6, 0.5);
  const at = (p: P2) => px(W0, p);
  const main = prog(t, T.reveal, 0.8) * (1 - prog(t, T.lektion - 0.4, 0.6));
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1390, 560]} />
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
      {main * prog(t, T.heissen + 0.6, 0.6) > 0.005 && <Tex tex={String.raw`\cS{\lambda = 3}`} x={at([2.35, 1.75])[0]} y={at([2.35, 1.75])[1]} align={0.5} valign={0.5} size={40} opacity={main * prog(t, T.heissen + 0.6, 0.6)} />}
      {main * prog(t, T.heissen + 1.0, 0.6) > 0.005 && <Tex tex={String.raw`\cM{\lambda = 1}`} x={at([-1.9, 2.5])[0]} y={at([-1.9, 2.5])[1]} align={0.5} valign={0.5} size={40} opacity={main * prog(t, T.heissen + 1.0, 0.6)} />}

      <Kicker x={X} y={110} p={s1}>Richtungen, die bleiben</Kicker>
      <Kicker x={X} y={110} p={s4}>In dieser Lektion</Kicker>
      <Lead x={X} y={280} size={42} width={760} p={s1 * prog(t, T.kippen, 0.6)}>
        Fast jeder Pfeil kippt aus seiner Richtung.
      </Lead>
      <Lead x={X} y={420} size={42} width={760} p={s1 * prog(t, T.pfeile, 0.6)}>
        Auf zwei Geraden <Marker p={prog(t, T.pfeile + 1.4, 0.7)}>bleiben die Pfeile.</Marker>
      </Lead>
      <Lead x={X} y={540} size={38} width={760} p={s1 * prog(t, T.laenger, 0.6)} color={TEXT.secondary}>
        Sie werden nur länger, kürzer oder umgeklappt.
      </Lead>
      <Lead x={X} y={660} size={40} width={760} p={s1 * prog(t, T.heissen, 0.6)}>
        <Marker p={prog(t, T.heissen + 0.6, 0.6)}>Eigenvektoren</Marker> und ihre Streckfaktoren, die <Marker p={prog(t, T.heissen + 1.8, 0.6)}>Eigenwerte.</Marker>
      </Lead>
      <Tex tex={String.raw`A\,v = \lambda\, v`} x={X} y={830} size={64} opacity={s1 * prog(t, T.kennt, 0.6)} />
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
      <Lab x={FX} y={FY - 26} a={s4 * prog(t, T.lektion - 0.2, 0.5)} align={0} size={24}>
        Videos dieser Lektion
      </Lab>

      <TitleLayer t={t} T={T} origin={[W0.ox, W0.oy]} step={W0.u} kicker="Eigenwerte · Einstieg" title="Richtungen, die bleiben" size={120} lead={<>Was eine Matrix <Marker p={prog(t, T.mark, 0.7)}>nicht verdreht.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[W0.ox, W0.oy]} step={W0.u} kicker="Eigenwerte und Eigenvektoren" title="Los geht’s" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.pfeile + 1.4} src="sfx/accent_small.wav" vol={0.1} />
      {[T.lektion, T.p2, T.p3, T.p4].map((a, i) => (
        <Sfx key={i} at={a} src="sfx/tick.wav" vol={0.08} />
      ))}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
