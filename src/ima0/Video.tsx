// MA-V0 „Was eine Matrix kann“ – kurzes Intro der Lektion Matrizen (Designsystem „Blaupause“, 16:9, ohne Musik).
// Zeigt die Matrix als Bewegung der Ebene und gibt mit Ausschnitten einen Vorgeschmack auf MA-V1 bis MA-V4.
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
import {arrow2, col, drawAxes2, drawGrid, I2, lerpM, M2, mulM, P2, poly2, px, rot, Win, withClip} from '../ima/kit2d';
import {Lab, OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {drawScene as draw1} from '../ima1/scene';
import {T as T1} from '../ima1/timeline';
import {drawScene as draw2} from '../ima2/scene';
import {T as T2} from '../ima2/timeline';
import {drawScene as draw3} from '../ima3/scene';
import {T as T3} from '../ima3/timeline';
import {drawScene as draw4} from '../ima4/scene';
import {T as T4} from '../ima4/timeline';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const [FX, FY, FW, FH] = [800, 250, 1050, 620];
const W0: Win = {ox: 1250, oy: 700, u: 105, clip: [930, 190, 1850, 1000]};
const A: M2 = [
  [2, 1],
  [1, 3],
];
const R: M2 = [
  [0, -1],
  [1, 0],
];
const S: M2 = [
  [1, 0],
  [0, -1],
];
const Q: M2 = [
  [1, 2],
  [2, 4],
];
// kleines Haus mit Fenster (unsymmetrisch, damit Drehen und Spiegeln sichtbar werden)
const HOUSE: P2[] = [
  [0.25, 0.2],
  [1.05, 0.2],
  [1.05, 0.8],
  [0.65, 1.2],
  [0.25, 0.8],
];
const WINDOW: P2[] = [
  [0.75, 0.4],
  [0.93, 0.4],
  [0.93, 0.6],
  [0.75, 0.6],
];

const Mt = (t: number): M2 => {
  if (t < T.sp1) return lerpM(I2, A, 0.22 * bump(t, T.bewegen + 0.4, 1.8));
  if (t < T.sp2) {
    const k = prog(t, T.sp1 + 0.5, 1.5);
    return [
      [1 + k, 0],
      [k, 1],
    ];
  }
  if (t < T.andere) {
    const k = prog(t, T.sp2 + 0.5, 1.5);
    return [
      [2, k],
      [1, 1 + 2 * k],
    ];
  }
  if (t < T.dreht) return lerpM(A, I2, prog(t, T.andere + 0.3, 1.0));
  if (t < T.spiegelt) return rot((Math.PI / 2) * prog(t, T.dreht, 1.1));
  if (t < T.drueckt) return lerpM(R, S, prog(t, T.spiegelt, 0.9));
  if (t < T.lektion) return lerpM(S, Q, prog(t, T.drueckt + 0.2, 1.3));
  if (t < T.fangen) return lerpM(Q, A, prog(t, T.lektion + 0.2, 1.4));
  return lerpM(Q, I2, prog(t, T.fangen, 1.0));
};

const drawMain = (ctx: Ctx, t: number) => {
  const a = prog(t, T.reveal, 0.8) * (1 - prog(t, T.zwei - 0.7, 0.6)) + prog(t, T.fangen, 0.8);
  if (a <= 0.005) return;
  const M = Mt(t);
  withClip(ctx, W0, () => {
    drawGrid(ctx, W0, I2, {alpha: 0.1 * a, n: 12});
    drawGrid(ctx, W0, M, {alpha: 0.45 * a, n: 12, colA: MATH.sky.base, colB: MATH.coral.base, width: 1.5});
    drawAxes2(ctx, W0, {alpha: a, x: [-3, 5.6], y: [-3, 4.8]});
    const h = a * prog(t, T.aber, 0.8);
    poly2(ctx, W0, M, HOUSE, MATH.mint.base, 0.28 * h, MATH.mint.base, h, 3.5);
    poly2(ctx, W0, M, WINDOW, MATH.chalk.base, 0.85 * h, MATH.chalk.base, 0, 0);
    arrow2(ctx, W0, [0, 0], col(M, 1), {color: MATH.coral.base, alpha: a, width: 7, head: 26, glow: 0.4 + bump(t, T.sp2, 1.6)});
    arrow2(ctx, W0, [0, 0], col(M, 0), {color: MATH.sky.base, alpha: a, width: 7, head: 26, glow: 0.4 + bump(t, T.sp1, 1.6)});
  });
  void mulM;
};

// Ausschnitte der vier Videos: Zeit im Intro → Zeit im jeweiligen Video
const PREVIEWS = [
  {at: () => T.zwei, end: () => T.produkt, src: () => T1.weiter - 0.6, speed: 1.0, draw: draw1, box: [100, 300, 1840, 1010], title: 'Zwei Bilder einer Gleichung'},
  {at: () => T.produkt, end: () => T.gauss, src: () => T2.e1D, speed: 1.35, draw: draw2, box: [990, 230, 1840, 1010], title: 'Zwei Abbildungen, eine Matrix'},
  {at: () => T.gauss, end: () => T.rueck, src: () => T3.dreht - 0.2, speed: 1.1, draw: draw3, box: [900, 150, 1840, 1000], title: 'Was Gauß mit den Ebenen macht'},
  {at: () => T.rueck, end: () => T.fangen + 0.3, src: () => T4.zieht - 0.2, speed: 1.0, draw: draw4, box: [960, 250, 1840, 1010], title: 'Rückwärts durch die Abbildung'},
];

export const VideoIMA0: React.FC = () => {
  useTexFonts();
  const t = useT();
  const M = Mt(t);
  const at = (p: P2) => px(W0, p);
  const s1 = life(t, T.tab, T.lektion, 0.6, 0.5);
  const s4 = life(t, T.lektion, T.fangen, 0.6, 0.5);

  const mats: [string, number][] = [
    [String.raw`\begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}`, life(t, T.tab, T.sp1, 0.6, 0.4) + life(t, T.fangen + 0.2, Infinity, 0.6)],
    [String.raw`\begin{pmatrix} \cS{2} & \cK{1} \\ \cS{1} & \cK{3} \end{pmatrix}`, life(t, T.sp1, T.dreht, 0.4, 0.4)],
    [String.raw`\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}`, life(t, T.dreht, T.spiegelt, 0.3, 0.3)],
    [String.raw`\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}`, life(t, T.spiegelt, T.drueckt, 0.3, 0.3)],
    [String.raw`\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}`, life(t, T.drueckt, T.lektion, 0.3, 0.5)],
  ];

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1250, 560]} />
      <Canvas3D t={t} draw={drawMain} />

      {/* Ausschnitte */}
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

      {/* Beschriftungen im Gitter */}
      {(() => {
        const a = prog(t, T.reveal + 0.6, 0.6) * (1 - prog(t, T.zwei - 0.7, 0.6));
        return (
          <>
            {a > 0.005 && <Tex tex={String.raw`\cS{e_1}`} x={at(col(M, 0))[0] + 22} y={at(col(M, 0))[1] + 30} align={0.5} size={40} opacity={a * life(t, 0, T.andere, 0.1, 0.4)} />}
            {a > 0.005 && <Tex tex={String.raw`\cK{e_2}`} x={at(col(M, 1))[0] - 36} y={at(col(M, 1))[1]} align={0.5} size={40} opacity={a * life(t, 0, T.andere, 0.1, 0.4)} />}
          </>
        );
      })()}

      {/* Kapitelzeile */}
      <Kicker x={X} y={110} p={s1}>Eine Tabelle?</Kicker>
      <Kicker x={X} y={110} p={s4}>In dieser Lektion</Kicker>

      {/* S1–S3: die Matrix links */}
      {mats.map(([tx, o], i) => (o > 0.005 ? <Tex key={i} tex={tx} x={X + 10} y={400} size={118} opacity={o} /> : null))}
      <Lead x={X} y={610} size={44} width={800} p={life(t, T.zahlen, T.aber, 0.6, 0.4)}>
        Vier Zahlen in einer Tabelle?
      </Lead>
      <Lead x={X} y={610} size={44} width={800} p={life(t, T.aber, T.sp1, 0.6, 0.4)}>
        Diese Zahlen <Marker p={prog(t, T.bewegen, 0.7)}>bewegen die Ebene.</Marker>
      </Lead>
      <Lead x={X} y={610} size={40} width={800} p={life(t, T.sp1, T.andere, 0.6, 0.4)}>
        <span style={{color: MATH.sky.base}}>1. Spalte</span>: wohin e₁ wandert
      </Lead>
      <Lead x={X} y={680} size={40} width={800} p={life(t, T.sp2, T.andere, 0.6, 0.4)}>
        <span style={{color: MATH.coral.base}}>2. Spalte</span>: wohin e₂ wandert
      </Lead>
      {[
        ['Drehen', T.dreht, T.spiegelt],
        ['Spiegeln', T.spiegelt, T.drueckt],
        ['Auf eine Gerade drücken', T.drueckt, T.lektion],
      ].map(([txt, a, b], i) => (
        <Lead key={i} x={X} y={610} size={44} width={800} p={life(t, a as number, b as number, 0.3, 0.3)}>
          {txt as string}
        </Lead>
      ))}

      <Lead x={X} y={610} size={42} width={760} p={life(t, T.lektion + 0.3, T.zwei - 0.4, 0.6, 0.4)}>
        In dieser Lektion: <Marker p={prog(t, T.lektion + 1.0, 0.7)}>das Warum</Marker> hinter jeder Rechenregel.
      </Lead>
      {/* S4: was kommt */}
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
      <Lab x={FX} y={FY - 26} a={s4 * prog(t, T.zwei - 0.2, 0.5)} align={0} size={24}>
        Videos dieser Lektion
      </Lab>

      <TitleLayer
        t={t}
        T={T}
        origin={[W0.ox, W0.oy]}
        step={W0.u}
        kicker="Matrizen · Einstieg"
        title="Was eine Matrix kann"
        lead={
          <>
            Vier Zahlen, die <Marker p={prog(t, T.mark, 0.7)}>die Ebene bewegen.</Marker>
          </>
        }
      />
      <OutroLayer t={t} at={OUTRO} origin={[W0.ox, W0.oy]} step={W0.u} kicker="Matrizen" title="Los geht’s" />

      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.bewegen} src="sfx/accent_small.wav" vol={0.1} />
      {[T.zwei, T.produkt, T.gauss, T.rueck].map((a, i) => (
        <Sfx key={i} at={a} src="sfx/tick.wav" vol={0.08} />
      ))}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
      {void S}
      {void Q}
    </AbsoluteFill>
  );
};
