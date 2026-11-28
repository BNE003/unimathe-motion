// Demo „Eigenvektoren“ im In-App-Design „Blaupause“ (16:9, ohne Stimme)
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {useTexFonts} from '../ds/fonts';
import {clamp, easeIn, life, lerp, prog, useT} from '../ds/motion';
import {BrandSurface, Stage} from '../ds/surfaces';
import {FlyIn, Tex, TexInline, TexMorph, useAnchors} from '../ds/tex';
import {V3} from '../ds/canvas3d/camera';
import {mulM3} from '../ds/canvas3d/mesh';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {MATH, SAFE, TEXT, TYPE} from '../ds/tokens';
import {Chip, Kicker, Lead, Marker, Takeaway, Title} from '../ds/type';
import {FONT} from '../ds/fonts';
import {EIG} from './math';
import {T} from './timeline';
import {camAt, drawWorld, Mat, ORIGIN2} from './World';

export type IVProps = {music: boolean};

const X = SAFE; // linke Textkante

/* ---------- Formeln ---------- */
const TEX_A = String.raw`\k{M}{A} = \begin{pmatrix} \k{a11}{2} & \k{a12}{1} \\ \k{a21}{1} & \k{a22}{2} \end{pmatrix}`;
const TEX_B = String.raw`\k{M}{B} = \begin{pmatrix} \k{a11}{2} & \k{a12}{1} & \k{b13}{0} \\ \k{a21}{1} & \k{a22}{2} & \k{b23}{0} \\ \k{b31}{0} & \k{b32}{0} & \k{b33}{\cL{2}} \end{pmatrix}`;
const Q = (m: string) => String.raw`\k{A}{${m}}\,\k{v}{\cY{v}} \k{eq}{\;=\;} \k{lam}{\lambda}\,\k{v2}{\cY{v}}`;
const EQ1 = String.raw`A\cY{\begin{pmatrix}1\\1\end{pmatrix}} = \k{l}{\cY{3}}\,\cY{\begin{pmatrix}1\\1\end{pmatrix}}`;
const EQ2 = String.raw`A\cM{\begin{pmatrix}1\\-1\end{pmatrix}} = \k{l}{\cM{1}}\,\cM{\begin{pmatrix}1\\-1\end{pmatrix}}`;
const EQ3 = [
  String.raw`B\,\cY{v_1} = \k{l}{\cY{3}}\,\cY{v_1} \qquad \cN{\scriptstyle v_1 \,=\, (1,\,1,\,0)}`,
  String.raw`B\,\cM{v_2} = \k{l}{\cM{1}}\,\cM{v_2} \qquad \cN{\scriptstyle v_2 \,=\, (1,\,-1,\,0)}`,
  String.raw`B\,\cL{v_3} = \k{l}{\cL{2}}\,\cL{v_3} \qquad \cN{\scriptstyle v_3 \,=\, (0,\,0,\,1)}`,
];
const COL3 = [MATH.yellow, MATH.mint, MATH.lavender];

/* ---------- Titel auf der Markenfläche ---------- */
const TitleLayer: React.FC<{t: number}> = ({t}) => {
  const z = 1 + prog(t, T.zoom, 1.3); // Raster 75 → 150 px
  const out = prog(t, T.zoom - 0.3, 0.5, easeIn);
  const hole = Math.max(0, 2400 * prog(t, T.reveal, 1.5));
  const arrow = prog(t, T.arrow, 0.9);
  const L = 2 * 75 * z * arrow;
  const ang = -Math.PI / 4;
  const tip = [ORIGIN2[0] + L * Math.cos(ang), ORIGIN2[1] + L * Math.sin(ang)];
  const mask = hole > 0 ? `radial-gradient(circle at ${ORIGIN2[0]}px ${ORIGIN2[1]}px, transparent ${hole}px, black ${hole + 1}px)` : undefined;
  return (
    <AbsoluteFill style={{WebkitMaskImage: mask, maskImage: mask}}>
      <BrandSurface grid={{origin: ORIGIN2, step: 75 * z}}>
        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: 1 - prog(t, T.zoom + 0.6, 0.5)}}>
          {arrow > 0 && (
            <>
              <line x1={ORIGIN2[0]} y1={ORIGIN2[1] + 6} x2={tip[0] - 14} y2={tip[1] + 20} stroke="rgba(9,20,60,0.45)" strokeWidth={9} strokeLinecap="round" />
              <line x1={ORIGIN2[0]} y1={ORIGIN2[1]} x2={tip[0] - 14} y2={tip[1] + 14} stroke={MATH.yellow.base} strokeWidth={9} strokeLinecap="round" />
              <polygon
                points={`${tip[0]},${tip[1]} ${tip[0] - 40},${tip[1] + 8} ${tip[0] - 8},${tip[1] + 40}`}
                fill={MATH.yellow.base}
              />
              <circle cx={ORIGIN2[0]} cy={ORIGIN2[1]} r={9} fill="#fff" />
            </>
          )}
        </svg>
        <div style={{opacity: 1 - out, transform: `translateY(${-24 * out}px)`}}>
          <Kicker x={X} y={300} p={prog(t, T.kick, 0.6)} onBrand>
            Lineare Algebra · Eigenwerte
          </Kicker>
          <Title x={X - 6} y={360} size={TYPE.hero} p={prog(t, T.title, 0.8)} color={TEXT.onBrand}>
            Eigenvektoren
          </Title>
          <Lead x={X} y={560} size={48} p={prog(t, T.lead, 0.7)} color={TEXT.onBrand} width={1000} style={{fontWeight: 600}}>
            Die Richtungen, die eine Matrix <Marker p={prog(t, T.mark, 0.7)}>nicht verdreht.</Marker>
          </Lead>
        </div>
      </BrandSurface>
    </AbsoluteFill>
  );
};

/* ---------- Zusammenfassung ---------- */
const SummaryLayer: React.FC<{t: number}> = ({t}) => {
  const r = 2600 * prog(t, T.sum, 1.3);
  const row = (i: number) => prog(t, T.rows + i * 0.9, 0.7);
  const rowStyle = (i: number): React.CSSProperties => ({
    position: 'absolute',
    left: X,
    top: 540 + i * 140,
    display: 'flex',
    alignItems: 'center',
    gap: 36,
    opacity: clamp(row(i) * 2),
  });
  const txt: React.CSSProperties = {fontFamily: FONT.display, fontWeight: 700, fontSize: 52, letterSpacing: '-0.02em', color: TEXT.onBrand};
  const tx = (i: number) => ({...txt, transform: `translateX(${(1 - row(i)) * 24}px)`});
  const logo = prog(t, T.logo, 0.8);
  return (
    <AbsoluteFill style={{clipPath: `circle(${r}px at 1510px 560px)`}}>
      <BrandSurface grid={{origin: ORIGIN2, step: 75}}>
        <Kicker x={X} y={270} p={prog(t, T.sum + 0.6, 0.6)} onBrand>
          Zusammenfassung
        </Kicker>
        <Title x={X - 4} y={322} size={TYPE.h1} p={prog(t, T.sum + 0.8, 0.7)} color={TEXT.onBrand}>
          Eigenvektoren
        </Title>
        <div style={rowStyle(0)}>
          <Chip n={1} p={row(0)} />
          <div style={tx(0)}>
            <TexInline tex={String.raw`A\,v = \lambda\,v`} size={62} />
            <span style={{marginLeft: 36}}>Eigenvektor v, Eigenwert λ</span>
          </div>
        </div>
        <div style={rowStyle(1)}>
          <Chip n={2} p={row(1)} />
          <div style={tx(1)}>
            Die Richtung bleibt – nur die <Marker p={prog(t, T.rows + 1.6, 0.6)}>Länge</Marker> ändert sich.
          </div>
        </div>
        <div style={rowStyle(2)}>
          <Chip n={3} p={row(2)} />
          <div style={tx(2)}>Symmetrisch: Eigenvektoren = Hauptachsen.</div>
        </div>
        <Img
          src={staticFile('unimathe-logo.webp')}
          style={{
            position: 'absolute',
            right: X,
            bottom: 84,
            width: 96,
            height: 96,
            borderRadius: 22,
            opacity: logo,
            transform: `scale(${lerp(0.9, 1, logo)})`,
          }}
        />
      </BrandSurface>
    </AbsoluteFill>
  );
};

/* ---------- Video ---------- */
export const VideoIV: React.FC<IVProps> = ({music}) => {
  useTexFonts();
  const t = useT();
  const cam = camAt(t);
  const P = (p: V3) => cam.p(p);
  const anchors = useAnchors();

  /* Leitfrage A v = λ v, Teil für Teil */
  const qParts = ['A', 'v', 'eq', 'lam', 'v2'];
  const qKeys = Object.fromEntries(qParts.map((k, i) => [k, {opacity: prog(t, T.q + i * 0.28, 0.5)}]));
  const qOut = 1 - prog(t, T.lab3 - 0.6, 0.5);
  const qB = prog(t, T.morph + 0.5, 0.7);
  const qMarks = {lam: prog(t, T.markLam, 0.6) * qOut};

  /* 2D-Labels an den Pfeilspitzen */
  const tip1 = P(mulM3(Mat(t), [Math.SQRT1_2, Math.SQRT1_2, 0]));
  const tip2 = P(mulM3(Mat(t), [Math.SQRT1_2, -Math.SQRT1_2, 0]));
  const lab = life(t, T.lab, T.back, 0.5, 0.4);
  const L1: [number, number] = [tip1[0] + 52, tip1[1] - 40];
  const L2: [number, number] = [tip2[0] + 56, tip2[1] + 34];
  const fly1 = clamp((t - T.fly1) / 1.2);
  const fly2 = clamp((t - T.fly2) / 1.2);

  /* 3D-Labels an den Halbachsen */
  const lab3 = life(t, T.lab3, T.sum, 0.5, 0.4);
  const L3 = EIG.map(({n, lam}) => {
    const q = P([n[0] * (lam + 0.45), n[1] * (lam + 0.45), n[2] * (lam + 0.45)]);
    return [q[0], q[1]] as [number, number];
  });
  const fly3 = [0, 1, 2].map((i) => clamp((t - (T.eqs3 + 0.5 + i * 1.1)) / 1.2));

  const label = (tex: string, at: [number, number], op: number, size = 52) =>
    op > 0 && <Tex tex={tex} x={at[0]} y={at[1]} align={0.5} valign={0.5} size={size} opacity={op} />;

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1350, 380]} />
      <Canvas3D t={t} draw={drawWorld} />

      {/* Matrix A → B */}
      <TexMorph
        from={TEX_A}
        to={TEX_B}
        p={prog(t, T.morph, 1.6, (x) => x)}
        x={X}
        y={240}
        size={64}
        opacity={life(t, T.mat, T.sum, 0.7)}
      />

      {/* Leitfrage */}
      <Tex tex={Q('A')} x={X} y={430} size={80} keys={qKeys} marks={qMarks} opacity={qOut * (1 - qB)} />
      {qB > 0 && <Tex tex={Q('B')} x={X} y={430} size={80} marks={qMarks} opacity={qOut * qB} />}

      {/* Texte */}
      <Lead x={X} y={500} size={36} p={life(t, T.ask, T.markLam, 0.7)} width={760}>
        Welche Vektoren bleiben auf ihrer Geraden?
      </Lead>
      <Lead x={X} y={500} size={36} p={life(t, T.markLam + 0.4, T.back + 1.4, 0.7)} width={760}>
        <span style={{color: MATH.yellow.base}}>λ</span> ist der Streckfaktor entlang der Geraden.
      </Lead>
      <Lead x={X} y={500} size={36} p={life(t, T.sphere + 0.6, T.eig3 + 0.6, 0.7)} width={760}>
        Im Raum: <span style={{fontFamily: 'KaTeX_Math', fontStyle: 'italic'}}>B</span> wirkt auf die Einheitskugel.
      </Lead>
      <Lead x={X} y={500} size={36} p={life(t, T.eig3 + 1.2, T.lab3 - 0.6, 0.7)} width={760}>
        Drei Richtungen bleiben auf ihrer Geraden.
      </Lead>

      {/* 2D-Gleichungen, der Faktor fliegt vom Pfeil in die Formel */}
      <Tex
        tex={EQ1}
        x={X}
        y={630}
        size={64}
        opacity={life(t, T.eq1, T.back + 1.4, 0.6)}
        keys={{l: {opacity: fly1 >= 1 ? 1 : 0}}}
        onRects={anchors.reg('eq1')}
      />
      <Tex
        tex={EQ2}
        x={X}
        y={835}
        size={64}
        opacity={life(t, T.eq2, T.back + 1.4, 0.6)}
        keys={{l: {opacity: fly2 >= 1 ? 1 : 0}}}
        onRects={anchors.reg('eq2')}
      />
      {label(String.raw`\cY{\times 3}`, L1, lab * (fly1 > 0 ? 0.55 : 1))}
      {label(String.raw`\cM{\times 1}`, L2, lab * (fly2 > 0 ? 0.55 : 1))}
      <FlyIn tex={String.raw`\cY{3}`} from={[L1[0] + 18, L1[1]]} to={anchors.at('eq1', 'l')} p={fly1} size={52} toSize={64} glow={MATH.yellow.glow} />
      <FlyIn tex={String.raw`\cM{1}`} from={[L2[0] + 18, L2[1]]} to={anchors.at('eq2', 'l')} p={fly2} size={52} toSize={64} glow={MATH.mint.glow} />

      {/* 3D: Halbachsen → Gleichungen */}
      {EIG.map(({lam}, i) => (
        <React.Fragment key={i}>
          {label(`\\textcolor{${COL3[i].base}}{\\times ${lam}}`, L3[i], lab3 * (fly3[i] > 0 ? 0.55 : 1), 50)}
          <Tex
            tex={EQ3[i]}
            x={X}
            y={420 + i * 105}
            size={60}
            opacity={life(t, T.eqs3 + i * 1.1, T.sum, 0.6)}
            keys={{l: {opacity: fly3[i] >= 1 ? 1 : 0}}}
            onRects={anchors.reg(`e3${i}`)}
          />
          <FlyIn
            tex={`\\textcolor{${COL3[i].base}}{${lam}}`}
            from={[L3[i][0] + 16, L3[i][1]]}
            to={anchors.at(`e3${i}`, 'l')}
            p={fly3[i]}
            size={50}
            toSize={60}
            glow={COL3[i].glow}
          />
        </React.Fragment>
      ))}

      <Takeaway x={X} y={730} width={800} size={42} p={clamp((t - T.take) / 1.4) * (1 - prog(t, T.sum, 0.4))}>
        Bei symmetrischen Matrizen zeigen die Eigenvektoren entlang der{' '}
        <Marker p={prog(t, T.take + 1.2, 0.7)}>Hauptachsen.</Marker> λ ist die Länge der Halbachse.
      </Takeaway>

      {t < T.reveal + 1.6 && <TitleLayer t={t} />}
      {t >= T.sum && <SummaryLayer t={t} />}

      {music && <Audio src={staticFile('music-iv.wav')} volume={(f) => 0.7 * Math.min(1, (T.END - f / 60) / 2)} />}
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.22} />
      <Sfx at={T.hi} src="sfx/lock.wav" vol={0.25} />
      <Sfx at={T.fly1 + 1.15} src="sfx/tick.wav" vol={0.25} />
      <Sfx at={T.fly2 + 1.15} src="sfx/tick.wav" vol={0.25} />
      <Sfx at={T.tilt + 0.3} src="sfx/swell.wav" vol={0.2} />
      <Sfx at={T.eig3} src="sfx/lock_hi.wav" vol={0.22} />
      <Sfx at={T.take + 1.2} src="sfx/accent_small.wav" vol={0.22} />
      <Sfx at={T.sum} src="sfx/whoosh.wav" vol={0.2} />
    </AbsoluteFill>
  );
};

const Sfx: React.FC<{at: number; src: string; vol: number}> = ({at, src, vol}) => (
  <Sequence from={Math.round(at * 60)} durationInFrames={180} layout="none">
    <Audio src={staticFile(src)} volume={vol} />
  </Sequence>
);

