// UR-V1 „Das Leck“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {add, aOf, bOf, DIFF, height, overSum, sumOf} from './math';
import {abA, camAt, copyK, drawPipes, drawScene, flowAt, KNOT, leakAt, measA, ORIGIN, sumA} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const sec = (s: number) => Math.round(s * 60);
const num = (v: number) => {
  const r = Math.round(v * 10) / 10;
  return (Number.isInteger(r) ? String(r) : r.toFixed(1)).replace('-0', '0').replace('.', '{,}');
};
const vec = (c: V3) => `(${c.map(num).join(',\\,')})`;

const TitleLayer: React.FC<{t: number}> = ({t}) => {
  const out = prog(t, T.reveal - 0.5, 0.5, easeIn);
  const hole = Math.max(0, 2600 * prog(t, T.reveal, 1.4));
  const mask = hole > 0 ? `radial-gradient(circle at ${ORIGIN[0]}px ${ORIGIN[1]}px, transparent ${hole}px, black ${hole + 1}px)` : undefined;
  return (
    <AbsoluteFill style={{WebkitMaskImage: mask, maskImage: mask}}>
      <BrandSurface grid={{origin: ORIGIN, step: 90}}>
        <div style={{opacity: 1 - out, transform: `translateY(${-24 * out}px)`}}>
          <Kicker x={X} y={330} p={prog(t, T.kick, 0.6)} onBrand>
            Untervektorräume
          </Kicker>
          <Title x={X - 6} y={390} size={150} p={prog(t, T.title, 0.8)} color={TEXT.onBrand}>
            Das Leck
          </Title>
          <Lead x={X} y={580} size={46} p={prog(t, T.lead, 0.7)} color={TEXT.onBrand} width={1300} style={{fontWeight: 600}}>
            Was passiert, wenn eine Ebene <Marker p={prog(t, T.mark, 0.7)}>wegrutscht?</Marker>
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
          Was vom Leck übrig bleibt
        </Title>
      </BrandSurface>
    </AbsoluteFill>
  );
};

const Ring: React.FC<{x: number; y: number; p: number; o: number; r?: number}> = ({x, y, p, o, r = 34}) => (
  <svg width={2 * r + 12} height={2 * r + 12} style={{position: 'absolute', left: x, top: y, opacity: o}}>
    <circle cx={r + 6} cy={r + 6} r={r} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth={6} />
    <circle cx={r + 6} cy={r + 6} r={r} fill="none" stroke={MATH.yellow.base} strokeWidth={6} strokeLinecap="round" strokeDasharray={2 * Math.PI * r} strokeDashoffset={2 * Math.PI * r * (1 - p)} transform={`rotate(-90 ${r + 6} ${r + 6})`} />
  </svg>
);

export const VideoIUR1: React.FC = () => {
  useTexFonts();
  const t = useT();
  const cam = camAt(t);
  const P = (p: V3) => cam.p(p);
  const d = leakAt(t);
  const f = flowAt(t);
  // Angezeigte Zahlen: erst d runden, dann rechnen, sonst steht zwischendurch 4,6 + 4,6 = 9,3 da
  const one = (v: number) => Math.round(v * 10) / 10;
  const dd = one(d);
  // Beschriftungen, die beim Kameraflug nach links laufen, blenden wie das 3D-Bild aus
  const edge = (at: [number, number]) => clamp((at[0] - 1000) / 120);
  const label = (tex: string, at: [number, number], op: number, size = 42, dx = 0, dy = 0) =>
    op > 0.005 && <Tex tex={tex} x={at[0] + dx} y={at[1] + dy} align={0.5} valign={0.5} size={size} opacity={op} />;
  const name = (s: string, at: [number, number], op: number, color: string, dx = 0, dy = 0) =>
    op > 0.005 && (
      <div style={{position: 'absolute', left: at[0] + dx, top: at[1] + dy, transform: 'translate(-50%,-50%)', fontFamily: FONT.body, fontWeight: 600, fontSize: 34, whiteSpace: 'nowrap', color, opacity: op}}>{s}</div>
    );

  const pipes = prog(t, T.reveal + 0.8, 0.6) * (1 - prog(t, T.schau - 0.2, 0.5));
  const s1 = life(t, T.pfeil - 0.2, T.alle, 0.6, 0.5);
  const s2 = life(t, T.ebene, T.leck, 0.6, 0.5);
  const s3 = life(t, T.leck + 0.4, T.frage, 0.6, 0.4);
  const sq = life(t, T.frage, T.unter, 0.5, 0.4);
  const s4 = life(t, T.unter + 0.3, T.istDamit - 0.1, 0.6, 0.5);
  const s5 = life(t, T.schau, T.darum - 0.1, 0.6, 0.5);
  const s6 = life(t, T.darum, T.soEine - 0.1, 0.6, 0.4);
  const ax = prog(t, T.pfeil, 0.6) * (1 - measA(t));
  const last = 1 - prog(t, T.dicht, 0.8);
  const a = aOf(d);
  const b = bOf(d);
  const s = sumOf(d);
  const pl = overSum(d);
  const r = (k: number): V3 => [cam.r[0] * k, cam.r[1] * k, 0];
  const mid = (p: V3, q: V3): V3 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2];
  const mA = measA(t);
  const top: V3 = [6, 4, 10];

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1390, 440]} />
      <Canvas3D t={t} draw={drawScene} style={{WebkitMaskImage: 'linear-gradient(90deg, transparent 850px, black 980px)', maskImage: 'linear-gradient(90deg, transparent 850px, black 980px)'}} />
      <Canvas3D t={t} draw={drawPipes} />

      <Kicker x={X} y={110} p={life(t, T.reveal + 0.7, T.leck, 0.6, 0.5)}>Dichter Knoten</Kicker>
      <Kicker x={X} y={110} p={life(t, T.leck + 0.4, T.schau - 0.1, 0.6, 0.5)}>Knoten mit Leck</Kicker>
      <Kicker x={X} y={110} p={life(t, T.schau + 0.4, T.darum, 0.6, 0.5)}>Von Zustand zu Zustand</Kicker>
      <Kicker x={X} y={110} p={life(t, T.darum + 0.4, OUTRO + 0.4, 0.6, 0.4)}>Eine Messung genügt</Kicker>

      {/* Zahlen an den Rohren */}
      <Tex tex={`x = ${num(f.x)}`} x={300} y={205} align={0} size={54} opacity={pipes * prog(t, T.zweiL, 0.4)} />
      <Tex tex={`y = ${num(f.y)}`} x={300} y={500} align={0} size={54} opacity={pipes * prog(t, T.dreiL, 0.4)} />
      <Tex tex={`z = ${num(one(f.x) + one(f.y) - dd)}`} x={600} y={272} align={0} size={54} opacity={pipes * prog(t, T.fuenf, 0.4)} />
      <Tex tex={`\\cK{d = ${num(dd)}}`} x={KNOT[0] + 60} y={470} align={0} size={54} opacity={pipes * prog(t, T.langsam, 0.4)} />

      {/* Achsen */}
      {label('x', P([8, 0, 0]), ax, 44, 26, 14)}
      {label('y', P([0, 6, 0]), ax, 44, -26, 10)}
      {label('z', P([0, 0, 10.5]), edge(P([0, 0, 10.5])) * ax * (1 - life(t, T.addieren, T.leck + 0.5, 0.5, 0.5)), 44, -30, 0)}

      {/* Pfeilspitzen */}
      {label(`\\cS{${vec(aOf(dd))}}`, P(a), edge(P(a)) * prog(t, T.pfeil + 1.0, 0.5) * (1 - 0.0 * abA(t)) * (1 - mA), 40, -96, -46)}
      {label(`\\cL{${vec(bOf(dd))}}`, P(b), edge(P(b)) * prog(t, T.zweiter + 0.3, 0.5) * (1 - mA) * last, 40, 118, 26)}
      {label(`\\cM{${vec(sumOf(dd))}}`, P(s), life(t, T.landen + 0.2, T.leck, 0.5, 0.5), 42, -130, -30)}

      {/* S1 */}
      <Lead x={X} y={610} size={40} width={760} p={s1 * prog(t, T.pfeil, 0.6)} color={TEXT.primary}>
        Drei Zahlen, also ein Pfeil.
      </Lead>

      {/* S2: Ebene */}
      <Tex tex={String.raw`z = x + y`} x={X} y={630} size={72} opacity={s2} />
      <Lead x={X} y={690} size={38} width={760} p={s2 * prog(t, T.ursprung, 0.6)}>
        Die Ebene geht durch den Ursprung.
      </Lead>
      <Tex tex={String.raw`\cS{(2,\,3,\,5)} + \cL{(4,\,1,\,5)}`} x={X} y={810} size={60} opacity={s2 * prog(t, T.addieren, 0.6)} />
      <Tex tex={String.raw`= \cM{(6,\,4,\,10)}`} x={X} y={905} size={60} opacity={s2 * prog(t, T.landen, 0.6)} />

      {/* S3: das Leck öffnet sich */}
      <Tex tex={String.raw`z = x + y \cK{\,-\,d}`} x={X} y={640} size={72} opacity={s3 * prog(t, T.langsam, 0.6)} />
      <Lead x={X} y={705} size={38} width={760} p={s3 * prog(t, T.sinkt, 0.6)}>
        Die Ebene sinkt um <span style={{color: MATH.coral.base}}>d</span> und verlässt den Ursprung.
      </Lead>

      {/* Mitdenken */}
      <Lead x={X} y={620} size={46} width={820} p={sq} color={TEXT.primary} style={{fontWeight: 600}}>
        Wo liegt jetzt die Summe?
      </Lead>
      <Ring x={X} y={710} p={clamp((t - T.frageEnd - 0.3) / 3)} o={sq * prog(t, T.frageEnd, 0.4)} />

      {/* S4: doppelt gesunken */}
      <Tex tex={`\\cS{${vec(aOf(dd))}} + \\cL{${vec(bOf(dd))}}`} x={X} y={640} size={d > 0.02 && d < 0.98 ? 52 : 56} opacity={s4 * prog(t, T.jeder, 0.6)} />
      <Tex tex={`= ${d < 0.02 ? '\\cM' : '\\cK'}{${vec(sumOf(dd))}}`} x={X} y={730} size={56} opacity={s4 * prog(t, T.fehlen, 0.6)} />
      <Tex tex={`\\text{Ebene dort: } z = ${num(overSum(dd)[2])}`} x={X} y={835} size={52} opacity={s4 * prog(t, T.nurEins, 0.6)} />
      <Lead x={X} y={890} size={38} width={780} p={s4 * prog(t, T.doppelt, 0.6) * (1 - prog(t, T.nurWenn, 0.5))}>
        Die Summe sinkt immer doppelt so weit.
      </Lead>
      {name('Ebene', P(pl), mA * prog(t, T.unter + 1.6, 0.5), MATH.chalk.base, -90, 0)}
      {name('Summe', P(s), mA * prog(t, T.unter + 1.6, 0.5), d < 0.02 ? MATH.mint.base : MATH.coral.base, 84, 36)}
      {name('ohne Leck', P(top), mA * prog(t, T.fehlen, 0.5) * clamp(d * 4 - 0.6), MATH.mist.base, -110, -10)}
      {label(`\\cW{${num(dd)}}`, P(add(mid(top, pl), r(0.85))), mA * prog(t, T.nurEins + 0.4, 0.5) * clamp(d * 5), 54, d > 0.95 ? 36 : 58)}
      {label(`\\cK{${num(2 * dd)}}`, P(add(mid(top, s), r(1.75))), mA * prog(t, T.fehlen + 0.2, 0.5) * clamp(d * 5), 54, 2 * d > 1.95 ? 44 : 60)}

      {/* S5: die Differenz */}
      <Tex tex={`\\cL{(4,\\,1,\\,5 \\cK{\\,-\\,d})}`} x={X + 60} y={250} size={64} opacity={s5 * prog(t, T.schau + 0.5, 0.6)} />
      <Tex tex={`-\\;\\cS{(2,\\,3,\\,5 \\cK{\\,-\\,d})}`} x={X} y={350} size={64} opacity={s5 * prog(t, T.schau + 0.9, 0.6)} />
      <Tex tex={`=\\;\\cY{(2,\\,-2,\\,0)}`} x={X} y={470} size={64} opacity={s5 * prog(t, T.abziehen, 0.6)} />
      <Lead x={X} y={550} size={38} width={740} p={s5 * prog(t, T.abziehen + 0.6, 0.6)}>
        Das <span style={{color: MATH.coral.base}}>d</span> fällt beim Abziehen weg.
      </Lead>
      <Tex tex={`\\cK{d = ${num(dd)}}`} x={X} y={690} size={64} opacity={s5 * prog(t, T.hebt, 0.5)} />
      <Lead x={X} y={750} size={38} width={740} p={s5 * prog(t, T.dicht, 0.6)}>
        Der Unterschied liegt in der dichten Ebene <span style={{color: MATH.yellow.base}}>E</span>.
      </Lead>
      {label(String.raw`\cY{(2,\,-2,\,0)}`, P(DIFF), s5 * prog(t, T.abziehen + 1.5, 0.5), 40, 0, 48)}
      {label(String.raw`\cY{E}`, P([5, -2.4, height(0)(5, -2.4)]), prog(t, T.dicht + 0.4, 0.5) * (1 - prog(t, OUTRO, 0.4)), 54, 26, -44)}
      {void copyK}
      {void sumA}

      {/* S6: eine Messung plus E */}
      <Tex tex={String.raw`\cS{p = (2,\,3,\,4)}`} x={X} y={300} size={68} opacity={prog(t, T.messung - 0.2, 0.6) * (1 - prog(t, OUTRO, 0.4))} />
      <Tex tex={String.raw`\cS{p} + \cY{u} \quad \text{mit } \cY{u \in E}`} x={X} y={410} size={64} opacity={prog(t, T.dazu, 0.6) * (1 - prog(t, OUTRO, 0.4))} />
      <Lead x={X} y={480} size={38} width={740} p={s6 * prog(t, T.dazu + 1, 0.6)}>
        So erreichst du jeden Zustand.
      </Lead>
      <Takeaway x={X} y={580} width={740} size={42} p={clamp((t - T.soEine) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        <Marker p={prog(t, T.affin, 0.7)}>Affiner Raum:</Marker> ein Punkt plus ein Untervektorraum.
        <span style={{opacity: prog(t, T.kein, 0.6)}}> Selbst ist er keiner, denn der Ursprung fehlt.</span>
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
      <Sfx at={T.landen + 0.5} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.unter} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};

const Sfx: React.FC<{at: number; src: string; vol: number}> = ({at, src, vol}) => (
  <Sequence from={Math.round(at * 60)} durationInFrames={180} layout="none">
    <Audio src={staticFile(src)} volume={vol} />
  </Sequence>
);
