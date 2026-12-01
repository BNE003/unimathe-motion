// KZ-V0 „Zahlen, die drehen“ – kurzes Intro der Lektion Komplexe Zahlen (Designsystem „Blaupause“, 16:9, ohne Musik).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Ctx} from '../ds/canvas3d/draw';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {FONT, useTexFonts} from '../ds/fonts';
import {bump, clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {SAFE, TEXT} from '../ds/tokens';
import {Chip, Kicker, Lead, Marker} from '../ds/type';
import {label} from '../img/kitSet';
import {useCanvasFonts} from '../img/useCanvasFonts';
import {dotPx} from '../ilg/kitLogic';
import {CHALK, KOR, LAV, MINT, MIST, polar, SKY, YEL, zarc, zgrid, zp, ZP, zpath} from '../ikz/kitComplex';
import {Lab, OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {drawScene as draw1} from '../ikz1/scene';
import {T as T1} from '../ikz1/timeline';
import {drawScene as draw2} from '../ikz2/scene';
import {T as T2} from '../ikz2/timeline';
import {drawScene as draw3} from '../ikz3/scene';
import {T as T3} from '../ikz3/timeline';
import {drawScene as draw4} from '../ikz4/scene';
import {T as T4} from '../ikz4/timeline';
import {drawScene as draw5} from '../ikz5/scene';
import {T as T5} from '../ikz5/timeline';
import {drawScene as draw6} from '../ikz6/scene';
import {T as T6} from '../ikz6/timeline';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const [FX, FY, FW, FH] = [800, 250, 1050, 620];
const P0: ZP = {o: [1340, 610], u: 80};
const HALF = Math.PI;

const drawMain = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.lektion - 0.4, 0.6));
  if (a <= 0.005) return;
  // immer gegen den Uhrzeigersinn weiter: halb herum, noch einmal halb (ganz herum), dann eine Vierteldrehung
  const half = HALF * prog(t, T.dreht + 0.5, 1.4);
  const two = HALF * prog(t, T.zweimal + 0.2, 1.6);
  const quarter = (HALF / 2) * prog(t, T.viertel + 0.2, 1.3);
  const th = half + two + quarter;
  const grid = prog(t, T.fuehrt + 0.4, 1.2);
  zgrid(ctx, P0, {x0: -4, x1: 4, y0: -3, y1: 3}, {alpha: a * grid});
  zpath(ctx, P0, [[-4.6, 0], [4.6, 0]], {alpha: a * 0.25 * Math.min(1, th * 2), color: MIST, width: 2});
  zpath(ctx, P0, [polar(-4.6, th), polar(4.6, th)], {alpha: a * (1 - grid * 0.6), color: quarter > 0.5 ? LAV : SKY, width: 3});
  for (let v = -4; v <= 4; v++) {
    const z = polar(v, th);
    const col = v === 1 ? YEL : v === 2 ? MINT : CHALK;
    dotPx(ctx, zp(P0, z), v === 0 ? 8 : 10, col, a, v === 1 ? bump(t, T.heisst + 0.6, 1.8) : 0);
    const name = quarter > 0.6 ? (v === 0 ? '' : v === 1 ? 'i' : v === -1 ? '−i' : `${v < 0 ? '−' : ''}${Math.abs(v)}i`) : v < 0 ? `−${-v}` : String(v);
    const off = polar(0.4, th - HALF / 2);
    label(ctx, zp(P0, [z[0] + off[0], z[1] + off[1]]), name, {size: v === 1 && quarter > 0.6 ? 34 : 22, color: col, alpha: a * (v === 1 && quarter > 0.6 ? 1 : 0.85), weight: 800, mono: true});
  }
  label(ctx, [1340, 170], 'mal (−1): halbe Drehung', {size: 34, color: MINT, alpha: a * life(t, T.dreht + 0.3, T.zweimal, 0.4, 0.4), weight: 800});
  label(ctx, [1340, 170], '(−1) · (−1) = 1: ganz herum', {size: 34, color: CHALK, alpha: a * life(t, T.zweimal + 0.3, T.gibt, 0.4, 0.4), weight: 800, mono: true});
  label(ctx, [1340, 170], 'x² = −1 ?', {size: 42, color: KOR, alpha: a * life(t, T.gibt, T.aber + 1.0, 0.4, 0.4), weight: 800, mono: true});
  zarc(ctx, P0, 80, 0, quarter, {alpha: a * prog(t, T.viertel, 0.4), color: LAV, text: '90°', textR: 116, head: true});
  label(ctx, [1340, 170], 'mal i: Vierteldrehung', {size: 38, color: LAV, alpha: a * prog(t, T.viertel, 0.5), weight: 800});
};

const PREVIEWS = [
  {at: () => T.lektion, end: () => T.p2, src: () => T1.vier - 1.0, speed: 1.0, draw: draw1, box: [880, 180, 1800, 950], title: 'Bombellis Umweg'},
  {at: () => T.p2, end: () => T.p3, src: () => T2.malI + 0.4, speed: 1.1, draw: draw2, box: [860, 180, 1800, 1000], title: 'Die Vierteldrehung'},
  {at: () => T.p3, end: () => T.p4, src: () => T3.entsteht - 0.6, speed: 1.3, draw: draw3, box: [880, 150, 1760, 960], title: 'Spiegeln und teilen'},
  {at: () => T.p4, end: () => T.p5, src: () => T4.prod - 0.6, speed: 1.3, draw: draw4, box: [1000, 150, 1860, 1040], title: 'Drehen und strecken'},
  {at: () => T.p5, end: () => T.p6, src: () => T5.k2 - 0.6, speed: 1.6, draw: draw5, box: [820, 140, 1880, 1000], title: 'Wurzeln im Kreis'},
  {at: () => T.p6, end: () => T.an + 0.6, src: () => T6.laesst + 1.0, speed: 1.8, draw: draw6, box: [800, 150, 1900, 1000], title: 'Jedes Polynom zerfällt'},
];

export const VideoIKZ0: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawMain(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.dreht, T.gibt, 0.6, 0.5);
  const s2 = life(t, T.gibt, T.lektion, 0.6, 0.5);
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

      <Kicker x={X} y={110} p={s1}>Minus mal minus</Kicker>
      <Kicker x={X} y={110} p={s2}>Eine neue Zahl</Kicker>
      <Kicker x={X} y={110} p={s4}>In dieser Lektion</Kicker>
      <Lead x={X} y={230} size={42} width={620} p={s1 * prog(t, T.dreht, 0.6)}>
        Mal −1 ist eine <Marker p={prog(t, T.dreht + 1.2, 0.6)}>halbe Drehung.</Marker>
      </Lead>
      <Lead x={X} y={380} size={34} width={620} p={s1 * prog(t, T.zweimal, 0.6)} color={TEXT.secondary}>
        Zweimal halb herum ist ganz herum. Darum ist minus mal minus plus.
      </Lead>
      <Lead x={X} y={230} size={40} width={620} p={s2 * prog(t, T.gibt, 0.6)}>
        Eine Zahl mit Quadrat −1?
      </Lead>
      <Lead x={X} y={340} size={36} width={620} p={s2 * prog(t, T.aber, 0.6)}>
        Zweimal ausgeführt ergibt sie eine halbe Drehung: die <Marker p={prog(t, T.viertel, 0.6)}>Vierteldrehung.</Marker>
      </Lead>
      <Lead x={X} y={520} size={34} width={620} p={s2 * prog(t, T.fuehrt, 0.6)} color={TEXT.secondary}>
        Sie führt aus der Geraden in eine Ebene. Die Zahl dazu heißt i.
      </Lead>
      {PREVIEWS.map((p, i) => {
        const a = s4 * prog(t, (i === 0 ? T.lektion : p.at()) - 0.2, 0.5);
        const cur = life(t, p.at(), p.end(), 0.3, 0.3);
        return (
          <div key={i} style={{position: 'absolute', left: X, top: 260 + i * 100, display: 'flex', alignItems: 'center', gap: 26, opacity: clamp(a * 2) * (0.5 + 0.5 * cur)}}>
            <Chip n={i + 1} p={a} size={54} />
            <span style={{fontFamily: FONT.body, fontWeight: 600, fontSize: 33, color: TEXT.primary}}>{p.title}</span>
          </div>
        );
      })}
      <Lab x={FX} y={FY - 26} a={s4 * prog(t, T.lektion - 0.2, 0.5)} align={0} size={24}>
        Videos dieser Lektion
      </Lab>

      <TitleLayer t={t} T={T} origin={[1340, 560]} step={60} kicker="Komplexe Zahlen · Einstieg" title="Zahlen, die drehen" size={116} lead={<>Was die Wurzel aus <Marker p={prog(t, T.mark, 0.7)}>minus eins ist.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[1340, 560]} step={60} kicker="Komplexe Zahlen" title="Los geht’s" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.dreht + 0.5} src="sfx/whoosh.wav" vol={0.06} />
      <Sfx at={T.gibt} src="sfx/accent_small.wav" vol={0.08} />
      <Sfx at={T.viertel + 0.2} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.heisst + 0.6} src="sfx/tick.wav" vol={0.08} />
      {PREVIEWS.map((p, i) => (
        <Sfx key={i} at={p.at()} src="sfx/tick.wav" vol={0.08} />
      ))}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
