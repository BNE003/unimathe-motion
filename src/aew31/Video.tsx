// Lösungsvideo zu la-eigenwerte, Aufgabe „Eine Klausuraufgabe von Anfang bis Ende“ (13 P)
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
import {camAt, drawScene, ORIGIN, sceneA, uAt} from './scene';
import {CLIPS, OUTRO, T, TOTAL, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const R = String.raw;
const pm = (s: string) => R`\begin{pmatrix}` + s + R`\end{pmatrix}`;
const vm = (s: string) => R`\begin{vmatrix}` + s + R`\end{vmatrix}`;
const vec = (a: string, b: string, c: string) => pm(R`${a}\\${b}\\${c}`);
const A = pm(R`3&-1&1\\2&0&2\\-2&2&0`);

export const VideoAEW31: React.FC = () => {
  useTexFonts();
  const t = useT();
  const P = (p: V3) => camAt(t).p(p);
  const on = (at: number, d = 0.5): KeyStyle => ({opacity: prog(t, at, d)});
  const hot = (at: number, out: number, c: string): KeyStyle | undefined => (t >= at && t < out ? {ink: c} : undefined);

  const s0 = life(t, T.reveal + 0.4, T.a - 0.2, 0.6, 0.4);
  const sa = life(t, T.a, T.b - 0.2, 0.6, 0.4);
  const sb = life(t, T.b, T.entw - 0.1, 0.6, 0.4);
  const sb2 = life(t, T.entw + 0.3, T.c - 0.2, 0.6, 0.4);
  const sc = life(t, T.c, T.add - 0.1, 0.6, 0.4);
  const sc2 = life(t, T.add + 0.3, T.d - 0.1, 0.6, 0.4);
  const sd = life(t, T.d, T.merk - 0.2, 0.6, 0.4);
  const side = life(t, T.b, T.frei - 0.7, 0.6, 0.4);
  const S3 = sceneA(t);

  const kick = (at: number, out: number, s: string) => <Kicker x={X} y={104} p={life(t, at, out, 0.6, 0.4)}>{s}</Kicker>;
  const tag = (tex: string, at: V3, o: number, dx = 0, dy = 0, size = 42) => {
    const q = P(at);
    return o > 0.005 && <Tex tex={tex} x={q[0] + dx} y={q[1] + dy} align={0.5} size={size} opacity={o} />;
  };
  const say = (y: number, p: number, children: React.ReactNode, color: string = TEXT.secondary, w = 1040) => (
    <Lead x={X} y={y} size={40} width={w} p={p} color={color}>{children}</Lead>
  );
  const part = (i: number, y: number, l: string, s: string, pts: string) => (
    <div key={l} style={{position: 'absolute', left: 1000, top: y, width: 824, display: 'flex', gap: 26, fontFamily: FONT.body, fontSize: 42, fontWeight: 600, color: TEXT.primary, opacity: s0 * prog(t, T.teile - 0.9 + 0.3 * i, 0.5)}}>
      <span style={{color: MATH.yellow.base, width: 44}}>{l}</span>
      <span style={{flex: 1}}>{s}</span>
      <span style={{color: TEXT.secondary}}>{pts}</span>
    </div>
  );
  const row3 = prog(t, T.vorn, 0.6);

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1440, 440]} />
      <Canvas3D t={t} draw={drawScene} />
      <Points t={t} total={13} got={[[T.aEnd, 2], [T.auch, 4], [T.gerade, 4], [T.unabh, 3]]} o={life(t, T.a, T.merk, 0.6, 0.5)} />

      {kick(T.reveal + 0.6, T.a - 0.2, 'Die Aufgabe')}
      {kick(T.a, T.b - 0.2, 'a) Einsetzen')}
      {kick(T.b, T.c - 0.2, 'b) Charakteristisches Polynom')}
      {kick(T.c, T.add - 0.1, 'c) Eigenraum zur 2')}
      {kick(T.add + 0.3, T.d - 0.1, 'c) Eigenraum zur −1')}
      {kick(T.d, T.merk - 0.2, 'd) Der Beweis')}
      {kick(T.merk, OUTRO, 'Für die Klausur')}

      {/* Aufgabe */}
      <Tex tex={`A = ${A}`} x={X} y={470} size={72} opacity={s0} />
      {part(0, 320, 'a)', 'Ist (1, 2, −2) ein Eigenvektor?', '2 P')}
      {part(1, 410, 'b)', 'Polynom und Eigenwerte', '4 P')}
      {part(2, 500, 'c)', 'Basis jedes Eigenraums', '4 P')}
      {part(3, 590, 'd)', 'Beweis der Unabhängigkeit', '3 P')}

      {/* rechts: Matrix und schon Gefundenes */}
      <Tex tex={`\\cN{A =}\\, ${pm(R`\k{d1}{3}&-1&1\\2&\k{d2}{0}&2\\-2&2&\k{d3}{0}`)}`} x={1824} y={330} align={1} size={52} opacity={side}
        keys={{d1: hot(T.spurE, T.c, MATH.yellow.base), d2: hot(T.spurE, T.c, MATH.yellow.base), d3: hot(T.spurE, T.c, MATH.yellow.base)}} />
      <Tex tex={R`\cK{\lambda = -1}`} x={1824} y={500} align={1} size={52} opacity={side} />
      <Tex tex={R`\cS{\lambda = 2}\ \ \text{(doppelt)}`} x={1824} y={580} align={1} size={52} opacity={side * prog(t, T.doppelt, 0.5)} />

      {/* a) */}
      <Tex tex={`${pm(R`\k{r1}{3}&\k{r2}{-1}&\k{r3}{1}\\\k{s1}{2}&\k{s2}{0}&\k{s3}{2}\\\k{q1}{-2}&\k{q2}{2}&\k{q3}{0}`)}${vec('1', '2', '-2')} = ${pm(R`\k{e1}{-1}\\\k{e2}{-2}\\\k{e3}{2}`)}`}
        x={X} y={320} size={64} opacity={sa * prog(t, T.einsetzen, 0.6)}
        keys={{
          r1: hot(T.z1, T.z2, MATH.yellow.base), r2: hot(T.z1, T.z2, MATH.yellow.base), r3: hot(T.z1, T.z2, MATH.yellow.base),
          s1: hot(T.z2, T.z3, MATH.yellow.base), s2: hot(T.z2, T.z3, MATH.yellow.base), s3: hot(T.z2, T.z3, MATH.yellow.base),
          q1: hot(T.z3, T.genau, MATH.yellow.base), q2: hot(T.z3, T.genau, MATH.yellow.base), q3: hot(T.z3, T.genau, MATH.yellow.base),
          e1: on(T.z1e), e2: on(T.z2 + 0.6), e3: on(T.z3 + 0.4),
        }} />
      <Tex tex={R`3 \cdot 1 - 1 \cdot 2 + 1 \cdot (-2) = -1`} x={X} y={530} size={56} opacity={sa * life(t, T.z1 + 0.3, T.z2 - 0.1, 0.5, 0.25)} />
      <Tex tex={R`2 \cdot 1 + 0 \cdot 2 + 2 \cdot (-2) = -2`} x={X} y={530} size={56} opacity={sa * life(t, T.z2 + 0.2, T.z3 - 0.1, 0.4, 0.25)} />
      <Tex tex={R`-2 \cdot 1 + 2 \cdot 2 + 0 \cdot (-2) = 2`} x={X} y={530} size={56} opacity={sa * life(t, T.z3 + 0.2, T.genau - 0.1, 0.4, 0.25)} />
      <Tex tex={`= -1 \\cdot ${vec('1', '2', '-2')}`} x={X} y={640} size={64} opacity={sa * prog(t, T.genau + 0.2, 0.6)} />
      {say(820, sa * prog(t, T.aEnd - 1.2, 0.6), <>Eigenvektor zum <Marker p={prog(t, T.aEnd, 0.7)}>Eigenwert −1</Marker></>, TEXT.primary)}

      {/* b) Seite 1: Faktor erzeugen */}
      <Tex tex={R`\chi_A(\lambda) = \det(A - \cY{\lambda E})`} x={X} y={310} size={64} opacity={sb * life(t, T.b + 0.8, T.lam - 0.4, 0.6, 0.3)} />
      <Tex tex={`\\chi_A(\\lambda) = ${vm(R`3\k{l1}{\cY{-\lambda}}&-1&1\\\k{z2a}{2}&\k{l2}{\cY{-\lambda}}&2\\\k{z3a}{-2}&2&\k{l3}{\cY{-\lambda}}`)}`} x={X} y={310} size={60} opacity={sb * prog(t, T.lam, 0.6)}
        keys={{z2a: hot(T.schau + 1, T.faktor, MATH.mint.base), z3a: hot(T.schau + 1, T.faktor, MATH.mint.base)}} />
      {say(475, sb * life(t, T.viele, T.schau, 0.5, 0.4), <>Sofort ausmultiplizieren: Grad 3, <span style={{color: MATH.coral.base}}>Nullstellen raten</span></>)}
      {say(475, sb * life(t, T.schau, T.vorn - 0.1, 0.5, 0.3), 'Zeile II + Zeile III = ?', TEXT.primary)}
      <Ring x={X} y={580} p={(t - T.frageEnd - 0.2) / 3} o={sb * life(t, T.frageEnd, T.vorn - 0.1, 0.4, 0.3)} />
      <Tex tex={R`\text{II} + \text{III} = \bigl(\,\k{n}{\cM{0}}\k{k1}{,\;\;}\k{a}{\cY{2 - \lambda}}\k{k2}{,\;\;}\k{b}{\cY{2 - \lambda}}\,\bigr)`} x={X} y={500} size={60} opacity={sb * row3}
        keys={{a: on(T.dahinter), b: on(T.dahinter + 0.5), k1: on(T.dahinter), k2: on(T.dahinter + 0.5)}} />
      <Tex tex={`\\chi_A(\\lambda) = \\k{f}{\\cY{(2 - \\lambda)}}\\; ${vm(R`3-\lambda&-1&1\\2&-\lambda&2\\\cM{0}&\cM{1}&\cM{1}`)}`} x={X} y={705} size={60} opacity={sb * prog(t, T.faktor, 0.7)}
        rings={{f: {p: prog(t, T.hand, 0.6)}}} />
      {say(865, sb * prog(t, T.hand + 0.5, 0.6), <>Erste Nullstelle: <span style={{color: MATH.sky.base}}>λ = 2</span></>, TEXT.primary)}

      {/* b) Seite 2: entwickeln */}
      <Tex tex={`${vm(R`\k{g1}{3-\lambda}&-1&1\\\k{g2}{2}&-\lambda&2\\\k{g3}{0}&1&1`)}`} x={X} y={300} size={56} opacity={sb2}
        keys={{g1: hot(T.entw, T.ergibt, MATH.sky.base), g2: hot(T.entw, T.ergibt, MATH.lavender.base), g3: hot(T.entw, T.ergibt, MATH.mint.base)}} />
      <Tex tex={R`= \cS{(3 - \lambda)}(-\lambda - 2) - \cL{2}\,(-1 - 1)`} x={X} y={485} size={60} opacity={sb2 * prog(t, T.klein - 0.6, 0.6)} />
      <Tex tex={R`= \lambda^2 - \lambda - 2`} x={X} y={580} size={60} opacity={sb2 * prog(t, T.ergibt, 0.6)} />
      <Tex tex={R`= (\lambda - 2)(\lambda + 1)`} x={X} y={675} size={60} opacity={sb2 * prog(t, T.zerf, 0.6)} />
      <Tex tex={R`\chi_A(\lambda) = \cY{(2 - \lambda)}(\lambda - 2)(\lambda + 1)`} x={X} y={775} size={64} opacity={sb2 * life(t, T.zus, T.doppelt - 0.2, 0.6, 0.3)} />
      <Tex tex={R`\chi_A(\lambda) = -\,\k{p}{(\lambda - 2)^2}\,\k{q}{(\lambda + 1)}`} x={X} y={775} size={64} opacity={sb2 * prog(t, T.doppelt, 0.5)}
        keys={{p: {ink: MATH.sky.base}, q: {ink: MATH.coral.base}}} rings={{q: {p: life(t, T.auch, T.spur), color: MATH.coral.base}}} />
      <Tex tex={R`\text{Spur: }\; 2 + 2 - 1 = 3 \k{m}{\;=\; \cY{3 + 0 + 0}}`} x={X} y={915} size={54} opacity={sb2 * prog(t, T.spur, 0.6)} keys={{m: on(T.spurE)}} />

      {/* c) Eigenwert 2 */}
      <Tex tex={`A - \\cS{2}E = ${pm(R`1&-1&1\\2&-2&2\\-2&2&-2`)}\\!\\k{f}{\\begin{matrix} \\\\ \\cN{2 \\cdot \\text{I}} \\\\ \\cN{-2 \\cdot \\text{I}} \\end{matrix}}`} x={X} y={295} size={56} opacity={sc * prog(t, T.abz + 0.4, 0.6)} keys={{f: {opacity: life(t, T.vielf + 0.4, T.frei - 1)}}} />
      <Tex tex={R`x - y + z = 0 \k{r}{\;\Rightarrow\; x = \cY{y} - \cY{z}}`} x={X} y={480} size={60} opacity={sc * prog(t, T.gl - 1.4, 0.6)} keys={{r: on(T.gl)}} />
      {say(535, sc * prog(t, T.frei, 0.6), <>Zwei freie Unbekannte: <span style={{color: MATH.yellow.base}}>y und z</span></>)}
      <Tex tex={`\\cS{v_1 = ${vec('1', '1', '0')}}\\k{v}{\\quad \\cS{v_2 = ${vec('-1', '0', '1')}}}`} x={X} y={730} size={56} opacity={sc * prog(t, T.basis, 0.6)} keys={{v: on(T.basis + 0.6)}} />
      {say(880, sc * prog(t, T.nurEin, 0.6), <><Marker p={prog(t, T.nurEin + 0.3, 0.7)}>Zwei Vektoren</Marker> angeben, nicht einen</>, TEXT.primary)}

      {/* c) Eigenwert −1 */}
      <Tex tex={`A + E = ${pm(R`4&-1&1\\2&1&2\\-2&2&1`)}`} x={X} y={295} size={56} opacity={sc2} />
      <Tex tex={R`\text{II} + \text{III}: \; 3y + 3z = 0 \k{r}{\;\Rightarrow\; y = -z}`} x={X} y={485} size={52} opacity={sc2 * prog(t, T.summe, 0.6)} keys={{r: on(T.y)}} />
      <Tex tex={R`\text{II}: \; 2x - z + 2z = 0 \k{r}{\;\Rightarrow\; x = -\tfrac12 z}`} x={X} y={585} size={52} opacity={sc2 * prog(t, T.x, 0.6)} keys={{r: on(T.xE)}} />
      <Tex tex={`z = -2:\\quad \\cK{v_3 = ${vec('1', '2', '-2')}}`} x={X} y={765} size={56} opacity={sc2 * prog(t, T.genauV, 0.6)} />

      {/* d) Beweis */}
      <Tex tex={R`\k{u}{\cS{c_1 v_1 + c_2 v_2}} + \cK{c_3 v_3} = 0`} x={X} y={240} size={64} opacity={sd * prog(t, T.lk, 0.6)} />
      <Tex tex={R`\cY{u} = \cS{c_1 v_1 + c_2 v_2} \k{r}{\;=\; \cK{-c_3 v_3}}`} x={X} y={345} size={60} opacity={sd * prog(t, T.u, 0.6)} keys={{r: on(T.uG)}} />
      <Tex tex={R`\cS{\text{Ebene:}} \quad A\cY{u} = 2\cY{u}`} x={X} y={470} size={60} opacity={sd * prog(t, T.uE + 0.8, 0.6)} />
      <Tex tex={R`\cK{\text{Gerade:}} \quad A\cY{u} = -\cY{u}`} x={X} y={565} size={60} opacity={sd * prog(t, T.uG2, 0.6)} />
      <Tex tex={R`2\cY{u} = -\cY{u} \;\Rightarrow\; 3\cY{u} = 0 \;\Rightarrow\; \k{r}{u = 0}`} x={X} y={685} size={60} opacity={sd * prog(t, T.null, 0.6)} marks={{r: prog(t, T.null + 1.4, 0.7)}} />
      <Tex tex={R`\k{a}{\cK{c_3 = 0}}\k{b}{,\quad \cS{c_1 = c_2 = 0}}`} x={X} y={805} size={60} opacity={sd * prog(t, T.c3, 0.6)} keys={{b: on(T.c12e)}} />
      <Tex tex={R`v_1, v_2, v_3 \text{ sind linear unabhängig.}`} x={X} y={910} size={54} opacity={sd * prog(t, T.unabh, 0.6)} />

      {/* Beschriftung im Raum */}
      {tag(R`\cS{v_1}`, V1, S3 * prog(t, T.basis + 0.7, 0.5), 34, 22)}
      {tag(R`\cS{v_2}`, V2, S3 * prog(t, T.basis + 1.3, 0.5), -34, -22)}
      {tag(R`\cK{v_3}`, V3_, S3 * prog(t, T.genauV + 1.9, 0.5), 48, 0)}
      <Tex tex={R`\cS{\text{Eigenraum zur } 2}`} x={ORIGIN[0]} y={ORIGIN[1] - 330} align={0.5} size={44} opacity={S3 * life(t, T.ebene + 0.8, T.u, 0.5, 0.4)} />
      <Tex tex={R`\cK{\text{Eigenraum zur } {-1}}`} x={ORIGIN[0]} y={ORIGIN[1] + 345} align={0.5} size={44} opacity={S3 * life(t, T.gerade + 0.4, T.u, 0.5, 0.4)} />
      {t > T.verd && t < T.null + 1.4 && tag(R`\cM{2u}`, [2 * uAt(t)[0], 2 * uAt(t)[1], 2 * uAt(t)[2]], S3 * prog(t, T.verd + 0.6, 0.4), 40, -30, 46)}
      {t > T.umd && t < T.null + 1.4 && tag(R`\cL{-u}`, [-uAt(t)[0], -uAt(t)[1], -uAt(t)[2]], S3 * prog(t, T.umd + 0.5, 0.4), -40, 34, 46)}

      {/* Merke */}
      <Takeaway x={X} y={330} width={980} size={54} label="Erstens" p={clamp((t - T.m1) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Erst einen <Marker p={prog(t, T.m1 + 0.7, 0.7)}>Faktor</Marker> erzeugen, dann ausmultiplizieren.</Takeaway>
      <Takeaway x={X} y={610} width={980} size={54} label="Zweitens" p={clamp((t - T.m2) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>So viele Basisvektoren wie <Marker p={prog(t, T.m2 + 1.4, 0.7)}>freie Unbekannte.</Marker></Takeaway>

      {t < T.reveal + 1.5 && <TaskTitle t={t} origin={ORIGIN} reveal={T.reveal} topic="Eigenwerte & Eigenvektoren" title="Eine Klausuraufgabe von Anfang bis Ende" lead="13 Punkte, Schritt für Schritt gelöst" />}
      {t >= OUTRO && <TaskOutro t={t} at={OUTRO} origin={ORIGIN}>Jetzt du, ohne Hilfe</TaskOutro>}
      {VOICE_READY && <VoiceTrack src={VOICE} clips={CLIPS} />}
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      {[T.aEnd, T.auch, T.gerade, T.unabh].map((s) => <Sfx key={s} at={s} src="sfx/lock.wav" vol={0.1} />)}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
export {TOTAL};
