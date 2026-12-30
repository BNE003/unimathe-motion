// VA-V1 „Die Wolke an der Wand“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {V3} from '../ds/canvas3d/camera';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {FONT, useTexFonts} from '../ds/fonts';
import {clamp, easeIn, life, prog, useT} from '../ds/motion';
import {BrandSurface, Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {MATH, SAFE, TEXT, TYPE} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway, Title} from '../ds/type';
import {A0, B0} from './math';
import {camAt, colorAt, cssColor, drawPhoto, drawScene, maskAt, nearAt, ORIGIN, P3} from './scene';
import {CLIPS, OUTRO, T, TOTAL, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const Y1 = 700;
const Y2 = 800;
const Y3 = 910;
const sec = (s: number) => Math.round(s * 60);
const vec = (c: V3) => `(${c.map((v) => String(Math.round(v)).replace('-', '-')).join(',\\,')})`;

const TitleLayer: React.FC<{t: number}> = ({t}) => {
  const out = prog(t, T.reveal - 0.5, 0.5, easeIn);
  const hole = Math.max(0, 2600 * prog(t, T.reveal, 1.4));
  const mask = hole > 0 ? `radial-gradient(circle at ${ORIGIN[0]}px ${ORIGIN[1]}px, transparent ${hole}px, black ${hole + 1}px)` : undefined;
  return (
    <AbsoluteFill style={{WebkitMaskImage: mask, maskImage: mask}}>
      <BrandSurface grid={{origin: ORIGIN, step: 90}}>
        <div style={{opacity: 1 - out, transform: `translateY(${-24 * out}px)`}}>
          <Kicker x={X} y={330} p={prog(t, T.kick, 0.6)} onBrand>
            Vektoren &amp; Vektorräume
          </Kicker>
          <Title x={X - 6} y={390} size={130} p={prog(t, T.title, 0.8)} color={TEXT.onBrand}>
            Die Wolke an der Wand
          </Title>
          <Lead x={X} y={560} size={46} p={prog(t, T.lead, 0.7)} color={TEXT.onBrand} width={1300} style={{fontWeight: 600}}>
            Zwei Filter nacheinander: Findet jede Farbe <Marker p={prog(t, T.mark, 0.7)}>zurück?</Marker>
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
      <BrandSurface grid={{origin: ORIGIN, step: 90}}>
        <Kicker x={X} y={420} p={prog(t, OUTRO + 0.6, 0.6)} onBrand>
          Weiter in der Lektion
        </Kicker>
        <Title x={X - 4} y={480} size={TYPE.h1} p={prog(t, OUTRO + 0.8, 0.7)} color={TEXT.onBrand}>
          Die Antwort zum Filter
        </Title>
      </BrandSurface>
    </AbsoluteFill>
  );
};

const Swatch: React.FC<{x: number; y: number; c: V3; o: number; s?: number}> = ({x, y, c, o, s = 58}) =>
  o > 0.005 ? <div style={{position: 'absolute', left: x, top: y - s / 2, width: s, height: s, borderRadius: 12, background: cssColor(c), border: '3px solid rgba(255,255,255,0.75)', boxSizing: 'border-box', opacity: o}} /> : null;

export const Ring: React.FC<{x: number; y: number; p: number; o: number; r?: number}> = ({x, y, p, o, r = 34}) => (
  <svg width={2 * r + 12} height={2 * r + 12} style={{position: 'absolute', left: x, top: y, opacity: o}}>
    <circle cx={r + 6} cy={r + 6} r={r} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth={6} />
    <circle cx={r + 6} cy={r + 6} r={r} fill="none" stroke={MATH.yellow.base} strokeWidth={6} strokeLinecap="round" strokeDasharray={2 * Math.PI * r} strokeDashoffset={2 * Math.PI * r * (1 - p)} transform={`rotate(-90 ${r + 6} ${r + 6})`} />
  </svg>
);

export const VideoIVA1: React.FC = () => {
  useTexFonts();
  const t = useT();
  const cam = camAt(t);
  const P = (p: V3) => cam.p(p);
  const label = (tex: string, at: [number, number], op: number, size = 40, dx = 0, dy = 0) =>
    op > 0.005 && <Tex tex={tex} x={at[0] + dx} y={at[1] + dy} align={0.5} valign={0.5} size={size} opacity={op} />;
  const name = (s: string, at: [number, number], op: number, color: string, dx = 0, dy = 0) =>
    op > 0.005 && (
      <div style={{position: 'absolute', left: at[0] + dx, top: at[1] + dy, transform: 'translate(-50%,-50%)', fontFamily: FONT.body, fontWeight: 600, fontSize: 34, whiteSpace: 'nowrap', color, opacity: op}}>{s}</div>
    );

  // Achsennamen nur in der ganzen Ansicht, nicht in den Nahaufnahmen
  const near = nearAt(t);
  const wide = 1 - near;
  const m = maskAt(t);
  const mask = m > 0 ? `linear-gradient(90deg, rgba(0,0,0,${1 - m}) 930px, black 1090px)` : undefined;
  const g = prog(t, T.wuerfel - 0.4, 1.0);
  const gA = P([0, 4, 0]);
  const gB = P([4, 2.2, 0]);
  const cubeL = wide * (1 - prog(t, T.waende - 0.2, 0.5));
  const openL = prog(t, T.waende + 1.4, 0.6) * (1 - prog(t, OUTRO, 0.4));

  const s1 = life(t, T.drei - 0.4, T.filter, 0.6, 0.5);
  const s2 = life(t, T.filter + 0.5, T.schau - 0.1, 0.6, 0.4);
  const s3 = life(t, T.schau + 0.3, T.nun - 0.1, 0.6, 0.4);
  const sq = life(t, T.nun + 0.4, T.nein + 0.3, 0.5, 0.3);
  const s4 = life(t, T.nein + 0.5, T.plus - 0.1, 0.6, 0.4);
  const s5 = life(t, T.plus, T.weg, 0.5, 0.4);
  const s6 = life(t, T.hinaus, T.klein - 0.1, 0.6, 0.4);
  const now = colorAt(A0, t);

  const row = (y: number, c: V3, cur: V3, o: number, curO = 1) => (
    <>
      <Swatch x={X} y={y} c={c} o={o} />
      <Tex tex={vec(c)} x={X + 74} y={y} size={44} opacity={o} />
      <Tex tex={String.raw`\to`} x={X + 402} y={y} size={44} opacity={o * curO} />
      <Swatch x={X + 468} y={y} c={cur} o={o * curO} />
      <Tex tex={`\\cK{${vec(cur)}}`} x={X + 542} y={y} size={44} opacity={o * curO} />
    </>
  );

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 440]} />
      <Canvas3D t={t} draw={drawPhoto} />
      <Canvas3D t={t} draw={drawScene} style={{WebkitMaskImage: mask, maskImage: mask}} />

      <Kicker x={X} y={120} p={life(t, T.reveal + 0.7, T.filter, 0.6, 0.5)}>Ein Foto</Kicker>
      <Kicker x={X} y={120} p={life(t, T.filter + 0.4, T.nun, 0.6, 0.5)}>Filter „wärmer“</Kicker>
      <Kicker x={X} y={120} p={life(t, T.nun + 0.4, T.weg, 0.6, 0.5)}>Und wieder zurück</Kicker>
      <Kicker x={X} y={120} p={life(t, T.weg + 0.5, T.klein, 0.6, 0.5)}>Ohne Wände</Kicker>
      <Kicker x={X} y={120} p={life(t, T.klein + 0.4, OUTRO + 0.4, 0.6, 0.4)}>Der ganze Raum</Kicker>

      {/* Achsen am Würfel */}
      {name('Rot', P([2, 0, 0]), cubeL * prog(t, T.rot, 0.5), MATH.coral.base, -14, 44)}
      {name('Grün', [gA[0] + (gB[0] - gA[0]) * g, gA[1] + (gB[1] - gA[1]) * g], cubeL * prog(t, T.gruen, 0.5), MATH.mint.base, 40, -34 + 78 * g)}
      {name('Blau', P([0, 0, 2]), cubeL * prog(t, T.blau, 0.5), MATH.sky.base, -62, 0)}
      {label('0', P([0, 0, 0]), cubeL * prog(t, T.kanten + 0.4, 0.5), 38, -24, 26)}
      {label(String.raw`\cK{255}`, P([4, 0, 0]), cubeL * prog(t, T.kanten + 0.9, 0.5), 38, -6, 40)}
      {label(String.raw`\cM{255}`, P([4, 4, 0]), cubeL * prog(t, T.kanten + 1.1, 0.5), 38, 48, 16)}
      {label(String.raw`\cS{255}`, P([0, 0, 4]), cubeL * prog(t, T.kanten + 1.3, 0.5), 38, -50, -8)}
      {/* Wände in der Nahaufnahme */}
      {name('Rot = 255', P([4, 3.0, 0.62]), near * life(t, T.kante - 0.3, T.schau, 0.5, 0.4), MATH.coral.base, 60, 0)}
      {name('Blau = 0', P([3.35, 2.6, 0]), near * life(t, T.kante, T.schau, 0.5, 0.4), MATH.coral.base, -170, 40)}
      {/* offener Raum */}
      {name('Rot', P([7.4, 0, 0]), openL, MATH.coral.base, 0, 36)}
      {name('Grün', P([0, 7.4, 0]), openL * prog(t, T.klein + 2, 1), MATH.mint.base, 10, -30)}
      {name('Blau', P([0, 0, 7.4]), openL * prog(t, T.klein + 2, 1), MATH.sky.base, -60, 0)}

      {/* S1: eine Farbe, drei Zahlen */}
      <Swatch x={X} y={Y1} c={A0} o={s1} s={74} />
      <Tex
        tex={String.raw`\k{o}{(}\k{r}{\cK{240}}\k{c1}{,\,}\k{g}{\cM{200}}\k{c2}{,\,}\k{b}{\cS{30}}\k{z}{)}`}
        x={X + 104}
        y={Y1}
        size={68}
        opacity={s1}
        keys={{r: {opacity: prog(t, T.rot, 0.4)}, g: {opacity: prog(t, T.gruen, 0.4)}, b: {opacity: prog(t, T.blau, 0.4)}}}
      />
      <Lead x={X} y={Y2 - 26} size={38} width={760} p={s1 * prog(t, T.punkt, 0.6)}>
        Drei Zahlen, ein Punkt im Raum.
      </Lead>

      {/* S2: der Filter */}
      <Tex tex={String.raw`\cY{v = (40,\,10,\,-40)}`} x={X} y={Y1} size={68} opacity={s2 * prog(t, T.vektor - 0.3, 0.5)} />
      <Lead x={X} y={Y2 - 26} size={38} width={760} p={s2 * prog(t, T.schiebt, 0.6)}>
        Jede Farbe bekommt denselben Vektor.
      </Lead>
      {label(String.raw`\cY{v}`, P([2.4, 0, 4.7]), life(t, T.vektor, T.stoesst - 0.2, 0.5, 0.4) + life(t, T.hinaus, T.zurueck - 0.2, 0.5, 0.4), 50, 30, -46)}
      {label(String.raw`\cY{-v}`, P([2.4, 0, 4.7]), life(t, T.nun + 1.2, T.bleibt - 0.3, 0.5, 0.4) + life(t, T.zurueck + 0.4, T.klein, 0.5, 0.4), 50, 40, -46)}

      {/* S3: zwei Gelbtöne, ein Punkt */}
      {row(Y1, A0, [255, 210, 0], s3, prog(t, T.jetztLiegen - 0.2, 0.5))}
      {row(Y2, B0, [255, 210, 0], s3 * prog(t, T.schau + 0.7, 0.4), prog(t, T.jetztLiegen, 0.5))}

      {/* Mitdenken */}
      <Lead x={X} y={Y1 - 40} size={42} width={820} p={sq * prog(t, T.frage - 0.2, 0.5)} color={TEXT.primary} style={{fontWeight: 600}}>
        Wird die Blume wieder, wie sie war?
      </Lead>
      <Ring x={X} y={Y2 - 10} p={clamp((t - T.frageEnd - 0.3) / 3)} o={sq * prog(t, T.frageEnd, 0.4)} />

      {/* S4: zurück, aber zusammengedrückt */}
      {row(Y1, A0, now, s4)}
      {row(Y2, B0, colorAt(B0, t), s4)}
      <Lead x={X} y={Y3 - 26} size={38} width={780} p={s4 * prog(t, T.zwei + 0.4, 0.6)}>
        Zusammengefallen bleibt zusammengefallen.
      </Lead>

      {/* S5: warum */}
      <Tex tex={String.raw`240 + 40 = 280 \;\to\; \cK{255}`} x={X} y={Y1} size={60} opacity={s5 * prog(t, T.plus, 0.5)} />
      <Tex tex={String.raw`\cK{255} - 40 = \cK{215} \;\neq\; 240`} x={X} y={Y2} size={60} opacity={s5 * prog(t, T.weil, 0.5)} />
      <Tex tex={String.raw`(c + v) - v \;\neq\; c + (v - v)`} x={X} y={Y3} size={60} opacity={s5 * prog(t, T.assoz, 0.5)} />

      {/* S6: ohne Wände */}
      <Tex tex={String.raw`(240,\,200,\,30) \cY{\,+\, v}`} x={X} y={Y1} size={60} opacity={s6 * prog(t, T.hinaus + 0.2, 0.5)} />
      <Tex tex={String.raw`=\,(\cK{280},\,\cM{210},\,\cS{-10})`} x={X} y={Y2} size={60} opacity={s6 * prog(t, T.rot280, 0.5)} />
      <Tex tex={String.raw`\cY{-\,v}\;\to\; \cM{(240,\,200,\,30)}`} x={X} y={Y3} size={60} opacity={s6 * prog(t, T.zurueck + 0.5, 0.5)} />
      {label(String.raw`(280,\,210,\,-10)`, P(P3([280, 210, -10])), life(t, T.rot280 + 0.2, T.zurueck, 0.5, 0.4), 40, 70, 150)}

      {/* S7 */}
      <Takeaway x={X} y={660} width={780} size={42} p={clamp((t - T.raum + 0.2) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        <Marker p={prog(t, T.raum + 0.6, 0.7)}>ℝ³ hat keine Wände.</Marker>
        <span style={{opacity: prog(t, T.rechne, 0.6)}}> Rechne dort und schneide erst beim Anschauen ab.</span>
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
      <Sfx at={T.jetztLiegen} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.sitzt + 0.3} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
      {void TOTAL}
    </AbsoluteFill>
  );
};

const Sfx: React.FC<{at: number; src: string; vol: number}> = ({at, src, vol}) => (
  <Sequence from={Math.round(at * 60)} durationInFrames={180} layout="none">
    <Audio src={staticFile(src)} volume={vol} />
  </Sequence>
);
