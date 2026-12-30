// Lösungsvideo zu Diagonalisierung, Aufgabe „Einmal die ganze Schablone“ (8 P)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Points, Ring, Sfx, TaskOutro, TaskTitle, VoiceTrack} from '../aufgabe/kit';
import {V3} from '../ds/canvas3d/camera';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {FONT, useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {KeyStyle, Tex} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {V1, V2, V3_} from './math';
import {camAt, drawScene, ORIGIN, sceneA} from './scene';
import {CLIPS, OUTRO, T, TOTAL, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const R = String.raw;
const pm = (s: string) => R`\begin{pmatrix}` + s + R`\end{pmatrix}`;
const vm = (s: string) => R`\begin{vmatrix}` + s + R`\end{vmatrix}`;
const vec = (a: string, b: string, c: string) => pm(R`${a}\\${b}\\${c}`);

export const VideoADG: React.FC = () => {
  useTexFonts();
  const t = useT();
  const on = (at: number, d = 0.5): KeyStyle => ({opacity: prog(t, at, d)});
  const hot = (at: number, out: number, c: string): KeyStyle | undefined => (t >= at && t < out ? {ink: c} : undefined);

  const s0 = life(t, T.reveal + 0.4, T.a - 0.2, 0.6, 0.4);
  const sa = life(t, T.a, T.entw - 0.1, 0.6, 0.4);
  const sa2 = life(t, T.entw + 0.3, T.b - 0.2, 0.6, 0.4);
  const sb = life(t, T.b, T.ev - 0.1, 0.6, 0.4);
  const sv = life(t, T.ev + 0.3, T.vier - 0.1, 0.6, 0.4);
  const sw = life(t, T.vier + 0.3, T.s - 0.1, 0.6, 0.4);
  const ss = life(t, T.s + 0.3, T.merk - 0.2, 0.6, 0.4);
  const side = life(t, T.a, T.ebene - 0.7, 0.6, 0.4);
  const S3 = sceneA(t);

  const kick = (at: number, out: number, s: string) => <Kicker x={X} y={104} p={life(t, at, out, 0.6, 0.4)}>{s}</Kicker>;
  const tag = (tex: string, at: V3, o: number, dx = 0, dy = 0, size = 42) => {
    const q = camAt(t).p(at);
    return o > 0.005 && <Tex tex={tex} x={q[0] + dx} y={q[1] + dy} align={0.5} size={size} opacity={o} />;
  };
  const say = (y: number, p: number, children: React.ReactNode, color: string = TEXT.secondary, w = 1040) => (
    <Lead x={X} y={y} size={40} width={w} p={p} color={color}>{children}</Lead>
  );
  const part = (at: number, y: number, l: string, s: string, pts: string) => (
    <div style={{position: 'absolute', left: 1000, top: y, width: 824, display: 'flex', gap: 26, fontFamily: FONT.body, fontSize: 42, fontWeight: 600, color: TEXT.primary, opacity: s0 * prog(t, at, 0.5)}}>
      <span style={{color: MATH.yellow.base, width: 44}}>{l}</span>
      <span style={{flex: 1}}>{s}</span>
      <span style={{color: TEXT.secondary}}>{pts}</span>
    </div>
  );
  const dg = hot(T.spurE, T.b, MATH.yellow.base);
  const eq2 = hot(T.z2, T.rang, MATH.yellow.base);

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1440, 440]} />
      <Canvas3D t={t} draw={drawScene} />
      <Points t={t} total={8} got={[[T.polyE, 3], [T.passt, 5]]} o={life(t, T.a, T.merk, 0.6, 0.5)} />

      {kick(T.reveal + 0.6, T.a - 0.2, 'Die Aufgabe')}
      {kick(T.a, T.b - 0.2, 'a) Charakteristisches Polynom')}
      {kick(T.b, T.ev - 0.1, 'b) Ist A diagonalisierbar?')}
      {kick(T.ev + 0.3, T.vier - 0.1, 'b) Eigenvektoren zur −1')}
      {kick(T.vier + 0.3, T.s - 0.1, 'b) Eigenvektor zur 4')}
      {kick(T.s + 0.3, T.merk - 0.2, 'b) S und D aufschreiben')}
      {kick(T.merk, OUTRO, 'Für die Klausur')}

      {/* Aufgabe */}
      <Tex tex={`A = ${pm(R`0&2&1\\1&1&1\\2&4&1`)}`} x={X} y={450} size={72} opacity={s0} />
      {part(T.erst, 320, 'a)', 'Zeige:', '3 P')}
      <Tex tex={R`\chi_A(\lambda) = (1+\lambda)^2(4-\lambda)`} x={1070} y={425} size={52} opacity={s0 * prog(t, T.erst + 0.2, 0.5)} />
      {part(T.dann, 510, 'b)', 'A ist diagonalisierbar,', '5 P')}
      <Tex tex={R`\text{finde } S, D \text{ mit } A = SDS^{-1}`} x={1070} y={615} size={52} opacity={s0 * prog(t, T.dann + 0.2, 0.5)} />

      {/* rechts: Matrix und schon Gefundenes */}
      <Tex tex={`\\cN{A =}\\, ${pm(R`\k{d1}{0}&2&1\\1&\k{d2}{1}&1\\2&4&\k{d3}{1}`)}`} x={1824} y={330} align={1} size={52} opacity={side} keys={{d1: dg, d2: dg, d3: dg}} />
      <Tex tex={R`\cK{\lambda = -1}\ \ \text{(doppelt)}`} x={1824} y={500} align={1} size={52} opacity={side * prog(t, T.dopp + 0.3, 0.5)} />
      <Tex tex={R`\cS{\lambda = 4}\ \ \text{(einfach)}`} x={1824} y={580} align={1} size={52} opacity={side * prog(t, T.einf, 0.5)} />

      {/* a) Seite 1: Faktor erzeugen */}
      <Tex tex={`\\chi_A(\\lambda) = ${vm(R`\k{a1}{-\lambda}&\k{a2}{2}&\k{a3}{1}\\1&1-\lambda&1\\\k{c1}{2}&\k{c2}{4}&\k{c3}{1-\lambda}`)}`} x={X} y={310} size={60} opacity={sa * prog(t, T.lam, 0.6)}
        keys={{c1: hot(T.zieh, T.jeder, MATH.mint.base), c2: hot(T.zieh, T.jeder, MATH.mint.base), c3: hot(T.zieh, T.jeder, MATH.mint.base), a1: hot(T.zieh, T.jeder, MATH.lavender.base), a2: hot(T.zieh, T.jeder, MATH.lavender.base), a3: hot(T.zieh, T.jeder, MATH.lavender.base)}} />
      <Tex tex={R`\text{Ziel: }\;(1+\lambda)^2(4-\lambda) \k{p}{\;\text{ ist ein Produkt}}`} x={X} y={510} size={54} opacity={sa * life(t, T.ziel, T.zieh - 0.2, 0.5, 0.3)} keys={{p: on(T.ziel + 1.8)}} />
      {say(570, sa * life(t, T.darum, T.zieh - 0.2, 0.5, 0.3), <>Erst einen <span style={{color: MATH.yellow.base}}>gemeinsamen Faktor</span> erzeugen</>)}
      <Tex tex={R`\text{III} - 2 \cdot \text{I} = \cM{(2,\, 4,\, 1-\lambda)} - 2 \cdot \cL{(-\lambda,\, 2,\, 1)}`} x={X} y={500} size={54} opacity={sa * prog(t, T.zieh + 0.4, 0.6)} />
      <Tex tex={R`= \bigl(\,2 + 2\lambda\k{m}{,\;\;0}\k{h}{,\;\;{-1} - \lambda}\,\bigr)`} x={X + 214} y={590} size={54} opacity={sa * prog(t, T.vorn, 0.6)} keys={{m: on(T.mitte), h: on(T.hinten)}} />
      <Tex tex={`\\chi_A(\\lambda) = \\cY{(1 + \\lambda)}\\; ${vm(R`-\lambda&2&1\\1&1-\lambda&1\\\k{r1}{2}&\k{r2}{0}&\k{r3}{-1}`)}`} x={X} y={775} size={60} opacity={sa * prog(t, T.faktor + 0.9, 0.7)}
        keys={{r1: hot(T.bleiben, T.entw, MATH.yellow.base), r2: hot(T.bleiben, T.entw, MATH.yellow.base), r3: hot(T.bleiben, T.entw, MATH.yellow.base)}} />

      {/* a) Seite 2: entwickeln */}
      <Tex tex={vm(R`-\lambda&2&1\\1&1-\lambda&1\\\cM{2}&0&\cL{-1}`)} x={X} y={300} size={56} opacity={sa2} />
      <Tex tex={R`= \cM{2}\,\bigl(2 - (1 - \lambda)\bigr)\k{b}{\; \cL{{}-1}\,\bigl(-\lambda(1 - \lambda) - 2\bigr)}`} x={X} y={485} size={56} opacity={sa2 * prog(t, T.t1, 0.6)} keys={{b: on(T.t2)}} />
      <Tex tex={R`= \cM{2 + 2\lambda} \k{b}{\;+\; \cL{\lambda - \lambda^2 + 2}}`} x={X} y={580} size={56} opacity={sa2 * prog(t, T.t1e, 0.5)} keys={{b: on(T.t2e)}} />
      <Tex tex={R`= -\lambda^2 + 3\lambda + 4 \k{f}{\;=\; (1 + \lambda)(4 - \lambda)}`} x={X} y={675} size={56} opacity={sa2 * prog(t, T.zus, 0.5)} keys={{f: on(T.zusE)}} />
      <Tex tex={R`\chi_A(\lambda) = \cY{(1 + \lambda)}\,(1 + \lambda)(4 - \lambda)`} x={X} y={785} size={60} opacity={sa2 * life(t, T.poly, T.polyE - 0.1, 0.5, 0.3)} />
      <Tex tex={R`\chi_A(\lambda) = \k{p}{(1 + \lambda)^2}\,\k{q}{(4 - \lambda)}`} x={X} y={785} size={60} opacity={sa2 * prog(t, T.polyE, 0.5)}
        keys={{p: hot(T.dopp, T.b, MATH.coral.base), q: hot(T.einf, T.b, MATH.sky.base)}} />
      <Tex tex={R`\text{Spur: }\; \k{l}{{-1} - 1 + 4 = 2}\k{m}{\;=\; \cY{0 + 1 + 1}}`} x={X} y={915} size={54} opacity={sa2 * prog(t, T.spur, 0.6)} keys={{l: on(T.spurZ), m: on(T.spurE)}} />

      {/* b) Vielfachheit prüfen */}
      <Tex tex={R`\cK{\lambda = -1}\text{ (doppelt): }\; 2 \text{ Eigenvektoren nötig}`} x={X} y={290} size={52} opacity={sb * life(t, T.zwei, T.add - 0.2, 0.5, 0.3)} />
      <Tex tex={R`\cS{\lambda = 4}\text{ (einfach): }\; 1 \text{ Eigenvektor reicht}`} x={X} y={390} size={52} opacity={sb * life(t, T.einer, T.add - 0.2, 0.5, 0.3)} />
      <Tex tex={R`A - (\cK{-1})E = A + E`} x={X} y={310} size={60} opacity={sb * life(t, T.add, T.ae + 0.7, 0.5, 0.3)} />
      <Tex tex={`A + E = ${pm(R`1&2&1\\\k{b1}{1}&\k{b2}{2}&\k{b3}{1}\\\k{c1}{2}&\k{c2}{4}&\k{c3}{2}`)}\\begin{array}{l} \\\\ \\k{f}{\\cN{= \\text{I}}} \\\\ \\k{g}{\\cN{= 2 \\cdot \\text{I}}} \\end{array}`} x={X} y={310} size={60} opacity={sb * prog(t, T.ae + 0.9, 0.5)}
        keys={{f: on(T.z2 + 0.4), g: on(T.z3 + 0.4), b1: eq2, b2: eq2, b3: eq2, ...(t >= T.z3 ? {c1: eq2, c2: eq2, c3: eq2} : {})}} />
      {say(475, sb * life(t, T.falsch, T.schau - 0.1, 0.5, 0.3), <>Zur −1 gehört <span style={{color: TEXT.primary}}>A + E</span>, nicht A − E</>)}
      {say(475, sb * life(t, T.frage, T.nur - 0.1, 0.5, 0.3), 'Wie viele verschiedene Gleichungen?', TEXT.primary)}
      <Ring x={X} y={560} p={(t - T.frageEnd - 0.2) / 3} o={sb * life(t, T.frageEnd, T.nur - 0.1, 0.4, 0.3)} />
      <Tex tex={R`x + 2y + z = 0`} x={X} y={500} size={60} opacity={sb * prog(t, T.nur, 0.5)} />
      <Tex tex={R`\text{Rang } 1 \k{r}{\;\Rightarrow\; \text{Dimension } 3 - 1 = \cK{2}}`} x={X} y={605} size={54} opacity={sb * prog(t, T.rang, 0.5)} keys={{r: on(T.dim)}} />
      <Tex tex={R`\k{m}{\mu_g(-1) = 2 = \mu_a(-1)}`} x={X + 14} y={715} size={60} opacity={sb * prog(t, T.mu, 0.5)} rings={{m: {p: prog(t, T.vergl, 0.7)}}} />
      {say(795, sb * prog(t, T.diag, 0.5), 'Also ist A diagonalisierbar.', TEXT.primary)}

      {/* b) Eigenvektoren zur −1 */}
      <Tex tex={R`x + 2y + z = 0 \k{r}{\;\Rightarrow\; x = -2y - z}`} x={X} y={240} size={60} opacity={sv} keys={{r: on(T.gl + 0.8)}} />
      <Tex tex={`y = 1,\\; z = 0: \\k{v}{\\quad \\cK{v_1 = ${vec('-2', '1', '0')}}}`} x={X} y={430} size={56} opacity={sv * prog(t, T.v1, 0.5)} keys={{v: on(T.v1e)}} />
      <Tex tex={`y = 0,\\; z = 1: \\k{v}{\\quad \\cK{v_2 = ${vec('-1', '0', '1')}}}`} x={X} y={700} size={56} opacity={sv * prog(t, T.v2, 0.5)} keys={{v: on(T.v2e)}} />

      {/* b) Eigenvektor zur 4 */}
      <Tex tex={`A - \\cS{4}E = ${pm(R`-4&2&1\\1&-3&1\\2&4&-3`)}`} x={X} y={300} size={56} opacity={sw * prog(t, T.vier + 0.8, 0.5)} />
      <Tex tex={R`\text{I} - \text{II}: \k{l}{\; -5x + 5y = 0} \k{r}{\;\Rightarrow\; y = x}`} x={X} y={490} size={52} opacity={sw * prog(t, T.weg, 0.5)} keys={{l: on(T.bleibt), r: on(T.yx)}} />
      <Tex tex={R`\text{II}: \; x - 3y + z = 0 \k{r}{\;\Rightarrow\; z = 3x - x = 2x}`} x={X} y={590} size={52} opacity={sw * prog(t, T.zx, 0.5)} keys={{r: on(T.zxE)}} />
      <Tex tex={`x = 1: \\k{v}{\\quad \\cS{v_3 = ${vec('1', '1', '2')}}}`} x={X} y={775} size={56} opacity={sw * prog(t, T.v3, 0.5)} keys={{v: on(T.v3 + 1.4)}} />

      {/* b) S und D */}
      <Tex tex={`S = ${pm(R`\cK{-2}&\cK{-1}&\cS{1}\\\cK{1}&\cK{0}&\cS{1}\\\cK{0}&\cK{1}&\cS{2}`)}`} x={X} y={310} size={50} opacity={ss * prog(t, T.sE - 0.3, 0.6)} />
      <Tex tex={`D = ${pm(R`\k{d1}{\cK{-1}}&0&0\\0&\k{d2}{\cK{-1}}&0\\0&0&\k{d3}{\cS{4}}`)}`} x={X + 565} y={310} size={50} opacity={ss * prog(t, T.d1 - 0.4, 0.4)} keys={{d1: on(T.d1, 0.3), d2: on(T.d2, 0.3), d3: on(T.d3, 0.3)}} />
      <Tex tex={`AS = ${pm(R`\k{a}{2}&\k{b}{1}&\k{c}{4}\\\k{d}{-1}&\k{e}{0}&\k{f}{4}\\\k{g}{0}&\k{h}{-1}&\k{i}{8}`)} \\k{sd}{= SD}`} x={X} y={580} size={56} opacity={ss * prog(t, T.probe + 0.6, 0.6)} rings={{sd: {p: prog(t, T.passt, 0.6)}}}
        keys={{sd: on(T.sd), ...Object.fromEntries('abdegh'.split('').map((k) => [k, hot(T.wechs, OUTRO, MATH.coral.base)])), ...Object.fromEntries('cfi'.split('').map((k) => [k, hot(T.mal4, OUTRO, MATH.sky.base)]))}} />
      <Tex tex={R`\cK{Av_1 = -v_1, \quad Av_2 = -v_2}\k{r}{\cS{, \quad Av_3 = 4v_3}}`} x={X} y={790} size={54} opacity={ss * prog(t, T.wechs + 0.3, 0.5)} keys={{r: on(T.mal4)}} />

      {/* Beschriftung im Raum */}
      {tag(R`\cK{v_1}`, V1, S3 * prog(t, T.v1e + 0.7, 0.5), 44, 14)}
      {tag(R`\cK{v_2}`, V2, S3 * prog(t, T.v2e + 0.7, 0.5), 44, -10)}
      {tag(R`\cS{v_3}`, V3_, S3 * prog(t, T.v3 + 2.1, 0.5), -48, 6)}
      <Tex tex={R`\cK{\text{Eigenraum zur } {-1}}`} x={ORIGIN[0]} y={ORIGIN[1] + 350} align={0.5} size={44} opacity={S3 * life(t, T.ebene + 2, T.merk, 0.5, 0.4)} />
      <Tex tex={R`\cS{\text{Eigenraum zur } 4}`} x={ORIGIN[0]} y={ORIGIN[1] - 370} align={0.5} size={44} opacity={S3 * life(t, T.gerade + 0.4, T.merk, 0.5, 0.4)} />

      {/* Merke */}
      <Takeaway x={X} y={330} width={980} size={54} label="Erstens" p={clamp((t - T.m1) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Zuerst den <Marker p={prog(t, T.m1 + 0.7, 0.7)}>mehrfachen Eigenwert</Marker> prüfen.</Takeaway>
      <Takeaway x={X} y={610} width={980} size={54} label="Zweitens" p={clamp((t - T.m2) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Spalten von S und Einträge von D in <Marker p={prog(t, T.m2 + 2.2, 0.7)}>derselben Reihenfolge.</Marker></Takeaway>

      {t < T.reveal + 1.5 && <TaskTitle t={t} origin={ORIGIN} reveal={T.reveal} topic="Diagonalisierung" title="Einmal die ganze Schablone" lead="8 Punkte, Schritt für Schritt gelöst" />}
      {t >= OUTRO && <TaskOutro t={t} at={OUTRO} origin={ORIGIN}>Jetzt du, ohne Hilfe</TaskOutro>}
      {VOICE_READY && <VoiceTrack src={VOICE} clips={CLIPS} />}
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      {[T.polyE, T.passt].map((s) => <Sfx key={s} at={s} src="sfx/lock.wav" vol={0.1} />)}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
export {TOTAL};
