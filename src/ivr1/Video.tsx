// VR-V1 „What is a vector?“ (englische Fassung) – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {V3} from '../ds/canvas3d/camera';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {FONT, useTexFonts} from '../ds/fonts';
import {bump, clamp, easeIn, easeOut, lerp, life, prog, useT} from '../ds/motion';
import {BrandSurface, Stage} from '../ds/surfaces';
import {FlyIn, Tex, TexMorph, useAnchors} from '../ds/tex';
import {MATH, SAFE, TEXT, TYPE} from '../ds/tokens';
import {Chip, Kicker, Lead, Marker, Takeaway, Title} from '../ds/type';
import {f, fg, g, M, P as PP, Q, R3, R5, R8, samples} from './math';
import {BASE_Y, camAt, drawScene, ORIGIN0, stretch, UNIT} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const sec = (s: number) => Math.round(s * 60);
const BW = 56; // Balkenbreite
const SX = [1500, 1680]; // Stellen 1 und 2 (rechts neben dem Koordinatensystem)
const SIDE = 64; // zweiter Summand steht zunächst daneben
const slots = (n: number, x0: number, x1: number) => Array.from({length: n}, (_, i) => x0 + ((i + 0.5) * (x1 - x0)) / n);

const F = {
  sum: String.raw`\k{a}{\cS{\begin{pmatrix}2\\1\end{pmatrix}}} \k{b}{+ \cK{\begin{pmatrix}1\\2\end{pmatrix}}} \k{c}{= \cM{\begin{pmatrix}3\\3\end{pmatrix}}}`,
  twice: String.raw`2 \cdot \cS{v_1} = \cS{\begin{pmatrix}4\\2\end{pmatrix}}`,
  rn: String.raw`x = (x_1,\,\dots,\,x_n) \in \mathbb{R}^n`,
  poly: String.raw`\k{p}{\cS{(2 + x)}} \k{q}{+ \cK{(1 + 2x)}} \k{s}{= \cM{3 + 3x}}`,
  tup: String.raw`\k{p}{\cS{(2,\,1)}} \k{q}{+ \cK{(1,\,2)}} \k{s}{= \cM{(3,\,3)}}`,
  mat: String.raw`M = \begin{pmatrix}\k{m1}{1} & \k{m2}{2} \\ \k{m3}{3} & \k{m4}{4}\end{pmatrix}`,
  fdef: String.raw`\cS{f(x) = 1 + \tfrac12 \sin(2\pi x)}`,
  gdef: String.raw`\cK{g(x) = x}`,
  fgdef: String.raw`\cM{(f+g)(x)} = \cS{f(x)} + \cK{g(x)}`,
  quarter: String.raw`\cS{1.5} + \cK{0.25} = \cM{1.75}`,
};

/* ---------- Balken ---------- */
const Bar: React.FC<{x: number; base: number; h: number; color: string; alpha: number; w?: number; unit?: number}> = ({x, base, h, color, alpha, w = BW, unit = UNIT}) =>
  alpha > 0.005 && h > 0.001 ? <rect x={x - w / 2} y={base - h * unit} width={w} height={h * unit} rx={4} fill={color} opacity={alpha} /> : null;

const lab = (txt: string, x: number, y: number, a: number, size = 30, color: string = TEXT.secondary) =>
  a > 0.005 && (
    <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%, -50%)', fontFamily: FONT.mono, fontSize: size, color, opacity: a, whiteSpace: 'nowrap'}}>{txt}</div>
  );

const TitleLayer: React.FC<{t: number}> = ({t}) => {
  const out = prog(t, T.reveal - 0.5, 0.5, easeIn);
  const hole = Math.max(0, 2600 * prog(t, T.reveal, 1.4));
  const mask = hole > 0 ? `radial-gradient(circle at ${ORIGIN0[0]}px ${ORIGIN0[1]}px, transparent ${hole}px, black ${hole + 1}px)` : undefined;
  return (
    <AbsoluteFill style={{WebkitMaskImage: mask, maskImage: mask}}>
      <BrandSurface grid={{origin: ORIGIN0, step: UNIT}}>
        <div style={{opacity: 1 - out, transform: `translateY(${-24 * out}px)`}}>
          <Kicker x={X} y={330} p={prog(t, T.kick, 0.6)} onBrand>
            Vector Spaces · Chapter 1
          </Kicker>
          <Title x={X - 6} y={390} size={TYPE.hero} p={prog(t, T.title, 0.8)} color={TEXT.onBrand}>
            What is a vector?
          </Title>
          <Lead x={X} y={600} size={46} p={prog(t, T.lead, 0.7)} color={TEXT.onBrand} width={1200} style={{fontWeight: 600}}>
            Arrows, polynomials, functions: <Marker p={prog(t, T.mark, 0.7)}>the same calculation.</Marker>
          </Lead>
        </div>
      </BrandSurface>
    </AbsoluteFill>
  );
};

const OutroLayer: React.FC<{t: number}> = ({t}) => {
  const r = 2600 * prog(t, OUTRO, 1.3);
  return (
    <AbsoluteFill style={{clipPath: `circle(${r}px at ${ORIGIN0[0]}px ${ORIGIN0[1]}px)`}}>
      <BrandSurface grid={{origin: ORIGIN0, step: UNIT}}>
        <Kicker x={X} y={420} p={prog(t, OUTRO + 0.6, 0.6)} onBrand>
          Continue in the lesson
        </Kicker>
        <Title x={X - 4} y={480} size={TYPE.h1} p={prog(t, OUTRO + 0.8, 0.7)} color={TEXT.onBrand}>
          The rules
        </Title>
      </BrandSurface>
    </AbsoluteFill>
  );
};

export const VideoIVR1: React.FC = () => {
  useTexFonts();
  const t = useT();
  const cam = camAt(t);
  const P = (p: V3) => cam.p(p);
  const anchors = useAnchors();
  const bars: React.ReactNode[] = [];
  const push = (n: React.ReactNode) => n && bars.push(n);

  /* ---------- S2/S3: Pfeil → Balken, Addition, Strecken ---------- */
  const sA = life(t, T.balken, T.raum + 0.6, 0.01, 0.8);
  const fly1 = prog(t, T.balken + 0.1, 1.6);
  const fly2 = prog(t, T.bei2 + 0.4, 1.6);
  const stack = prog(t, T.setzen + 0.6, 1.8);
  const mint = prog(t, T.drei, 0.6);
  const k = lerp(1, 2, stretch(t));
  const fadeOther = 1 - prog(t, T.strecken, 0.8);
  const BY = BASE_Y;
  // Strecken wandern von den Achsen in die Leiste
  const segFly = (a: [number, number], b: [number, number], x: number, h: number, p: number, color: string, key: string) => {
    if (p <= 0 || p >= 1) return null;
    const e = p;
    const A = [lerp(a[0], x, e), lerp(a[1], BY, e)];
    const B = [lerp(b[0], x, e), lerp(b[1], BY - h * UNIT, e)];
    return <line key={key} x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={color} strokeWidth={lerp(7, BW, e)} strokeLinecap="butt" />;
  };
  if (sA > 0) {
    push(segFly(P([0, 0, 0]), P([2, 0, 0]), SX[0], 2, fly1, MATH.sky.base, 'f1a'));
    push(segFly(P([2, 0, 0]), P([2, 1, 0]), SX[1], 1, fly1, MATH.sky.base, 'f1b'));
    push(segFly(P([0, 0, 0]), P([1, 0, 0]), SX[0] + SIDE, 1, fly2, MATH.coral.base, 'f2a'));
    push(segFly(P([1, 0, 0]), P([1, 2, 0]), SX[1] + SIDE, 2, fly2, MATH.coral.base, 'f2b'));
    const v1h = [2 * k, 1 * k];
    const v2h = [1, 2];
    [0, 1].forEach((i) => {
      if (fly1 >= 1) push(<Bar key={`b1${i}`} x={SX[i]} base={BY} h={v1h[i]} color={MATH.sky.base} alpha={sA} />);
      if (fly2 >= 1) {
        const x = lerp(SX[i] + SIDE, SX[i], stack);
        const base = BY - stack * [2, 1][i] * UNIT;
        push(<Bar key={`b2${i}`} x={x} base={base} h={v2h[i]} color={MATH.coral.base} alpha={sA * fadeOther} />);
      }
      if (mint > 0) push(<Bar key={`m${i}`} x={SX[i]} base={BY} h={3} color={MATH.mint.base} alpha={sA * mint * fadeOther * (0.85 + 0.15 * bump(t, T.drei, 1.6))} />);
    });
  }

  /* ---------- S4: drei, fünf, acht Stellen ---------- */
  const s4bars = (vals: number[], at: number, out: number, x0: number, x1: number, key: string) => {
    const a = life(t, at, out, 0.4, 0.5);
    if (a <= 0) return;
    slots(vals.length, x0, x1).forEach((x, i) => {
      const gg = prog(t, at + i * 0.08, 0.7, easeOut);
      push(<Bar key={`${key}${i}`} x={x} base={BY} h={vals[i] * gg} color={MATH.chalk.base} alpha={a * 0.9} w={Math.min(BW, ((x1 - x0) / vals.length) * 0.62)} />);
    });
  };
  s4bars(R3, T.dreiBalken - 0.4, T.ab4 + 0.4, 1440, 1800, 'r3');
  s4bars(R5, T.ab4 + 0.4, T.schon + 0.2, 1200, 1800, 'r5');
  s4bars(R8, T.schon + 0.2, T.polynom, 1160, 1800, 'r8');
  const slotLabels = (n: number, x0: number, x1: number, a: number, names?: string[]) =>
    a > 0 && slots(n, x0, x1).map((x, i) => <React.Fragment key={`sl${n}${i}`}>{lab(names ? names[i] : String(i + 1), x, BY + 36, a)}</React.Fragment>);

  /* ---------- S5: Polynome und Matrix ---------- */
  const s5 = life(t, T.koeff - 0.3, T.matrix + 0.4, 0.5, 0.6);
  const pG = prog(t, T.koeff, 0.9, easeOut);
  const qG = prog(t, T.poly2, 0.9, easeOut);
  const stack5 = prog(t, T.wer + 0.4, 1.8);
  const mint5 = prog(t, T.erhaelt + 0.3, 0.6);
  if (s5 > 0) {
    [0, 1].forEach((i) => {
      push(<Bar key={`p${i}`} x={SX[i]} base={BY} h={PP[i] * pG} color={MATH.sky.base} alpha={s5} />);
      if (qG > 0) push(<Bar key={`q${i}`} x={lerp(SX[i] + SIDE, SX[i], stack5)} base={BY - stack5 * PP[i] * UNIT} h={Q[i] * qG} color={MATH.coral.base} alpha={s5} />);
      if (mint5 > 0) push(<Bar key={`pq${i}`} x={SX[i]} base={BY} h={3} color={MATH.mint.base} alpha={s5 * mint5 * 0.9} />);
    });
  }
  const mA = life(t, T.vierB, T.funktion + 0.4, 0.4, 0.6);
  const mSlots = slots(4, 1300, 1800);
  const mFly = [0, 1, 2, 3].map((i) => clamp((t - (T.vierB + 0.1 + i * 0.25)) / 1.0));
  if (mA > 0) mSlots.forEach((x, i) => push(<Bar key={`mb${i}`} x={x} base={BY} h={M[i] * prog(t, T.vierB + 0.9 + i * 0.25, 0.6, easeOut)} color={MATH.chalk.base} alpha={mA * 0.9} />));

  /* ---------- S6: Funktionen als Balken ---------- */
  const GX0 = 1150;
  const GX1 = 1790;
  const GY = 860;
  const GU = 170;
  const gx = (x: number) => GX0 + x * (GX1 - GX0);
  const gy = (y: number) => GY - y * GU;
  const s6 = life(t, T.funktion, T.verschieden + 0.3, 0.6, 0.8);
  const fBars = (N: number, a: number, key: string, hOf = f) =>
    a > 0 &&
    samples(N).forEach((x, i) => {
      const w = Math.max(3, ((GX1 - GX0) / N) * 0.62);
      push(<rect key={`${key}${i}`} x={gx(x) - w / 2} y={gy(hOf(x))} width={w} height={hOf(x) * GU} rx={Math.min(4, w / 3)} fill={MATH.sky.base} opacity={a} />);
    });
  const curve = (fn: (x: number) => number, n = 200) => Array.from({length: n + 1}, (_, i) => `${gx(i / n)},${gy(fn(i / n))}`).join(' ');
  const nPhase = [life(t, T.n4, T.n8, 0.4, 0.2), life(t, T.n8, T.nMehr, 0.3, 0.2), life(t, T.nMehr, T.nMehr + 1.0, 0.3, 0.2), life(t, T.nMehr + 1.0, T.graph + 1.0, 0.3, 0.8)];
  const graphF = prog(t, T.graph, 1.0);
  const gPhase = life(t, T.gAdd, T.entsteht + 1.6, 0.6, 0.8);
  const gUp = prog(t, T.setzt + 0.3, 1.8);
  const sumCurve = prog(t, T.entsteht + 0.2, 2.0);
  const qHi = life(t, T.viertel, T.entsteht + 0.4, 0.5, 0.6);
  if (s6 > 0) {
    [4, 8, 16, 64].forEach((N, i) => fBars(N, s6 * nPhase[i], `fb${N}`));
    // 16 f-Balken für die Addition, g-Balken setzen sich darauf
    if (gPhase > 0) {
      samples(16).forEach((x, i) => {
        const w = ((GX1 - GX0) / 16) * 0.62;
        const hi = Math.abs(x - 0.25) < 1e-9 ? qHi : 0;
        push(<rect key={`f16${i}`} x={gx(x) - w / 2} y={gy(f(x))} width={w} height={f(x) * GU} rx={3} fill={MATH.sky.base} opacity={s6 * gPhase * lerp(0.75, 1, hi)} />);
        const base = lerp(GY, gy(f(x)), gUp);
        const xx = lerp(gx(x) + w * 0.9, gx(x), gUp);
        push(<rect key={`g16${i}`} x={xx - w / 2} y={base - g(x) * GU} width={w} height={g(x) * GU} rx={3} fill={MATH.coral.base} opacity={s6 * gPhase * lerp(0.85, 1, hi)} />);
      });
    }
  }

  /* ---------- S7: drei Beispiele, dieselbe Bewegung ---------- */
  const s7 = life(t, T.verschieden, OUTRO + 0.4, 0.6, 0.4);
  const st7 = prog(t, T.muster + 0.3, 1.8);
  const rows = [
    {name: 'Arrows', y: 330, labels: ['1', '2']},
    {name: 'Polynomials', y: 560, labels: ['1', 'x']},
  ];
  const MU = 42;
  if (s7 > 0) {
    rows.forEach((r, ri) => {
      const ra = s7 * prog(t, T.verschieden + ri * 0.5, 0.6);
      [0, 1].forEach((i) => {
        const x = 1560 + i * 110;
        push(<Bar key={`r${ri}a${i}`} x={x} base={r.y} h={PP[i]} unit={MU} w={40} color={MATH.sky.base} alpha={ra} />);
        push(<Bar key={`r${ri}b${i}`} x={lerp(x + 46, x, st7)} base={r.y - st7 * PP[i] * MU} h={Q[i]} unit={MU} w={40} color={MATH.coral.base} alpha={ra} />);
      });
    });
    const ra = s7 * prog(t, T.verschieden + 1.0, 0.6);
    samples(16).forEach((x, i) => {
      const w = 13;
      const X0 = 1480;
      const X1 = 1800;
      const bx = X0 + x * (X1 - X0);
      const by = 830;
      push(<rect key={`r3f${i}`} x={bx - w / 2} y={by - f(x) * 60} width={w} height={f(x) * 60} fill={MATH.sky.base} opacity={ra} />);
      push(<rect key={`r3g${i}`} x={lerp(bx + w, bx, st7) - w / 2} y={lerp(by, by - f(x) * 60, st7) - g(x) * 60} width={w} height={g(x) * 60} fill={MATH.coral.base} opacity={ra} />);
    });
  }

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 420]} />
      <Canvas3D t={t} draw={drawScene} />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {bars}
        {/* S6: Achsen und Graphen */}
        {s6 > 0 && (
          <g opacity={s6}>
            <line x1={GX0} x2={GX1 + 30} y1={GY} y2={GY} stroke={MATH.mist.base} strokeWidth={2.6} />
            <line x1={GX0} x2={GX0} y1={GY} y2={gy(2.25)} stroke={MATH.mist.base} strokeWidth={2.6} />
            {[1, 2].map((yy) => (
              <line key={yy} x1={GX0 - 10} x2={GX1} y1={gy(yy)} y2={gy(yy)} stroke="rgba(108,150,255,0.14)" strokeWidth={1.5} />
            ))}
            <polyline points={curve(f)} fill="none" stroke={MATH.sky.base} strokeWidth={lerp(5, 3, sumCurve)} opacity={graphF * lerp(1, 0.55, sumCurve)} strokeDasharray={`${3000 * graphF} 3000`} />
            {sumCurve > 0 && <polyline points={curve(g)} fill="none" stroke={MATH.coral.base} strokeWidth={3} opacity={0.55 * sumCurve} />}
            {sumCurve > 0 && <polyline points={curve(fg)} fill="none" stroke={MATH.mint.base} strokeWidth={5} strokeDasharray={`${3000 * sumCurve} 3000`} />}
            {qHi > 0 && <circle cx={gx(0.25)} cy={gy(1.75)} r={14 + 4 * bump(t, T.summe175, 1.2)} fill="none" stroke={MATH.mint.base} strokeWidth={4} opacity={qHi} />}
          </g>
        )}
      </svg>

      {/* Beschriftungen der Leiste */}
      {slotLabels(2, SX[0] - 90, SX[1] + 90, life(t, T.balken + 1.2, T.raum + 0.6, 0.5, 0.6))}
      {[0, 1].map((i) => lab(String([2, 1][i] * k), SX[i], BASE_Y - [2, 1][i] * k * UNIT - 30, life(t, T.bei1, T.raum + 0.4, 0.5, 0.6) * (1 - mint * fadeOther), 32, MATH.sky.base))}
      {[0, 1].map((i) => lab(String([1, 2][i]), SX[i] + SIDE, BASE_Y - [1, 2][i] * UNIT - 30, life(t, T.bei2 + 1.8, T.setzen, 0.5, 0.5), 32, MATH.coral.base))}
      {lab('2 + 1', SX[0], BASE_Y - 3 * UNIT - 34, life(t, T.erste, T.strecken, 0.5, 0.5), 34, TEXT.primary)}
      {lab('1 + 2', SX[1], BASE_Y - 3 * UNIT - 34, life(t, T.zweite, T.strecken, 0.5, 0.5), 34, TEXT.primary)}
      {lab('= 3', SX[0], BASE_Y - 3 * UNIT - 76, life(t, T.drei, T.strecken, 0.5, 0.5), 34, MATH.mint.base)}
      {lab('= 3', SX[1], BASE_Y - 3 * UNIT - 76, life(t, T.drei, T.strecken, 0.5, 0.5), 34, MATH.mint.base)}
      {slotLabels(3, 1440, 1800, life(t, T.dreiBalken - 0.2, T.ab4 + 0.4, 0.4, 0.4))}
      {slotLabels(5, 1200, 1800, life(t, T.ab4 + 0.5, T.schon + 0.2, 0.4, 0.4))}
      {slotLabels(8, 1160, 1800, life(t, T.schon + 0.3, T.polynom, 0.4, 0.4))}
      {s5 > 0 && slotLabels(2, SX[0] - 90, SX[1] + 90, s5, ['1', 'x'])}
      {lab('like v₁', 1590, BASE_Y - 2 * UNIT - 40, life(t, T.genau, T.poly2, 0.5, 0.5), 32, MATH.sky.base)}
      {lab('like v₂', 1650, BASE_Y - 2 * UNIT - 40, life(t, T.poly2 + 0.6, T.wer, 0.5, 0.5), 32, MATH.coral.base)}
      {mA > 0 && slotLabels(4, 1300, 1800, mA, ['1,1', '1,2', '2,1', '2,2'])}
      {mA > 0 && mSlots.map((x, i) => <React.Fragment key={`mv${i}`}>{lab(String(M[i]), x, BASE_Y - M[i] * UNIT - 30, mA * (mFly[i] >= 1 ? 1 : 0), 34, TEXT.primary)}</React.Fragment>)}
      {s6 > 0 && (
        <>
          {lab('0', GX0, GY + 34, s6)}
          {lab('1', GX1, GY + 34, s6)}
          {lab('¼', gx(0.25), GY + 34, s6 * prog(t, T.viertel, 0.5), 30, TEXT.primary)}
          {lab('1', GX0 - 30, gy(1), s6)}
          {lab('2', GX0 - 30, gy(2), s6)}
          {lab('x', GX1 + 50, GY, s6, 32)}
        </>
      )}
      {qHi > 0 && <Tex tex={F.quarter} x={gx(0.25) + 30} y={gy(1.75) - 70} size={48} opacity={qHi * prog(t, T.viertel + 0.6, 0.6)} />}
      {s7 > 0 && (
        <>
          {lab('Arrows', 1290, rows[0].y - 40, s7 * prog(t, T.verschieden, 0.6), 30, TEXT.primary)}
          {lab('Polynomials', 1290, rows[1].y - 40, s7 * prog(t, T.verschieden + 0.5, 0.6), 30, TEXT.primary)}
          {lab('Functions', 1290, 800, s7 * prog(t, T.verschieden + 1.0, 0.6), 30, TEXT.primary)}
        </>
      )}

      {/* Kapitelzeile */}
      <Kicker x={X} y={120} p={life(t, T.addiert, T.raum, 0.6, 0.5)}>Arrows as bars</Kicker>
      <Kicker x={X} y={120} p={life(t, T.raum, T.polynom, 0.6, 0.5)}>More positions</Kicker>
      <Kicker x={X} y={120} p={life(t, T.polynom, T.funktion, 0.6, 0.5)}>Polynomials and matrices</Kicker>
      <Kicker x={X} y={120} p={life(t, T.funktion, T.verschieden, 0.6, 0.5)}>Functions</Kicker>
      <Kicker x={X} y={120} p={life(t, T.verschieden, OUTRO + 0.4, 0.6, 0.4)}>The same pattern</Kicker>

      {/* S1–S3 */}
      <Tex
        tex={F.sum}
        x={X}
        y={330}
        size={64}
        opacity={life(t, T.v1, T.raum, 0.6, 0.6)}
        keys={{a: {opacity: prog(t, T.v1, 0.6)}, b: {opacity: prog(t, T.v2, 0.6)}, c: {opacity: prog(t, T.zusammen, 0.6)}}}
      />
      <Tex tex={F.twice} x={X} y={560} size={64} opacity={life(t, T.vierzwei, T.raum, 0.6, 0.6)} />

      {/* S4 */}
      {label3(P(R3.map((x) => x * 1.08) as V3), life(t, T.r213 + 0.6, T.ab4 + 0.3, 0.5, 0.6))}
      <Tex tex={F.rn} x={X} y={330} size={64} opacity={life(t, T.rn, T.polynom, 0.6, 0.6)} />
      <Lead x={X} y={420} size={40} width={760} p={life(t, T.stelle, T.polynom, 0.6, 0.6)}>
        We calculate position by position.
      </Lead>

      {/* S5 */}
      <Tex
        tex={F.poly}
        x={X}
        y={300}
        size={62}
        opacity={life(t, T.polynom, T.funktion, 0.6, 0.6)}
        keys={{p: {opacity: prog(t, T.polynom, 0.6)}, q: {opacity: prog(t, T.poly2, 0.6)}, s: {opacity: prog(t, T.erhaelt, 0.6)}}}
      />
      <TexMorph from={F.poly} to={F.tup} p={prog(t, T.wer + 0.3, 1.6, (x) => x)} x={X} y={420} size={62} opacity={life(t, T.wer, T.funktion, 0.6, 0.6) * prog(t, T.erhaelt, 0.01)} />
      <Lead x={X} y={500} size={42} width={960} p={life(t, T.dieselbe, T.funktion, 0.6, 0.6)}>
        <Marker p={prog(t, T.dieselbe + 0.2, 0.7)}>The same calculation</Marker> as with the arrows.
      </Lead>
      <Tex tex={F.mat} x={X} y={720} size={64} opacity={life(t, T.matrix, T.funktion, 0.6, 0.6)} onRects={anchors.reg('mat')} keys={Object.fromEntries([1, 2, 3, 4].map((i) => [`m${i}`, {opacity: mFly[i - 1] > 0 ? 0.35 : 1}]))} />
      {mSlots.map((x, i) => (
        <FlyIn key={i} tex={String(M[i])} from={anchors.at('mat', `m${i + 1}`) ?? [0, 0]} to={[x, BASE_Y - M[i] * UNIT - 30]} p={mFly[i]} size={64} toSize={36} />
      ))}
      <Lead x={X} y={820} size={38} width={800} p={life(t, T.eintrag, T.funktion, 0.6, 0.6)}>
        Matrices, too, are added entry by entry.
      </Lead>

      {/* S6 */}
      <Tex tex={F.fdef} x={X} y={300} size={60} opacity={life(t, T.ordnet, T.verschieden, 0.6, 0.6)} />
      <Tex tex={F.gdef} x={X} y={400} size={60} opacity={life(t, T.gAdd, T.verschieden, 0.6, 0.6)} />
      <Lead x={X} y={480} size={38} width={780} p={life(t, T.reihe, T.gAdd, 0.6, 0.5)}>
        A function: one entry for every position <i>x</i>.
      </Lead>
      <Tex tex={F.fgdef} x={X} y={560} size={60} opacity={life(t, T.entsteht, T.verschieden, 0.6, 0.6)} />

      {/* S7 */}
      {[
        [T.reihenfolge, 'The order of addition doesn’t matter.'],
        [T.ausklammern, 'You may factor out.'],
        [T.null, 'There is a zero that changes nothing.'],
      ].map(([at, txt], i) => {
        const p = life(t, at as number, OUTRO, 0.6, 0.4);
        return (
          <div key={i} style={{position: 'absolute', left: X, top: 250 + i * 90, display: 'flex', alignItems: 'center', gap: 26, opacity: clamp(p * 2)}}>
            <Chip n={i + 1} p={p} size={54} />
            <span style={{fontFamily: FONT.body, fontWeight: 600, fontSize: 38, color: TEXT.primary}}>{txt as string}</span>
          </div>
        );
      })}
      <Takeaway label="Key idea" x={X} y={560} width={860} size={42} p={clamp((t - T.deshalb) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        A vector is an element of a set in which you can{' '}
        <Marker p={prog(t, T.deshalb + 2.6, 0.7)}>add and scale</Marker> according to fixed rules.
      </Takeaway>

      {t < T.reveal + 1.5 && <TitleLayer t={t} />}
      {t >= OUTRO && <OutroLayer t={t} />}

      {VOICE_READY &&
        CLIPS.map((c) => (
          <Sequence key={`v${c.i}`} from={sec(c.at)} durationInFrames={Math.max(1, sec(c.to - c.from))} layout="none">
            <Audio src={staticFile(VOICE)} trimBefore={sec(c.from)} trimAfter={sec(c.to)} />
          </Sequence>
        ))}
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.drei} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.dieselbe + 0.2} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.summe175} src="sfx/tick.wav" vol={0.12} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};

const label3 = (at: [number, number], op: number) =>
  op > 0.005 && <Tex tex={String.raw`(2,\,1,\,3)`} x={at[0] + 30} y={at[1] - 20} align={0} valign={0.5} size={44} opacity={op} />;

const Sfx: React.FC<{at: number; src: string; vol: number}> = ({at, src, vol}) => (
  <Sequence from={Math.round(at * 60)} durationInFrames={180} layout="none">
    <Audio src={staticFile(src)} volume={vol} />
  </Sequence>
);
