// VR-V4 „Wo sich Ebenen treffen“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {E0, EZ, VV, W0} from './math';
import {camAt, drawScene, glideT, ORIGIN, phiAt, s3A, U_TOP} from './scene';
import {CLIPS, OUTRO, T, TAKE, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const sec = (s: number) => Math.round(s * 60);

const F = {
  E: String.raw`E:\ z = x + y`,
  W: String.raw`W:\ z = 0`,
  Z: String.raw`\cL{Z} = \operatorname{span}\big((0,\,0,\,1)\big)`,
  both: String.raw`z = 0\ \wedge\ z = x + y \;\Rightarrow\; x + y = 0`,
  cap: String.raw`E \cap W = \operatorname{span}\big(\cY{(1,\,-1,\,0)}\big)`,
  v: String.raw`\cM{v} = \cM{(1,\,2,\,5)}`,
  dec: String.raw`\cM{(1,\,2,\,5)} = \cS{(1,\,4,\,5)} + \cW{(0,\,-2,\,0)}`,
  sum: String.raw`E + W = \mathbb{R}^3`,
  eT: String.raw`\cS{(1+t,\ 4-t,\ 5)} \in E`,
  wT: String.raw`\cW{(-t,\ -2+t,\ 0)} \in W`,
  r3: String.raw`\dim \mathbb{R}^3 = 3`,
  four: String.raw`2 + 2 = 4`,
  dim: String.raw`\dim(E + W) = \k{a}{\cS{2}} + \k{b}{\cW{2}} - \k{c}{\cY{1}} \k{r}{\;=\; 3}`,
  dimU: String.raw`\dim(U + W) = 3`,
  capU: String.raw`\dim(U \cap W) = 2 + 2 - 3 = 1`,
  capZ: String.raw`E \cap \cL{Z} = \{0\}`,
  decZ: String.raw`\cM{(1,\,2,\,5)} = \cS{(1,\,2,\,3)} + \cL{(0,\,0,\,2)}`,
  direct: String.raw`\mathbb{R}^3 = E \oplus \cL{Z}`,
  dimZ: String.raw`\dim = 2 + 1 - 0 = 3`,
};

const TitleLayer: React.FC<{t: number}> = ({t}) => {
  const out = prog(t, T.reveal - 0.5, 0.5, easeIn);
  const hole = Math.max(0, 2600 * prog(t, T.reveal, 1.4));
  const mask = hole > 0 ? `radial-gradient(circle at ${ORIGIN[0]}px ${ORIGIN[1]}px, transparent ${hole}px, black ${hole + 1}px)` : undefined;
  return (
    <AbsoluteFill style={{WebkitMaskImage: mask, maskImage: mask}}>
      <BrandSurface grid={{origin: ORIGIN, step: U_TOP}}>
        <div style={{opacity: 1 - out, transform: `translateY(${-24 * out}px)`}}>
          <Kicker x={X} y={330} p={prog(t, T.kick, 0.6)} onBrand>
            Vektorräume · Kapitel 9
          </Kicker>
          <Title x={X - 6} y={390} size={130} p={prog(t, T.title, 0.8)} color={TEXT.onBrand}>
            Wo sich Ebenen treffen
          </Title>
          <Lead x={X} y={560} size={46} p={prog(t, T.lead, 0.7)} color={TEXT.onBrand} width={1200} style={{fontWeight: 600}}>
            Schnitt, Summe und <Marker p={prog(t, T.mark, 0.7)}>direkte Summe.</Marker>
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
          Weiter in der Lektion
        </Kicker>
        <Title x={X - 4} y={480} size={TYPE.h1} p={prog(t, OUTRO + 0.8, 0.7)} color={TEXT.onBrand}>
          Die Formeln dazu
        </Title>
      </BrandSurface>
    </AbsoluteFill>
  );
};

export const VideoIVR4: React.FC = () => {
  useTexFonts();
  const t = useT();
  const cam = camAt(t);
  const P = (p: V3) => cam.p(p);
  const anchors = useAnchors();
  const label = (tex: string, at: [number, number], op: number, size = 44, dx = 0, dy = 0) =>
    op > 0.005 && <Tex tex={tex} x={at[0] + dx} y={at[1] + dy} align={0.5} valign={0.5} size={size} opacity={op} />;

  const s12 = life(t, T.wo, T.erreicht, 0.6, 0.6);
  const s3 = life(t, T.nimm, T.eindeutig, 0.6, 0.5);
  const s4 = life(t, T.verschieben, T.zaehlen - 0.2, 0.6, 0.6);
  const s5 = life(t, T.zaehlen, T.mehr, 0.6, 0.6);
  const s6 = life(t, T.mehr, T.ersetzen, 0.6, 0.6);
  const s7 = life(t, T.ersetzen, T.s8 - 0.3, 0.6, 0.6);
  const top = life(t, T.zwei, T.s8 - 0.3, 0.7, 0.6);
  const phi = phiAt(t);

  /* FlyIn für die Dimensionsformel */
  const fa = clamp((t - T.also) / 1.1);
  const fb = clamp((t - (T.also + 0.55)) / 1.1);
  const fc = clamp((t - T.minus1) / 1.1);
  const labE = P([0.45, 0.65, 1.25]);
  const labW = P([0.75, 0.75, -0.08]);
  const labY = P([1.1, -1.1, 0.05]);
  const e = [E0[0] + glideT(t), E0[1] - glideT(t), E0[2]] as V3;

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 420]} />
      <Canvas3D t={t} draw={drawScene} />

      {/* Achsen */}
      {label('x', P([3.75, 0, 0]), prog(t, T.tilt + 1.2, 1) * (1 - prog(t, T.zaehlen, 0.8)) + prog(t, T.mehr, 1) * 0.9, 42)}
      {label('y', P([0, 3.75, 0]), prog(t, T.tilt + 1.2, 1) * (1 - prog(t, T.zaehlen, 0.8)) + prog(t, T.mehr, 1) * 0.9, 42)}
      {label(String.raw`\cL{Z}`, P([0, 0, 6.3]), life(t, T.ersetzen + 0.4, T.s8 + 2, 0.5, 0.6), 50)}

      {/* Kapitelzeile */}
      <Kicker x={X} y={120} p={s12}>Schnitt</Kicker>
      <Kicker x={X} y={120} p={s3}>Summe</Kicker>
      <Kicker x={X} y={120} p={s4}>Nicht eindeutig</Kicker>
      <Kicker x={X} y={120} p={s5}>Richtungen zählen</Kicker>
      <Kicker x={X} y={120} p={s6}>Jede Ebene durch 0</Kicker>
      <Kicker x={X} y={120} p={s7}>Direkte Summe</Kicker>
      <Kicker x={X} y={120} p={life(t, T.s8, OUTRO + 0.4, 0.6, 0.4)}>Der Schnitt entscheidet</Kicker>

      {/* Objekte oben */}
      <Tex tex={F.E} x={X} y={225} size={60} opacity={top * prog(t, T.unsereE, 0.6)} />
      <Tex tex={F.W} x={X + 560} y={225} size={60} opacity={top * prog(t, T.bodenW, 0.6) * (1 - prog(t, T.ersetzen, 0.6))} />
      <Tex tex={F.Z} x={X + 560} y={225} size={60} opacity={top * prog(t, T.ersetzen + 0.3, 0.6)} />
      {label(String.raw`W`, P([2.9, -2.7, 0]), life(t, T.bodenW, T.ersetzen, 0.5, 0.6) * (1 - s5), 48)}
      {label(String.raw`E`, P([2.4, 0.6, 3.3]), life(t, T.unsereE, T.erreicht, 0.5, 0.6), 48)}
      {label(String.raw`U`, P([2.4 * Math.cos(phi) - 0.6 * Math.sin(phi), 2.4 * Math.sin(phi) + 0.6 * Math.cos(phi), 3.0]), life(t, T.dreht - 0.4, T.s6End + 1.5, 0.5, 0.6), 48)}

      {/* S2 */}
      <Tex tex={F.both} x={X} y={360} size={60} opacity={s12 * prog(t, T.beides, 0.7)} />
      <Tex tex={F.cap} x={X} y={480} size={60} opacity={s12 * prog(t, T.schnitt, 0.7)} />
      <Lead x={X} y={560} size={38} width={780} p={s12 * prog(t, T.dim1, 0.7)}>
        Eine Gerade: Untervektorraum der Dimension 1.
      </Lead>
      {label(String.raw`\cY{(1,\,-1,\,0)}`, P([1, -1, 0]), life(t, T.punkt, T.erreicht, 0.5, 0.6), 40, 70, 30)}

      {/* S3 */}
      <Tex tex={F.v} x={X} y={360} size={60} opacity={s3 * prog(t, T.nimm, 0.6)} />
      <Tex tex={F.dec} x={X} y={480} size={60} opacity={(s3 + s4 * 0.0) * prog(t, T.alsoV, 0.7)} />
      <Tex tex={F.sum} x={X} y={600} size={60} opacity={s3 * prog(t, T.ganzer, 0.7)} />
      {label(String.raw`\cM{v}`, P(VV), s3A(t) * (1 - s5), 46, 34, -30)}
      {label(String.raw`\cS{(1,\,4,\,5)}`, P(E0), life(t, T.p145, T.verschieben, 0.5, 0.5), 38, -20, -46)}
      {label(String.raw`\cW{(0,\,-2,\,0)}`, P([(E0[0] + VV[0]) / 2, (E0[1] + VV[1]) / 2, VV[2]]), life(t, T.w020, T.verschieben, 0.5, 0.5), 38, 0, 44)}
      {void W0}

      {/* S4 */}
      <Tex tex={F.eT} x={X} y={360} size={60} opacity={s4 * prog(t, T.verschieben, 0.6)} />
      <Tex tex={F.wT} x={X} y={470} size={60} opacity={s4 * prog(t, T.passt, 0.6)} />
      <Lead x={X} y={550} size={38} width={780} p={s4 * prog(t, T.passt + 0.6, 0.7)}>
        Die Summe ist für jedes <i>t</i> wieder <span style={{color: MATH.mint.base}}>v</span>.
      </Lead>
      <Lead x={X} y={620} size={38} width={780} p={s4 * prog(t, T.gelben, 0.7)}>
        Die Linie ist parallel zur <span style={{color: MATH.yellow.base}}>Schnittgeraden</span>.
      </Lead>
      {s4 > 0 && label(String.raw`t = ${glideT(t).toFixed(1).replace('-0.0', '0.0')}`, P(e), s4 * prog(t, T.verschieben + 0.4, 0.5), 36, -70, -36)}

      {/* S5 */}
      <Tex tex={F.four} x={X} y={360} size={60} opacity={s5 * prog(t, T.vier, 0.6)} />
      <Tex tex={F.r3} x={X} y={470} size={60} opacity={s5 * prog(t, T.nurDrei, 0.6)} />
      <Tex
        tex={F.dim}
        x={X}
        y={620}
        size={64}
        opacity={s5 * prog(t, T.also - 0.3, 0.5)}
        keys={{a: {opacity: fa >= 1 ? 1 : 0}, b: {opacity: fb >= 1 ? 1 : 0}, c: {opacity: fc >= 1 ? 1 : 0}, r: {opacity: prog(t, T.minus1 + 1.1, 0.5)}}}
        onRects={anchors.reg('dim')}
      />
      <Lead x={X} y={720} size={38} width={780} p={s5 * prog(t, T.formel, 0.7)}>
        Die Dimensionsformel: Doppelt Gezähltes wird abgezogen.
      </Lead>
      {label(String.raw`\cS{2}`, labE, s5 * prog(t, T.eZwei + 0.5, 0.5) * (fa > 0 ? 0.35 : 1), 48)}
      {label(String.raw`\cW{2}`, labW, s5 * prog(t, T.wZwei + 0.5, 0.5) * (fb > 0 ? 0.35 : 1), 48)}
      {label(String.raw`\cY{1}`, labY, s5 * prog(t, T.inBeiden, 0.5) * (fc > 0 ? 0.35 : 1), 48)}
      {label(String.raw`\cS{b_1}`, P([1.12, -0.1, 1.12]), s5 * prog(t, T.eZwei + 0.3, 0.5), 40, 18)}
      {label(String.raw`\cK{b_2}`, P([-0.1, 1.12, 1.12]), s5 * prog(t, T.eZwei + 0.3, 0.5), 40, -18)}
      {label(String.raw`\cW{e_1}`, P([1.2, 0, 0]), s5 * prog(t, T.wZwei + 0.3, 0.5), 40, 12, 22)}
      {label(String.raw`\cW{e_2}`, P([0, 1.2, 0]), s5 * prog(t, T.wZwei + 0.3, 0.5), 40, -12, 22)}
      <FlyIn tex={String.raw`\cS{2}`} from={labE} to={anchors.at('dim', 'a')} p={fa} size={48} toSize={64} glow={MATH.sky.glow} />
      <FlyIn tex={String.raw`\cW{2}`} from={labW} to={anchors.at('dim', 'b')} p={fb} size={48} toSize={64} glow={MATH.chalk.glow} />
      <FlyIn tex={String.raw`\cY{1}`} from={labY} to={anchors.at('dim', 'c')} p={fc} size={48} toSize={64} glow={MATH.yellow.glow} />

      {/* S6 */}
      <Tex tex={F.dimU} x={X} y={360} size={60} opacity={s6 * prog(t, T.verschiedene, 0.6)} />
      <Tex tex={F.capU} x={X} y={470} size={60} opacity={s6 * prog(t, T.schnittDim, 0.6)} />
      <Lead x={X} y={550} size={38} width={780} p={s6 * prog(t, T.trifft, 0.7)}>
        Jede andere Ebene durch 0 trifft den Boden in einer <span style={{color: MATH.yellow.base}}>Geraden</span>.
      </Lead>

      {/* S7 */}
      <Tex tex={F.capZ} x={X} y={360} size={60} opacity={s7 * prog(t, T.nullvektor, 0.6)} />
      <Tex tex={F.decZ} x={X} y={470} size={60} opacity={s7 * prog(t, T.rest + 0.6, 0.6)} />
      <Lead x={X} y={550} size={38} width={780} p={s7 * prog(t, T.eindeutigJa, 0.7)}>
        Die Senkrechte trifft <i>E</i> genau einmal: eindeutig.
      </Lead>
      <Tex tex={F.direct} x={X} y={730} size={64} opacity={s7 * prog(t, T.r3, 0.6)} />
      <Tex tex={F.dimZ} x={X} y={840} size={60} opacity={s7 * prog(t, T.formel2, 0.6)} />
      {label(String.raw`\cS{(1,\,2,\,3)}`, P(EZ), life(t, T.p123, T.s8, 0.5, 0.6), 38, 90, 10)}
      {label(String.raw`\cL{(0,\,0,\,2)}`, P([1, 2, 4]), life(t, T.rest, T.s8, 0.5, 0.6), 38, 90, 0)}
      {label(String.raw`\cM{v}`, P(VV), life(t, T.zerlegen, T.s8 + 1, 0.5, 0.6), 46, 34, -30)}

      {/* S8 */}
      <Takeaway x={X} y={360} width={820} size={46} p={clamp((t - TAKE) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        <Marker p={prog(t, T.zweierlei, 0.7)}>Der Schnitt entscheidet:</Marker> was beim Zählen doppelt ist und ob die Zerlegung eindeutig ist.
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
      <Sfx at={T.gerade + 0.3} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.minus1 + 1.05} src="sfx/tick.wav" vol={0.12} />
      <Sfx at={T.eindeutigJa} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
      {void FONT}
    </AbsoluteFill>
  );
};

const Sfx: React.FC<{at: number; src: string; vol: number}> = ({at, src, vol}) => (
  <Sequence from={Math.round(at * 60)} durationInFrames={180} layout="none">
    <Audio src={staticFile(src)} volume={vol} />
  </Sequence>
);
