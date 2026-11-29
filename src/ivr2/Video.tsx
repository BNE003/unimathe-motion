// VR-V2 „Eine Ebene, zwei Beschreibungen“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {V3} from '../ds/canvas3d/camera';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {FONT, useTexFonts} from '../ds/fonts';
import {clamp, easeIn, life, prog, useT} from '../ds/motion';
import {BrandSurface, Stage} from '../ds/surfaces';
import {FlyIn, Tex, useAnchors} from '../ds/tex';
import {MATH, SAFE, TEXT, TYPE} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway, Title} from '../ds/type';
import {OFF, OFF_HEIGHT_E} from './math';
import {camAt, drawScene, ORIGIN, U_TOP, walkAlpha, walkPos} from './scene';
import {CLIPS, OUTRO, T, TAKE, VOICE, VOICE_READY} from './timeline';
import {axisTips} from './world';

const X = SAFE;
const sec = (s: number) => Math.round(s * 60);

/* ---------- Formeln ---------- */
const F = {
  E: String.raw`E:\ \k{z}{z = x + y}`,
  c12: String.raw`(1,\,2):\ \ z = 1 + 2 = 3`,
  c1m: String.raw`(1,\,-1):\ \ z = 1 - 1 = 0`,
  neg: String.raw`x + y < 0:\ \ z < 0`,
  b1: String.raw`\cS{b_1} = (1,\,0,\,1)`,
  b2: String.raw`\cK{b_2} = (0,\,1,\,1)`,
  comb: String.raw`a\,\cS{b_1} + b\,\cK{b_2}`,
  Z: String.raw`a,\ b \in \mathbb{Z}`,
  R: String.raw`a,\ b \in \mathbb{R}`,
  span: String.raw`\operatorname{span}(\cS{b_1},\,\cK{b_2})`,
  walk: String.raw`1\cdot\cS{b_1} + 2\cdot\cK{b_2} = \cM{(1,\,2,\,3)}`,
  gen: String.raw`a\cS{\begin{pmatrix}1\\0\\1\end{pmatrix}} + b\cK{\begin{pmatrix}0\\1\\1\end{pmatrix}} = \begin{pmatrix}\k{ea}{a}\\\k{eb}{b}\\\k{es}{a+b}\end{pmatrix}`,
  off: String.raw`\k{ab}{a = 1,\ b = 1} \k{imp}{\ \Rightarrow\ z = 2} \k{ne}{\neq 1}`,
  G: String.raw`G:\ z = x + y - 1`,
  zero: String.raw`0\cdot\cS{b_1} + 0\cdot\cK{b_2} = 0 \notin G`,
  final: String.raw`E = \{\, z = x + y \,\} \k{eq}{=} \operatorname{span}(\cS{b_1},\,\cK{b_2})`,
};

/* ---------- Titel ---------- */
const TitleLayer: React.FC<{t: number}> = ({t}) => {
  const out = prog(t, T.reveal - 0.5, 0.5, easeIn);
  const hole = Math.max(0, 2600 * prog(t, T.reveal, 1.4));
  const mask = hole > 0 ? `radial-gradient(circle at ${ORIGIN[0]}px ${ORIGIN[1]}px, transparent ${hole}px, black ${hole + 1}px)` : undefined;
  return (
    <AbsoluteFill style={{WebkitMaskImage: mask, maskImage: mask}}>
      <BrandSurface grid={{origin: ORIGIN, step: U_TOP}}>
        <div style={{opacity: 1 - out, transform: `translateY(${-24 * out}px)`}}>
          <Kicker x={X} y={300} p={prog(t, T.kick, 0.6)} onBrand>
            Vektorräume · Kapitel 5
          </Kicker>
          <Title x={X - 6} y={360} size={120} p={prog(t, T.title, 0.8)} color={TEXT.onBrand}>
            Eine Ebene,
            <br />
            zwei Beschreibungen
          </Title>
          <Lead x={X} y={640} size={46} p={prog(t, T.lead, 0.7)} color={TEXT.onBrand} width={1100} style={{fontWeight: 600}}>
            Gleichung und Spann, <Marker p={prog(t, T.mark, 0.7)}>im Raum gesehen.</Marker>
          </Lead>
        </div>
      </BrandSurface>
    </AbsoluteFill>
  );
};

/* ---------- Schluss ---------- */
const OutroLayer: React.FC<{t: number}> = ({t}) => {
  const r = 2600 * prog(t, OUTRO, 1.3);
  return (
    <AbsoluteFill style={{clipPath: `circle(${r}px at ${ORIGIN[0]}px ${ORIGIN[1]}px)`}}>
      <BrandSurface grid={{origin: ORIGIN, step: U_TOP}}>
        <Kicker x={X} y={420} p={prog(t, OUTRO + 0.6, 0.6)} onBrand>
          Weiter in der Lektion
        </Kicker>
        <Title x={X - 4} y={480} size={TYPE.h1} p={prog(t, OUTRO + 0.8, 0.7)} color={TEXT.onBrand}>
          Der Beweis in zwei Richtungen
        </Title>
      </BrandSurface>
    </AbsoluteFill>
  );
};

/* ---------- Video ---------- */
export const VideoIVR2: React.FC = () => {
  useTexFonts();
  const t = useT();
  const cam = camAt(t);
  const P = (p: V3) => cam.p(p);
  const anchors = useAnchors();

  const label = (tex: string, at: [number, number], op: number, size = 46, dx = 0, dy = 0) =>
    op > 0.005 && <Tex tex={tex} x={at[0] + dx} y={at[1] + dy} align={0.5} valign={0.5} size={size} opacity={op} />;

  /* Abschnitte (links) */
  const s12 = life(t, T.gleichung, T.zweite, 0.6, 0.6);
  const s3 = life(t, T.b1, T.warum, 0.6, 0.6);
  const s4 = life(t, T.step1, T.p111 - 0.3, 0.6, 0.6);
  const s56 = life(t, T.p111, T.s7 - 0.2, 0.6, 0.6);
  const s7 = life(t, T.s7 + 0.2, OUTRO + 0.6, 0.6, 0.4);

  /* Achsenbeschriftung */
  const tips = axisTips();
  const axA = prog(t, T.tilt + 1.2, 1) * (1 - 0.5 * prog(t, T.warum, 1));
  const zA = prog(t, T.zAxis + 0.8, 0.6) * (1 - 0.5 * prog(t, T.warum, 1));

  /* S4: Bodenkoordinaten fliegen in die Formel */
  const wp = walkPos(t);
  const wa = walkAlpha(t);
  const height = wp[2];
  const shadowLab = P([1, 2, 0]);
  const lab12 = life(t, T.bei12, T.p111 - 0.2, 0.5, 0.4);
  const toAB = prog(t, T.koeff, 0.5);
  const flyA = clamp((t - (T.bodenk - 0.2)) / 1.2);
  const flyB = clamp((t - (T.bodenk + 0.25)) / 1.2);

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 420]} />
      <Canvas3D t={t} draw={drawScene} />

      {/* Achsen */}
      {label('x', P(tips.x), axA, 44)}
      {label('y', P(tips.y), axA, 44)}
      {label('z', P(tips.z), zA, 44)}

      {/* Kapitelzeile */}
      <Kicker x={X} y={120} p={s12}>Beschreibung 1 · Gleichung</Kicker>
      <Kicker x={X} y={120} p={life(t, T.zweite, T.warum, 0.6, 0.5)}>Beschreibung 2 · Spann</Kicker>
      <Kicker x={X} y={120} p={life(t, T.warum, T.p111 - 0.3, 0.6, 0.5)}>Warum dieselbe Fläche?</Kicker>
      <Kicker x={X} y={120} p={life(t, T.p111, T.s7 - 0.2, 0.6, 0.5)}>Zwei Prüfsteine</Kicker>
      <Kicker x={X} y={120} p={s7}>Zwei Beschreibungen</Kicker>

      {/* E: z = x + y bleibt oben stehen (S1–S6) */}
      <Tex
        tex={F.E}
        x={X}
        y={225}
        size={64}
        opacity={life(t, T.zxy, T.s7 - 0.2, 0.7, 0.5)}
        rings={{z: {p: life(t, T.verlangt, T.verlangt + 2.6, 0.5, 0.5), color: MATH.mint.base}}}
      />

      {/* S2: Höhenregel an Beispielen */}
      <Tex tex={F.c12} x={X} y={370} size={60} opacity={s12 * prog(t, T.c12h, 0.6)} />
      <Tex tex={F.c1m} x={X} y={480} size={60} opacity={s12 * prog(t, T.c1mh, 0.6)} />
      <Tex tex={F.neg} x={X} y={590} size={60} opacity={s12 * prog(t, T.neg + 0.4, 0.6)} />
      <Lead x={X} y={690} size={38} width={760} p={s12 * prog(t, T.ursprung, 0.7)}>
        Über <span style={{fontFamily: FONT.mono}}>(0, 0)</span> ist die Höhe 0: E geht durch den Ursprung.
      </Lead>
      {label(String.raw`(1,\,2)`, P([1, 2, 0]), life(t, T.c12, T.neg, 0.5, 0.5), 38, 0, 34)}
      {label('3', P([1, 2, 3]), life(t, T.c12h, T.spitzen, 0.5, 0.5), 50, 36, -18)}
      {label(String.raw`(1,\,-1)`, P([1, -1, 0]), life(t, T.c1m, T.neg + 0.8, 0.5, 0.5), 38, 0, 38)}

      {/* S3: zwei Pfeile, Gitter, Spann */}
      <Tex tex={F.b1} x={X} y={250 + 120} size={60} opacity={s3 * prog(t, T.b1e, 0.6)} />
      <Tex tex={F.b2} x={X} y={250 + 230} size={60} opacity={s3 * prog(t, T.b2e, 0.6)} />
      <Tex tex={F.comb} x={X} y={250 + 360} size={64} opacity={s3 * prog(t, T.skal, 0.6)} />
      <Tex tex={F.Z} x={X + 470} y={250 + 360} size={54} color={TEXT.secondary} opacity={s3 * life(t, T.gitter, T.reell + 0.2, 0.6, 0.3)} />
      <Tex tex={F.R} x={X + 470} y={250 + 360} size={54} color={TEXT.secondary} opacity={s3 * prog(t, T.reell + 0.3, 0.5)} />
      <Tex tex={F.span} x={X} y={250 + 480} size={64} opacity={s3 * prog(t, T.spann, 0.6)} />
      <Lead x={X} y={250 + 570} size={38} width={760} p={s3 * prog(t, T.deckungJetzt, 0.7)}>
        Die Fläche liegt genau auf <span style={{fontFamily: 'KaTeX_Math', fontStyle: 'italic'}}>E</span>.
      </Lead>
      {label(String.raw`\cS{b_1}`, P([1.15, -0.15, 1.25]), life(t, T.b1 + 0.6, T.schatten, 0.5, 0.6), 48, 18, 0)}
      {label(String.raw`\cK{b_2}`, P([-0.15, 1.15, 1.25]), life(t, T.b2 + 0.6, T.schatten, 0.5, 0.6), 48, -18, 0)}

      {/* S4: Schatten, Weg und Formel */}
      <Lead x={X} y={330} size={38} width={780} p={s4 * prog(t, T.step1x, 0.6)}>
        <span style={{color: MATH.sky.base, fontWeight: 700}}>+ b₁</span>: Schatten 1 in x-Richtung, Höhe + 1
      </Lead>
      <Lead x={X} y={400} size={38} width={780} p={s4 * prog(t, T.step2y, 0.6)}>
        <span style={{color: MATH.coral.base, fontWeight: 700}}>+ b₂</span>: Schatten 1 in y-Richtung, Höhe + 1
      </Lead>
      <Tex tex={F.walk} x={X} y={530} size={60} opacity={s4 * prog(t, T.hoehe3, 0.6)} />
      <Tex
        tex={F.gen}
        x={X}
        y={770}
        size={58}
        opacity={s4 * prog(t, T.koeff, 0.6)}
        keys={{ea: {opacity: flyA >= 1 ? 1 : 0}, eb: {opacity: flyB >= 1 ? 1 : 0}, es: {opacity: prog(t, T.summe, 0.6)}}}
        rings={{es: {p: life(t, T.summe + 0.3, T.p111 - 0.4, 0.5, 0.4), color: MATH.mint.base}}}
        onRects={anchors.reg('gen')}
      />
      {wa > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: P(wp)[0] + 26,
            top: P(wp)[1] - 62,
            fontFamily: FONT.mono,
            fontSize: 30,
            color: TEXT.primary,
            opacity: wa * prog(t, T.step1, 0.5),
            whiteSpace: 'nowrap',
          }}
        >
          Höhe {Math.round(height * 10) / 10 === Math.round(height) ? Math.round(height) : height.toFixed(1)}
        </div>
      )}
      {label(String.raw`(1,\,2)`, shadowLab, lab12 * (1 - toAB), 40, 0, 40)}
      <Tex
        tex={String.raw`(\k{la}{a},\,\k{lb}{b})`}
        x={shadowLab[0]}
        y={shadowLab[1] + 40}
        align={0.5}
        size={40}
        opacity={lab12 * toAB}
        keys={{la: {opacity: flyA > 0 ? 0.35 : 1}, lb: {opacity: flyB > 0 ? 0.35 : 1}}}
        onRects={anchors.reg('lab')}
      />
      <FlyIn tex="a" from={anchors.at('lab', 'la') ?? [0, 0]} to={anchors.at('gen', 'ea')} p={flyA} size={40} toSize={58} glow={MATH.chalk.glow} />
      <FlyIn tex="b" from={anchors.at('lab', 'lb') ?? [0, 0]} to={anchors.at('gen', 'eb')} p={flyB} size={40} toSize={58} glow={MATH.chalk.glow} />

      {/* S5: (1, 1, 1) */}
      <Tex
        tex={F.off}
        x={X}
        y={370}
        size={60}
        opacity={s56}
        keys={{ab: {opacity: prog(t, T.beide1, 0.6)}, imp: {opacity: prog(t, T.hoehe2, 0.6)}, ne: {opacity: prog(t, T.einheit, 0.6)}}}
      />
      <Lead x={X} y={460} size={38} width={780} p={life(t, T.anderes, T.senken, 0.7, 0.5)}>
        Der Schatten legt die Koeffizienten fest.
      </Lead>
      {label(String.raw`(1,\,1,\,1)`, P(OFF), life(t, T.p111, T.s7, 0.5, 0.6), 40, 118, 26)}
      {label(String.raw`(1,\,1)`, P([OFF[0], OFF[1], 0]), life(t, T.sch11, T.senken, 0.5, 0.5), 38, 0, 38)}
      {label('2', P([1, 1, OFF_HEIGHT_E]), life(t, T.hoehe2 + 0.8, T.senken, 0.5, 0.5), 46, 34, -16)}
      {label('1', P([1, 1, (OFF[2] + OFF_HEIGHT_E) / 2]), life(t, T.einheit + 0.6, T.senken, 0.5, 0.5), 44, -40, 0)}

      {/* S6: G */}
      <Tex tex={F.G} x={X} y={600} size={60} opacity={s56 * prog(t, T.gEntsteht, 0.6)} />
      <Tex tex={F.zero} x={X} y={720} size={60} opacity={s56 * prog(t, T.nullMal, 0.6)} />
      <Lead x={X} y={810} size={38} width={780} p={s56 * prog(t, T.jederSpann, 0.7)}>
        Jeder Spann enthält den Ursprung.
      </Lead>
      {label(String.raw`\cN{G}`, P([2, -2, -1]), life(t, T.gEntsteht, T.s7, 0.5, 0.6), 50, 34, 0)}
      {label(String.raw`0`, P([0, 0, 0]), life(t, T.ursprungNicht, T.s7, 0.5, 0.6), 44, -40, -26)}

      {/* S7: Zusammenfassung */}
      <SummaryRow t={t} at={T.prueft} y={300} name="Gleichung" tex={String.raw`z = x + y`} verb="prüft" fade={s7} />
      <SummaryRow t={t} at={T.baut} y={420} name="Spann" tex={String.raw`\operatorname{span}(\cS{b_1},\,\cK{b_2})`} verb="baut" fade={s7} />
      <Tex tex={F.final} x={X} y={580} size={56} opacity={s7 * prog(t, T.dieselbe, 0.7)} marks={{eq: prog(t, T.beweis - 0.3, 0.7)}} />
      <Takeaway x={X} y={680} width={800} size={42} p={clamp((t - TAKE) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Die Gleichung prüft, der Spann baut. Beide beschreiben dieselbe Ebene.
      </Takeaway>

      {t < T.reveal + 1.5 && <TitleLayer t={t} />}
      {t >= OUTRO && <OutroLayer t={t} />}

      {/* Ton: Stimme in Stücken (Denkpausen dazwischen), sehr dezente Effekte */}
      {VOICE_READY &&
        CLIPS.map((c) => (
          <Sequence key={`v${c.i}`} from={sec(c.at)} durationInFrames={Math.max(1, sec(c.to - c.from))} layout="none">
            <Audio src={staticFile(VOICE)} trimBefore={sec(c.from)} trimAfter={sec(c.to)} />
          </Sequence>
        ))}
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.deckungJetzt + 0.4} src="sfx/accent_small.wav" vol={0.12} />
      <Sfx at={T.bodenk + 0.9} src="sfx/tick.wav" vol={0.12} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};

const SummaryRow: React.FC<{t: number; at: number; y: number; name: string; tex: string; verb: string; fade: number}> = ({t, at, y, name, tex, verb, fade}) => {
  const p = prog(t, at, 0.7) * fade;
  return (
    <div style={{position: 'absolute', left: X, top: y, display: 'flex', alignItems: 'center', gap: 28, opacity: p, transform: `translateX(${(1 - p) * 20}px)`}}>
      <span style={{fontFamily: FONT.mono, fontSize: 30, letterSpacing: '0.08em', textTransform: 'uppercase', color: TEXT.secondary, width: 230}}>{name}</span>
      <span style={{position: 'relative', height: 70, width: 380}}>
        <Tex tex={tex} x={0} y={35} size={60} />
      </span>
      <span style={{fontFamily: FONT.display, fontWeight: 700, fontSize: 44, color: TEXT.primary}}>{verb}</span>
    </div>
  );
};

const Sfx: React.FC<{at: number; src: string; vol: number}> = ({at, src, vol}) => (
  <Sequence from={Math.round(at * 60)} durationInFrames={180} layout="none">
    <Audio src={staticFile(src)} volume={vol} />
  </Sequence>
);
