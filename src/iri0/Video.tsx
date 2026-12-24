// RI-V0 „Plus und Mal“ – kurzes Intro der Lektion Ringe (Designsystem „Blaupause“, 16:9, ohne Musik).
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
import {chip, clockFace} from '../igr/kitGroup';
import {axis, bead, CHALK, KOR, LAV, lineArrow, MINT, mulArrow, NL, SKY, sm, YEL} from '../iri/kitRing';
import {Lab, OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {drawScene as draw1} from '../iri1/scene';
import {T as T1} from '../iri1/timeline';
import {drawScene as draw2} from '../iri2/scene';
import {T as T2} from '../iri2/timeline';
import {drawScene as draw3} from '../iri3/scene';
import {T as T3} from '../iri3/timeline';
import {drawScene as draw4} from '../iri4/scene';
import {T as T4} from '../iri4/timeline';
import {drawScene as draw5} from '../iri5/scene';
import {T as T5} from '../iri5/timeline';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const [FX, FY, FW, FH] = [800, 250, 1050, 620];
const NL0: NL = {ox: 1360, y: 520, u: 48};
const CZ: XY = [1360, 600];

const drawMain = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.lektion - 0.4, 0.6));
  if (a <= 0.005) return;
  // Zahlengerade: verschieben, strecken, spiegeln
  const aL = a * (1 - prog(t, T.ring - 0.2, 0.6));
  if (aL > 0.005) {
    axis(ctx, NL0, -9, 9, {alpha: aL});
    const sh = sm(prog(t, T.plus + 0.5, 1.0, (x) => x)) - sm(prog(t, T.mal - 0.6, 0.6, (x) => x));
    const st = sm(prog(t, T.mal + 0.3, 1.2, (x) => x));
    const fl = sm(prog(t, T.minus + 0.8, 1.2, (x) => x));
    lineArrow(ctx, NL0, 0, 3 * sh, {alpha: aL * life(t, T.plus + 0.4, T.mal - 0.4, 0.3, 0.3), color: SKY, lift: 80, text: '+3'});
    [-4, -3, -2, -1, 0, 1, 2, 3, 4].forEach((v) => {
      const pos = (v + 3 * sh) * (1 + st) * (1 - 2 * fl);
      bead(ctx, NL0, pos, {alpha: aL, color: v === 0 ? MINT : v === 1 ? YEL : CHALK, r: v === 0 ? 12 : 10, dy: Math.sin(Math.PI * fl) * Math.abs(v) * 12});
    });
    label(ctx, [1360, 330], 'times 2: stretch', {size: 34, color: LAV, alpha: aL * life(t, T.mal, T.minus + 0.6, 0.4, 0.4), weight: 800});
    label(ctx, [1360, 330], 'times −1: reflect', {size: 34, color: LAV, alpha: aL * prog(t, T.minus + 0.6, 0.4), weight: 800});
    chip(ctx, [1360, 740], 'a(b + c) = ab + ac', YEL, {alpha: aL * prog(t, T.beide + 1.0, 0.5), size: 36});
  }
  // Ring: Uhr, Polynome, Matrizen
  const aR = a * prog(t, T.ring, 0.6);
  if (aR > 0.005) {
    label(ctx, [1360, 230], 'Ring', {size: 80, color: YEL, alpha: aR, weight: 800});
    ['Clock', 'Polynomials', 'Matrices'].forEach((s, i) => chip(ctx, [1080 + i * 280, 340], s, CHALK, {alpha: a * prog(t, T.ueberall + 0.8 + i * 0.6, 0.4), size: 30}));
    const u = a * prog(t, T.nicht, 0.6);
    clockFace(ctx, CZ, 160, 6, {alpha: u, dot: 10, size: 28, col: (k) => (k === 0 && t > T.uhr + 1.6 ? KOR : CHALK)});
    for (let k = 1; k < 6; k++) mulArrow(ctx, CZ, 160, 6, k, 2, {alpha: u * (k === 3 ? 1 : 0.25), color: k === 3 ? KOR : LAV, width: k === 3 ? 5 : 3, draw: prog(t, T.uhr + 0.6, 0.8)});
    label(ctx, [1660, 600], '2 · 3 = 0', {size: 44, color: KOR, alpha: a * prog(t, T.uhr + 1.4, 0.5), weight: 800, mono: true});
    void bump;
  }
};

const PREVIEWS = [
  {at: () => T.lektion, end: () => T.p2, src: () => T1.weil + 1.6, speed: 1.0, draw: draw1, box: [860, 300, 1860, 740], title: 'Stretching, reflecting, distributing'},
  {at: () => T.p2, end: () => T.p3, src: () => T2.band + 0.6, speed: 1.4, draw: draw2, box: [860, 230, 1460, 860], title: 'When the clock folds'},
  {at: () => T.p3, end: () => T.p4, src: () => T3.mit7 - 0.2, speed: 1.5, draw: draw3, box: [880, 250, 1900, 830], title: 'What can be reversed'},
  {at: () => T.p4, end: () => T.p5, src: () => T4.mitX - 0.4, speed: 1.6, draw: draw4, box: [900, 250, 1900, 940], title: 'Numbers without carries'},
  {at: () => T.p5, end: () => T.an + 0.6, src: () => T5.r1 - 0.4, speed: 2.4, draw: draw5, box: [820, 230, 1900, 720], title: 'Calculating on a small scale'},
];

export const VideoIRI0: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawMain(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.zu, T.ring, 0.6, 0.5);
  const s2 = life(t, T.ring, T.lektion, 0.6, 0.5);
  const s4 = life(t, T.lektion, T.an + 0.6, 0.6, 0.5);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1360, 520]} />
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

      <Kicker x={X} y={110} p={s1}>Two operations</Kicker>
      <Kicker x={X} y={110} p={s2}>One structure</Kicker>
      <Kicker x={X} y={110} p={s4}>In this lesson</Kicker>
      <Lead x={X} y={230} size={42} width={620} p={s1 * prog(t, T.plus, 0.6)}>
        Plus shifts, <Marker p={prog(t, T.mal + 0.4, 0.6)}>times stretches.</Marker>
      </Lead>
      <Lead x={X} y={380} size={34} width={620} p={s1 * prog(t, T.beide, 0.6)} color={TEXT.secondary}>
        The distributive law connects the two.
      </Lead>
      <Lead x={X} y={260} size={42} width={620} p={s2 * prog(t, T.ring, 0.6)}>
        Plus and times that work together like this: a <Marker p={prog(t, T.ring + 1.6, 0.6)}>ring.</Marker>
      </Lead>
      <Lead x={X} y={440} size={34} width={620} p={s2 * prog(t, T.nicht, 0.6)} color={TEXT.secondary}>
        The usual rules don’t hold everywhere.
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

      <TitleLayer t={t} T={T} origin={[1360, 520]} step={60} kicker="Rings · Introduction" title="Plus and times" size={120} lead={<>Two operations, <Marker p={prog(t, T.mark, 0.7)}>one rule in between.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[1360, 520]} step={60} kicker="Rings" title="Let’s go" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.plus + 0.5} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.mal + 0.3} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.minus + 0.8} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.ring + 0.6} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.uhr + 1.4} src="sfx/accent_small.wav" vol={0.1} />
      {PREVIEWS.map((p, i) => (
        <Sfx key={i} at={p.at()} src="sfx/tick.wav" vol={0.08} />
      ))}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
