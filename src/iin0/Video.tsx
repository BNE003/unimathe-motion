// IN-V0 „Unendlich viele auf einmal“ – kurzes Intro der Lektion Vollständige Induktion (Designsystem „Blaupause“, 16:9, ohne Musik).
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
import {chainArrow, chainCard, chainLayout, CHALK, dotGrid, MINT, MIST, pill, SKY, YEL} from '../iin/kitInduction';
import {Lab, OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {drawScene as draw1} from '../iin1/scene';
import {T as T1} from '../iin1/timeline';
import {drawScene as draw2} from '../iin2/scene';
import {T as T2} from '../iin2/timeline';
import {drawScene as draw3} from '../iin3/scene';
import {T as T3} from '../iin3/timeline';
import {drawScene as draw4} from '../iin4/scene';
import {T as T4} from '../iin4/timeline';
import {drawScene as draw5} from '../iin5/scene';
import {T as T5} from '../iin5/timeline';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const [FX, FY, FW, FH] = [800, 250, 1050, 620];
const CH = chainLayout(9, {x0: 960, y: 760, w0: 128, gap0: 40, shrink: 0.84, rise: 120});
const casc = (i: number, t0: number) => t0 + 2.2 * (1 - 0.78 ** i);

const drawMain = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.lektion - 0.4, 0.6));
  if (a <= 0.005) return;
  // Punktquadrate 1, 4, 9, 16
  const at = [T.eins, T.s2, T.s3, T.immer];
  const S = 30;
  const xs = [1010, 1110, 1250, 1430];
  for (let m = 1; m <= 4; m++) {
    const k = prog(t, at[m - 1], 0.6);
    const c: XY = [xs[m - 1], 470 - ((m - 1) * S) / 2];
    dotGrid(ctx, c, m, m, S, () => MINT, () => a * k, {r: 11, glow: () => bump(t, T.immer + 0.3 * m, 1.0)});
    label(ctx, [xs[m - 1], 530], String(m * m), {size: 34, color: CHALK, alpha: a * k, weight: 700, mono: true});
  }
  label(ctx, [1650, 400], '?', {size: 90, color: MIST, alpha: a * prog(t, T.aber, 0.6), weight: 800});
  // Karten in die Tiefe
  const ca = a * prog(t, T.unendlich, 0.8);
  CH.forEach((sl, i) => {
    const ap = prog(t, T.unendlich + i * 0.15, 0.5);
    const st = i === 0 ? prog(t, T.anfang + 0.3, 0.5) : prog(t, casc(i, T.schritt + 1.2), 0.35);
    chainCard(ctx, sl, `A(${i + 1})`, {alpha: ca * ap, state: st, size: 32, glow: i === 0 ? bump(t, T.anfang + 0.4, 1.4) : 0});
    if (i < CH.length - 1) chainArrow(ctx, sl, CH[i + 1], {alpha: ca * ap, ok: prog(t, T.schritt + 0.4, 0.5), draw: prog(t, T.schritt + 0.2 + i * 0.1, 0.4)});
  });
  pill(ctx, [1150, 900], 'Anfang', YEL, {alpha: a * prog(t, T.anfang, 0.5), size: 28});
  pill(ctx, [1400, 900], 'Schritt', SKY, {alpha: a * prog(t, T.schritt, 0.5), size: 28});
};

const PREVIEWS = [
  {at: () => T.lektion, end: () => T.p2, src: () => T1.angen, speed: 1.6, draw: draw1, box: [960, 330, 1880, 820], title: 'Die Kette'},
  {at: () => T.p2, end: () => T.p3, src: () => T2.iv, speed: 1.2, draw: draw2, box: [960, 300, 1880, 900], title: 'Ein Schritt für jedes n'},
  {at: () => T.p3, end: () => T.p4, src: () => T3.naechste - 0.4, speed: 1.4, draw: draw3, box: [1060, 280, 1760, 980], title: 'Der alte Fall im neuen'},
  {at: () => T.p4, end: () => T.p5, src: () => T4.sechs, speed: 1.2, draw: draw4, box: [980, 330, 1880, 960], title: 'Wer schneller wächst'},
  {at: () => T.p5, end: () => T.an + 0.6, src: () => T5.leer - 0.6, speed: 1.4, draw: draw5, box: [1000, 340, 1840, 900], title: 'Wo die Kette reißt'},
];

export const VideoIIN0: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawMain(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.eins, T.ind, 0.6, 0.5);
  const s2 = life(t, T.ind, T.lektion, 0.6, 0.5);
  const s4 = life(t, T.lektion, T.an + 0.6, 0.6, 0.5);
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

      <Kicker x={X} y={110} p={s1}>Unendlich viele Fälle</Kicker>
      <Kicker x={X} y={110} p={s2}>Zwei Bausteine</Kicker>
      <Kicker x={X} y={110} p={s4}>In dieser Lektion</Kicker>
      <Lead x={X} y={230} size={42} width={680} p={s1 * prog(t, T.eins, 0.6)}>
        1, 1 + 3, 1 + 3 + 5, … <Marker p={prog(t, T.immer + 0.6, 0.6)}>immer ein Quadrat.</Marker>
      </Lead>
      <Lead x={X} y={400} size={38} width={680} p={s1 * prog(t, T.aber, 0.6)}>
        Gilt das für jede Zahl?
      </Lead>
      <Lead x={X} y={470} size={36} width={680} p={s1 * prog(t, T.unendlich, 0.6)} color={TEXT.secondary}>
        Unendlich viele Fälle kann niemand nachrechnen.
      </Lead>
      <Lead x={X} y={260} size={42} width={680} p={s2 * prog(t, T.ind, 0.6)}>
        Die vollständige Induktion beweist <Marker p={prog(t, T.ind + 1.6, 0.6)}>alle auf einmal.</Marker>
      </Lead>
      <Lead x={X} y={440} size={36} width={680} p={s2 * prog(t, T.anfang, 0.6)} color={TEXT.secondary}>
        Ein Anfang und ein Schritt, der jeden Fall mit dem nächsten verbindet.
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

      <TitleLayer t={t} T={T} origin={[1390, 560]} step={60} kicker="Vollständige Induktion · Einstieg" title="Unendlich viele auf einmal" size={104} lead={<>Ein Anfang, ein Schritt, <Marker p={prog(t, T.mark, 0.7)}>alle Fälle.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[1390, 560]} step={60} kicker="Vollständige Induktion" title="Los geht’s" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.immer} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.anfang + 0.3} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.schritt + 1.2} src="sfx/rise.wav" vol={0.07} />
      {PREVIEWS.map((p, i) => (
        <Sfx key={i} at={p.at()} src="sfx/tick.wav" vol={0.08} />
      ))}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
