// VR-V3 „Rundreisen zum Ursprung“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {V3} from '../ds/canvas3d/camera';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {FONT, useTexFonts} from '../ds/fonts';
import {clamp, easeIn, life, prog, useT} from '../ds/motion';
import {BrandSurface, Stage} from '../ds/surfaces';
import {FlyIn, Tex, TexMorph, useAnchors} from '../ds/tex';
import {MATH, SAFE, TEXT, TYPE} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway, Title} from '../ds/type';
import {b1, b2, cIn, cOut, h, O, v1, v2, v3, W} from './math';
import {camAt, drawScene, in2D, meterA, ORIGIN, s5A, scaleK, sliderA, U_TOP, walkMeter} from './scene';
import {CLIPS, OUTRO, T, TAKE, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const sec = (s: number) => Math.round(s * 60);

const F = {
  eq1: String.raw`\k{v3}{\cL{v_3}} \k{e}{=} \k{v1}{\cS{v_1}} \k{p}{+} \k{v2}{\cK{v_2}}`,
  eq2: String.raw`\k{v1}{\cS{v_1}} \k{p}{+} \k{v2}{\cK{v_2}} - \k{v3}{\cL{v_3}} \k{e}{=} 0`,
  coef: String.raw`\k{c1}{1}\cdot\cS{v_1} + \k{c2}{1}\cdot\cK{v_2} + (\k{c3}{-1})\cdot\cL{v_3} = 0`,
  coef2: String.raw`2\cdot\cS{v_1} + 2\cdot\cK{v_2} + (-2)\cdot\cL{v_3} = 0`,
  coefH: String.raw`\tfrac12\cdot\cS{v_1} + \tfrac12\cdot\cK{v_2} + (-\tfrac12)\cdot\cL{v_3} = 0`,
  triv: String.raw`\cN{0\cdot v_1 + 0\cdot v_2 + 0\cdot v_3 = 0}`,
  ind: String.raw`a\,\cS{v_1} + b\,\cK{v_2} = 0 \;\Rightarrow\; a = b = 0`,
  gap: String.raw`\text{distance} = \tfrac{3\,|a|}{\sqrt5}`,
  hdef: String.raw`h = z - (x + y)`,
  hlin: String.raw`h\big(a\cS{b_1} + b\cK{b_2} + \gamma\,\cL{(1,1,0)}\big) = -2\gamma`,
  hconc: String.raw`\text{round trip} \;\Rightarrow\; \gamma = 0 \;\Rightarrow\; a = b = 0`,
  w1: String.raw`\cM{w} = 1\,\cS{v_1} + 2\,\cK{v_2} + 0\,\cL{v_3}`,
  w2: String.raw`\phantom{\cM{w}} = 0\,\cS{v_1} + 1\,\cK{v_2} + 1\,\cL{v_3}`,
  diff: String.raw`(1,\,2,\,0) - (0,\,1,\,1) = \cY{(1,\,1,\,-1)}`,
};

const TitleLayer: React.FC<{t: number}> = ({t}) => {
  const out = prog(t, T.reveal - 0.5, 0.5, easeIn);
  const hole = Math.max(0, 2600 * prog(t, T.reveal, 1.4));
  const mask = hole > 0 ? `radial-gradient(circle at ${ORIGIN[0]}px ${ORIGIN[1]}px, transparent ${hole}px, black ${hole + 1}px)` : undefined;
  return (
    <AbsoluteFill style={{WebkitMaskImage: mask, maskImage: mask}}>
      <BrandSurface grid={{origin: ORIGIN, step: U_TOP}}>
        <div style={{opacity: 1 - out, transform: `translateY(${-24 * out}px)`}}>
          <Kicker x={X} y={300} p={prog(t, T.kick, 0.6)} onBrand>
            Vector Spaces · Chapter 6
          </Kicker>
          <Title x={X - 6} y={360} size={130} p={prog(t, T.title, 0.8)} color={TEXT.onBrand}>
            Round trips
            <br />
            to the origin
          </Title>
          <Lead x={X} y={650} size={46} p={prog(t, T.lead, 0.7)} color={TEXT.onBrand} width={1100} style={{fontWeight: 600}}>
            What <Marker p={prog(t, T.mark, 0.7)}>linearly independent</Marker> means in the picture.
          </Lead>
        </div>
      </BrandSurface>
    </AbsoluteFill>
  );
};

const OutroLayer: React.FC<{t: number}> = ({t}) => {
  const r = 2600 * prog(t, OUTRO, 1.3);
  return (
    <AbsoluteFill style={{clipPath: `circle(${r}px at ${ORIGIN[0]}px ${ORIGIN[1]}px)`}}>
      <BrandSurface grid={{origin: ORIGIN, step: U_TOP}}>
        <Kicker x={X} y={420} p={prog(t, OUTRO + 0.6, 0.6)} onBrand>
          Continue in the lesson
        </Kicker>
        <Title x={X - 4} y={480} size={TYPE.h1} p={prog(t, OUTRO + 0.8, 0.7)} color={TEXT.onBrand}>
          The definition
        </Title>
      </BrandSurface>
    </AbsoluteFill>
  );
};

export const VideoIVR3: React.FC = () => {
  useTexFonts();
  const t = useT();
  const cam = camAt(t);
  const P = (p: V3) => cam.p(p);
  const anchors = useAnchors();
  const label = (tex: string, at: [number, number], op: number, size = 44, dx = 0, dy = 0) =>
    op > 0.005 && <Tex tex={tex} x={at[0] + dx} y={at[1] + dy} align={0.5} valign={0.5} size={size} opacity={op} />;
  const d2 = in2D(t);
  const d3 = 1 - d2;

  const s12 = life(t, T.v3ist, T.allein, 0.6, 0.6);
  const s5 = s5A(t);
  const s6 = life(t, T.vorsicht, T.raum, 0.6, 0.6);
  const s7 = life(t, T.zeigt, T.zurueck, 0.6, 0.6);
  const s8 = life(t, T.w45, OUTRO + 0.4, 0.6, 0.4);

  // Koeffizienten fliegen von den Wegstücken in die Formel
  const fl = [0, 1, 2].map((i) => clamp((t - (T.koeffs + 0.3 + i * 0.7)) / 1.1));
  const mids: [number, number][] = [P([1, 0.5, 0]), P([2.5, 2, 0]), P([1.5, 1.5, 0])].map((m, i) => [m[0] + [12, 40, -46][i], m[1] + [40, 0, -24][i]] as [number, number]);
  const coefLab = life(t, T.koeffs, T.immer, 0.5, 0.6) * d2;
  const k = scaleK(t);
  const coefFade = 1 - prog(t, T.doppelt + 0.2, 0.4);
  const k2 = life(t, T.zz, T.halb, 0.4, 0.3);
  const kh = life(t, T.halb + 0.2, T.unendlich + 0.4, 0.4, 0.3);
  const k1b = prog(t, T.unendlich + 0.6, 0.5) * (1 - prog(t, T.immer, 0.5));

  const a = sliderA(t);
  const p = walkMeter(t);
  const hp = h(p);

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 420]} />
      <Canvas3D t={t} draw={drawScene} />

      {label('x', P([7.9, 0, 0]), prog(t, T.reveal + 0.6, 0.8) * (0.4 + 0.6 * d2), 40)}
      {label('y', P([0, 7.6, 0]), prog(t, T.reveal + 0.6, 0.8) * (0.4 + 0.6 * d2), 40)}

      {/* Kapitelzeile */}
      <Kicker x={X} y={120} p={life(t, T.v3ist, T.doppelt, 0.6, 0.5)}>An equation as a path</Kicker>
      <Kicker x={X} y={120} p={life(t, T.doppelt, T.immer, 0.6, 0.5)}>Infinitely many</Kicker>
      <Kicker x={X} y={120} p={life(t, T.immer, T.allein, 0.6, 0.5)}>The trivial round trip</Kicker>
      <Kicker x={X} y={120} p={life(t, T.allein, T.vorsicht, 0.6, 0.5)}>No real round trip</Kicker>
      <Kicker x={X} y={120} p={life(t, T.vorsicht, T.raum, 0.6, 0.5)}>Beware</Kicker>
      <Kicker x={X} y={120} p={life(t, T.raum, T.schluss, 0.6, 0.5)}>In space</Kicker>
      <Kicker x={X} y={120} p={life(t, T.schluss, OUTRO + 0.4, 0.6, 0.4)}>Two paths</Kicker>

      {/* S1–S4 */}
      <TexMorph from={F.eq1} to={F.eq2} p={prog(t, T.umgestellt, 1.4, (x) => x)} x={X} y={260} size={68} opacity={s12} />
      <Tex
        tex={F.coef}
        x={X}
        y={380}
        size={60}
        opacity={s12 * prog(t, T.koeffs - 0.2, 0.5) * coefFade}
        keys={{c1: {opacity: fl[0] >= 1 ? 1 : 0}, c2: {opacity: fl[1] >= 1 ? 1 : 0}, c3: {opacity: fl[2] >= 1 ? 1 : 0}}}
        onRects={anchors.reg('coef')}
      />
      <Tex tex={F.coef2} x={X} y={380} size={60} opacity={s12 * k2} />
      <Tex tex={F.coefH} x={X} y={380} size={60} opacity={s12 * kh} />
      <Tex tex={F.coef} x={X} y={380} size={60} opacity={s12 * k1b} />
      <Tex tex={F.triv} x={X} y={380} size={60} opacity={s12 * prog(t, T.alle0, 0.6)} />
      <Lead x={X} y={470} size={38} width={780} p={s12 * life(t, T.rundreise, T.immer, 0.7, 0.4)}>
        A linear combination that gives 0 is a <span style={{color: MATH.yellow.base, fontWeight: 700}}>round trip</span>.
      </Lead>
      <Lead x={X} y={470} size={38} width={780} p={s12 * prog(t, T.trivial, 0.7)}>
        Trivial solution: not setting off at all.
      </Lead>
      {['1', '1', '-1'].map((c, i) => (
        <React.Fragment key={i}>
          {label(c, mids[i], coefLab * (fl[i] > 0 ? 0.35 : 1), 48)}
          <FlyIn tex={c} from={mids[i]} to={anchors.at('coef', `c${i + 1}`)} p={fl[i]} size={48} toSize={60} glow={MATH.yellow.glow} />
        </React.Fragment>
      ))}
      {label(String.raw`\cS{v_1}`, P([1.25, 0.25, 0]), life(t, T.v3ist + 0.3, T.geh1, 0.5, 0.5), 44, 22, 22)}
      {label(String.raw`\cK{v_2}`, P([0.3, 1.25, 0]), life(t, T.v3ist + 0.7, T.geh1, 0.5, 0.5), 44, -28, -10)}
      {label(String.raw`\cL{v_3}`, P([3, 3, 0]), life(t, T.v3ist + 1.1, T.geh1, 0.5, 0.5), 44, 36, -10)}
      {label(String.raw`\cY{\text{round trip}}`, P([2.6 * k, 1.0 * k, 0]), life(t, T.rundreise, T.doppelt, 0.5, 0.5) * d2, 40, 120, 40)}
      {label(String.raw`\cN{\text{trivial solution}}`, P(O), life(t, T.trivial, T.allein, 0.5, 0.5), 38, 0, 52)}

      {/* S5 */}
      <Tex tex={String.raw`a = ${a.toFixed(1).replace('-0.0', '0.0')}`} x={X} y={260} size={64} color={MATH.sky.base} opacity={s5 * prog(t, T.amal, 0.6)} />
      <svg width={760} height={60} style={{position: 'absolute', left: X, top: 310, opacity: s5 * prog(t, T.amal, 0.6)}}>
        <line x1={20} x2={740} y1={30} y2={30} stroke={TEXT.tertiary} strokeWidth={4} strokeLinecap="round" />
        {[-1, 0, 1, 2].map((v) => (
          <line key={v} x1={20 + ((v + 1) / 3) * 720} x2={20 + ((v + 1) / 3) * 720} y1={18} y2={42} stroke={TEXT.tertiary} strokeWidth={3} />
        ))}
        <circle cx={20 + ((a + 1) / 3) * 720} cy={30} r={15} fill={MATH.sky.base} />
      </svg>
      <Tex tex={F.gap} x={X} y={440} size={60} color={TEXT.secondary} opacity={s5 * life(t, T.vorbei, T.nurA0 + 1, 0.6, 0.5)} />
      <Tex tex={F.ind} x={X} y={440} size={60} opacity={s5 * prog(t, T.b0, 0.6)} />
      <Lead x={X} y={530} size={40} width={800} p={s5 * prog(t, T.heisst, 0.7)}>
        <span style={{fontFamily: 'KaTeX_Math', fontStyle: 'italic', color: MATH.sky.base}}>v</span>₁ and{' '}
        <span style={{fontFamily: 'KaTeX_Math', fontStyle: 'italic', color: MATH.coral.base}}>v</span>₂ are <Marker p={prog(t, T.unabh, 0.7)}>linearly independent</Marker>.
      </Lead>
      {label(String.raw`\cS{a\,v_1}`, P([2 * a, 1 * a, 0]), s5 * prog(t, T.amal, 0.6) * d2, 42, 30, 30)}

      {/* S6 */}
      {[
        [String.raw`\cS{v_1},\ \cK{v_2}`, 0],
        [String.raw`\cK{v_2},\ \cL{v_3}`, 1],
        [String.raw`\cS{v_1},\ \cL{v_3}`, 2],
      ].map(([tex, i]) => (
        <div key={i as number} style={{position: 'absolute', left: X, top: 250 + (i as number) * 90, display: 'flex', alignItems: 'center', gap: 28, opacity: s6 * prog(t, T.keine2 + 0.6 + (i as number) * 1.0, 0.4)}}>
          <span style={{position: 'relative', width: 200, height: 60}}>
            <Tex tex={tex as string} x={0} y={30} size={56} />
          </span>
          <span style={{fontFamily: FONT.body, fontSize: 38, color: TEXT.secondary}}>not parallel ✓</span>
        </div>
      ))}
      <Lead x={X} y={530} size={40} width={800} p={s6 * prog(t, T.trotzdem + 1.4, 0.7)}>
        Still, there is a <span style={{color: MATH.yellow.base, fontWeight: 700}}>round trip</span>. Checking pairs is not enough.
      </Lead>

      {/* S7 */}
      {label(String.raw`\cS{b_1}`, P([1.15, -0.1, 1.15]), d3 * life(t, T.b112, T.jeder, 0.5, 0.6), 40, 20, 0)}
      {label(String.raw`\cK{b_2}`, P([-0.1, 1.15, 1.15]), d3 * life(t, T.b112 + 0.7, T.jeder, 0.5, 0.6), 40, -20, 0)}
      {label(String.raw`\cL{(1,\,1,\,2)}`, P(cIn), d3 * life(t, T.b112 + 1.4, T.nimm + 0.4, 0.5, 0.5), 38, 70, -10)}
      {label(String.raw`\cL{(1,\,1,\,0)}`, P(cOut), d3 * life(t, T.nimm + 0.6, T.jeder, 0.5, 0.5), 38, 70, 26)}
      {label('2', P([1, 1, 1]), d3 * life(t, T.zweiE, T.jeder, 0.5, 0.5), 46, -30, 0)}
      {meterA(t) * d3 > 0.01 && (
        <div style={{position: 'absolute', left: P(p)[0] + 24, top: P(p)[1] - 64, fontFamily: FONT.mono, fontSize: 32, color: Math.abs(hp) > 0.02 ? MATH.lavender.base : TEXT.primary, opacity: meterA(t) * d3, whiteSpace: 'nowrap'}}>
          h = {Math.abs(hp) < 0.02 ? '0' : `−${Math.abs(hp).toFixed(1).replace('.0', '')}`}
        </div>
      )}
      <Tex tex={F.hdef} x={X} y={260} size={62} opacity={s7} />
      <Tex tex={F.hlin} x={X} y={380} size={58} opacity={s7 * prog(t, T.nurNeu + 1.2, 0.6)} />
      <Tex tex={F.hconc} x={X} y={490} size={58} opacity={s7 * prog(t, T.darf, 0.6)} />
      <Lead x={X} y={580} size={40} width={820} p={s7 * prog(t, T.drei, 0.7)}>
        <span style={{fontFamily: 'KaTeX_Math', fontStyle: 'italic', color: MATH.sky.base}}>b</span>₁,{' '}
        <span style={{fontFamily: 'KaTeX_Math', fontStyle: 'italic', color: MATH.coral.base}}>b</span>₂,{' '}
        <span style={{color: MATH.lavender.base}}>(1, 1, 0)</span> are <Marker p={prog(t, T.unabh3, 0.7)}>linearly independent</Marker>.
      </Lead>

      {/* S8 */}
      <Tex tex={F.w1} x={X} y={260} size={60} opacity={s8 * prog(t, T.weg1, 0.6)} />
      <Tex tex={F.w2} x={X} y={360} size={60} opacity={s8 * prog(t, T.weg2, 0.6)} />
      <Tex tex={F.diff} x={X} y={480} size={60} opacity={s8 * prog(t, T.unterschied, 0.6) * (1 - prog(t, TAKE, 0.4))} />
      {label(String.raw`\cM{w = (4,\,5)}`, P(W), s8 * prog(t, T.w45, 0.6) * d2, 42, 0, -46)}
      <Takeaway x={X} y={480} width={820} size={44} p={clamp((t - TAKE) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Linearly independent means: there is no real round trip. Then every path is unique.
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
      <Sfx at={T.landest - 0.1} src="sfx/accent_small.wav" vol={0.12} />
      <Sfx at={T.unabh} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.nurNeu + 0.5} src="sfx/tick.wav" vol={0.12} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
      {void [b1, b2, v1, v2, v3]}
    </AbsoluteFill>
  );
};

const Sfx: React.FC<{at: number; src: string; vol: number}> = ({at, src, vol}) => (
  <Sequence from={Math.round(at * 60)} durationInFrames={180} layout="none">
    <Audio src={staticFile(src)} volume={vol} />
  </Sequence>
);
