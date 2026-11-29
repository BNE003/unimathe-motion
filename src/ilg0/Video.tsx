// LG-V0 „Wahr oder falsch“ – kurzes Intro der Lektion Logik (Designsystem „Blaupause“, 16:9, ohne Musik).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Ctx} from '../ds/canvas3d/draw';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {FONT, useTexFonts} from '../ds/fonts';
import {bump, clamp, glide, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Chip, Kicker, Lead, Marker} from '../ds/type';
import {label, lerpXY, token, XY} from '../img/kitSet';
import {useCanvasFonts} from '../img/useCanvasFonts';
import {badge, ring, sentenceCard} from '../ilg/kitLogic';
import {Lab, OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {drawScene as draw1} from '../ilg1/scene';
import {T as T1} from '../ilg1/timeline';
import {drawScene as draw2} from '../ilg2/scene';
import {T as T2} from '../ilg2/timeline';
import {drawScene as draw3} from '../ilg3/scene';
import {T as T3} from '../ilg3/timeline';
import {drawScene as draw4} from '../ilg4/scene';
import {T as T4} from '../ilg4/timeline';
import {drawScene as draw5} from '../ilg5/scene';
import {T as T5} from '../ilg5/timeline';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const [FX, FY, FW, FH] = [800, 250, 1050, 620];
const CARDS: {text: string; c: XY; v: number}[] = [
  {text: '7 ist eine Primzahl', c: [1200, 330], v: 1},
  {text: '2 + 2 = 5', c: [1620, 470], v: -1},
  {text: 'Jede Primzahl ist ungerade', c: [1230, 620], v: -1},
  {text: 'x > 3', c: [1600, 780], v: 0},
];
const CIRC = {c: [1180, 700] as XY, r: 190};
const isEven = (n: number) => n % 2 === 0;
const grid6 = (c: XY, i: number): XY => [c[0] + ((i % 3) - 1) * 92, c[1] + (Math.floor(i / 3) - 0.5) * 110];
const target = (n: number): XY => (isEven(n) ? grid6(CIRC.c, n / 2 - 1) : grid6([1640, 700], (n - 1) / 2));

const drawMain = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.lektion - 0.4, 0.6));
  if (a <= 0.005) return;
  // Satzkarten: wahr, falsch, offen
  const ca = a * (1 - prog(t, T.werkzeug, 0.6));
  CARDS.forEach((k, i) => {
    const at = T.satz + 0.4 + i * 0.5;
    const drop = prog(t, at, 0.7, glide);
    const st = k.v === 0 ? 0 : k.v * prog(t, T.satz + 2.6 + i * 0.4, 0.5);
    const wob = k.v === 0 ? 0.05 * Math.sin((t - T.dritt) * 6) * life(t, T.dritt, T.dritt + 2.4, 0.3, 0.5) : 0;
    const c: XY = [k.c[0], k.c[1] - 60 * (1 - drop)];
    const w = sentenceCard(ctx, c, k.text, {alpha: ca * drop, state: st, size: 32, tilt: wob}) ?? 300;
    if (k.v !== 0) badge(ctx, [c[0] + w / 2 + 34, c[1]], k.v > 0 ? 'w' : 'f', ca * prog(t, T.satz + 2.6 + i * 0.4, 0.5), 22);
    else label(ctx, [c[0] + w / 2 + 34, c[1]], '?', {size: 40, color: MATH.mist.base, alpha: ca * prog(t, T.dritt, 0.5), weight: 700});
  });
  // Jede Aussage über Zahlen ist eine Menge
  const m = a * prog(t, T.werkzeug + 0.4, 0.6);
  sentenceCard(ctx, [1400, 300], 'n ist gerade', {alpha: m, size: 32, state: 0.8 * prog(t, T.jede + 3.4, 0.6)});
  ring(ctx, CIRC, MATH.sky.base, a * prog(t, T.jede, 0.6), {glow: bump(t, T.jede + 3.4, 1.8)});
  label(ctx, [CIRC.c[0], CIRC.c[1] + CIRC.r + 40], 'Wahrheitsmenge', {size: 28, color: MATH.sky.base, alpha: a * prog(t, T.jede + 3.4, 0.6), weight: 600});
  for (let n = 1; n <= 12; n++) {
    const s: XY = [935 + (n - 1) * 80, 420];
    const k = prog(t, T.jede + 0.6 + n * 0.18, 0.9, glide);
    const p = lerpXY(s, target(n), k);
    token(ctx, p, String(n), {alpha: m, r: 28, color: k > 0.5 ? (isEven(n) ? MATH.sky.base : MATH.mist.base) : MATH.chalk.base});
  }
};

const PREVIEWS = [
  {at: () => T.lektion, end: () => T.p2, src: () => T1.oder - 0.6, speed: 1.3, draw: draw1, box: [880, 170, 1880, 1000], title: 'Vier Felder'},
  {at: () => T.p2, end: () => T.p3, src: () => T2.menge + 0.6, speed: 1.6, draw: draw2, box: [880, 170, 1880, 1000], title: 'Wer bricht das Versprechen?'},
  {at: () => T.p3, end: () => T.p4, src: () => T3.general - 0.4, speed: 1.4, draw: draw3, box: [980, 160, 1780, 1000], title: 'Wer wählt zuerst?'},
  {at: () => T.p4, end: () => T.p5, src: () => T4.waehlt, speed: 1.8, draw: draw4, box: [990, 320, 1880, 1000], title: 'Der ε-Schlauch'},
  {at: () => T.p5, end: () => T.an + 0.6, src: () => T5.doch + 0.4, speed: 1.5, draw: draw5, box: [1100, 280, 1780, 900], title: 'Der Punkt, der übrig bleibt'},
];

export const VideoILG0: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawMain(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.satz, T.werkzeug, 0.6, 0.5);
  const s2 = life(t, T.werkzeug, T.lektion, 0.6, 0.5);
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

      <Kicker x={X} y={110} p={s1}>Wahr oder falsch</Kicker>
      <Kicker x={X} y={110} p={s2}>Ein Werkzeug</Kicker>
      <Kicker x={X} y={110} p={s4}>In dieser Lektion</Kicker>
      <Lead x={X} y={230} size={42} width={680} p={s1 * prog(t, T.satz, 0.6)}>
        Jede Aussage ist <Marker p={prog(t, T.satz + 2.0, 0.6)}>wahr oder falsch.</Marker>
      </Lead>
      <Lead x={X} y={370} size={36} width={680} p={s1 * prog(t, T.dritt, 0.6)} color={TEXT.secondary}>
        Ein Drittes gibt es nicht.
      </Lead>
      <Lead x={X} y={520} size={38} width={680} p={s1 * prog(t, T.folgt, 0.5)}>
        Was folgt woraus?
      </Lead>
      <Lead x={X} y={590} size={38} width={680} p={s1 * prog(t, T.vern, 0.5)}>
        Wie verneint man richtig?
      </Lead>
      <Lead x={X} y={660} size={38} width={680} p={s1 * prog(t, T.bewiesen, 0.5)}>
        Wann ist etwas bewiesen?
      </Lead>
      <Lead x={X} y={260} size={42} width={680} p={s2 * prog(t, T.jede, 0.6)}>
        Jede Aussage über Zahlen ist <Marker p={prog(t, T.jede + 1.6, 0.6)}>eine Menge:</Marker>
      </Lead>
      <Lead x={X} y={400} size={36} width={680} p={s2 * prog(t, T.jede + 2.4, 0.6)} color={TEXT.secondary}>
        die Zahlen, für die sie stimmt.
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

      <TitleLayer t={t} T={T} origin={[1390, 560]} step={60} kicker="Logik · Einstieg" title="Wahr oder falsch" size={120} lead={<>Die Grammatik <Marker p={prog(t, T.mark, 0.7)}>jedes Beweises.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[1390, 560]} step={60} kicker="Logik" title="Los geht’s" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.satz + 2.6} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.jede + 3.4} src="sfx/accent_small.wav" vol={0.1} />
      {PREVIEWS.map((p, i) => (
        <Sfx key={i} at={p.at()} src="sfx/tick.wav" vol={0.08} />
      ))}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
