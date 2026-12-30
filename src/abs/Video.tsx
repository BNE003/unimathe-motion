// Lösungsvideo zu la-basis, Aufgabe „Was zwei Spanne gemeinsam haben“ (11 P)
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
import {K, U1, U2, W1, W2} from './math';
import {camAt, drawScene, ORIGIN, sceneA} from './scene';
import {CLIPS, OUTRO, T, TOTAL, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const R = String.raw;
const vec = (v: (string | number)[]) => R`\begin{pmatrix}` + v.join(R`\\`) + R`\end{pmatrix}`;
// Spaltenvektor mit Schlüsseln je Eintrag
const kv = (n: string, v: number[]) => vec(v.map((x, i) => `\\k{${n}${i}}{${x}}`));
const Y = MATH.yellow.base;

export const VideoABS: React.FC = () => {
  useTexFonts();
  const t = useT();
  const on = (at: number, d = 0.5): KeyStyle => ({opacity: prog(t, at, d)});
  const hot = (at: number, out: number, c: string = Y): KeyStyle | undefined => (t >= at && t < out ? {ink: c} : undefined);

  const s0 = life(t, T.reveal + 0.4, T.a - 0.2, 0.6, 0.4);
  const sa = life(t, T.a, T.b - 0.2, 0.6, 0.4);
  const sb = life(t, T.b, T.frei - 0.1, 0.6, 0.4);
  const sb2 = life(t, T.frei + 0.2, T.c - 0.2, 0.6, 0.4);
  const sc = life(t, T.c, T.d - 0.2, 0.6, 0.4);
  const sd = life(t, T.d, T.antU - 0.1, 0.6, 0.4);
  const sd2 = life(t, T.antU + 0.2, T.merk - 0.2, 0.6, 0.4);
  const side = life(t, T.b, T.bild - 0.5, 0.6, 0.4);
  const S3 = sceneA(t);

  const kick = (at: number, out: number, s: string) => <Kicker x={X} y={104} p={life(t, at, out, 0.6, 0.4)}>{s}</Kicker>;
  const say = (x: number, y: number, p: number, children: React.ReactNode, color: string = TEXT.secondary, w = 940) => (
    <Lead x={x} y={y} size={40} width={w} p={p} color={color}>{children}</Lead>
  );
  const part = (i: number, y: number, l: string, s: string, pts: string) => (
    <div key={l} style={{position: 'absolute', left: 1000, top: y, width: 824, display: 'flex', gap: 26, fontFamily: FONT.body, fontSize: 42, fontWeight: 600, color: TEXT.primary, opacity: s0 * prog(t, T.teile - 0.6 + 0.3 * i, 0.5)}}>
      <span style={{color: Y, width: 44}}>{l}</span>
      <span style={{flex: 1}}>{s}</span>
      <span style={{color: TEXT.secondary}}>{pts}</span>
    </div>
  );
  const tag = (tex: string, at: V3, o: number, dx = 0, dy = 0, size = 42) => {
    const q = camAt(t).p(at);
    return o > 0.005 && <Tex tex={tex} x={q[0] + dx} y={q[1] + dy} align={0.5} size={size} opacity={o} />;
  };
  const inD = prog(t, T.weg - 0.2, 0.6);
  const ones = (n: string, idx: number[], at: number, out: number) => Object.fromEntries(idx.map((i) => [n + i, hot(at, out)]));

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1440, 440]} />
      <Canvas3D t={t} draw={drawScene} />
      <Points t={t} total={11} got={[[T.wDim + 1.2, 2], [T.probe - 0.4, 4], [T.basis, 3], [T.antW + 2, 2]]} o={life(t, T.a, T.merk, 0.6, 0.5)} />

      {kick(T.reveal + 0.6, T.a - 0.2, 'Die Aufgabe')}
      {kick(T.a, T.b - 0.2, 'a) Dimensionen')}
      {kick(T.b, T.c - 0.2, 'b) Der Schnitt')}
      {kick(T.c, T.d - 0.2, 'c) Die Summe')}
      {kick(T.d, T.merk - 0.2, 'd) Die Zerlegung')}
      {kick(T.merk, OUTRO, 'Für die Klausur')}

      {/* Aufgabe */}
      <Tex tex={R`\cS{U} = \operatorname{span}\bigl(\cS{u_1}, \cS{u_2}\bigr)`} x={X} y={250} size={60} opacity={s0} />
      <Tex tex={R`\cS{${vec(U1)}},\; \cS{${vec(U2)}}`} x={X} y={445} size={48} opacity={s0} />
      <Tex tex={R`\cK{W} = \operatorname{span}\bigl(\cK{w_1}, \cK{w_2}\bigr)`} x={X} y={660} size={60} opacity={s0} />
      <Tex tex={R`\cK{${vec(W1)}},\; \cK{${vec(W2)}}`} x={X} y={855} size={48} opacity={s0} />
      {part(0, 390, 'a)', 'Dimension von U und W', '2 P')}
      {part(1, 480, 'b)', 'Basis des Schnitts', '4 P')}
      {part(2, 570, 'c)', 'Basis der Summe', '3 P')}
      {part(3, 660, 'd)', '(1, 2, 3, 4) zerlegen', '2 P')}

      {/* a) */}
      <Tex tex={R`\cS{u_1} = ${kv('p', U1)}\,,\;\; \cS{u_2} = ${kv('q', U2)}`} x={X} y={370} size={56} opacity={sa * prog(t, T.a + 0.4, 0.5)}
        keys={{...ones('p', [0, 2], T.uEins, T.uAlso), ...ones('q', [1, 3], T.uEins + 0.4, T.uAlso)}} />
      <Tex tex={R`\cK{w_1} = ${kv('p', W1)}\,,\;\; \cK{w_2} = ${kv('q', W2)}`} x={1000} y={370} size={56} opacity={sa * prog(t, T.a + 0.4, 0.5)}
        keys={{...ones('p', [0], T.wB, T.wDim), q0: hot(T.wZ, T.wDim), ...ones('q', [2, 3], T.wN, T.wDim)}} />
      {say(X, 590, sa * prog(t, T.uAlso - 0.2, 0.5), 'keine Vielfachen voneinander')}
      {say(1000, 590, sa * prog(t, T.wN + 0.5, 0.5), 'keine Vielfachen voneinander', TEXT.secondary, 800)}
      <Tex tex={R`\dim \cS{U} = 2`} x={X} y={715} size={64} opacity={sa * prog(t, T.uDim, 0.5)} />
      <Tex tex={R`\dim \cK{W} = 2`} x={1000} y={715} size={64} opacity={sa * prog(t, T.wDim, 0.5)} />
      {say(X, 850, sa * prog(t, T.schreib, 0.5), <>Zur Zahl gehört die <Marker p={prog(t, T.schreib + 0.6, 0.7)}>Begründung</Marker></>, TEXT.primary)}

      {/* rechts in b): die gegebenen Vektoren */}
      <Tex tex={R`\cS{u_1 = ${vec(U1)}},\;\; \cS{u_2 = ${vec(U2)}}`} x={1824} y={345} align={1} size={44} opacity={side} />
      <Tex tex={R`\cK{w_1 = ${vec(W1)}},\;\; \cK{w_2 = ${vec(W2)}}`} x={1824} y={620} align={1} size={44} opacity={side} />

      {/* b) Seite 1 */}
      <Tex tex={R`\cS{\alpha u_1 + \beta u_2} \k{g}{\;=\;} \k{r}{\cK{\gamma w_1 + \delta w_2}}`} x={X} y={240} size={64} opacity={sb * prog(t, T.bauU, 0.6)}
        keys={{r: on(T.bauW), g: {...on(T.gleich), ...hot(T.gleich, T.vier)}}} />
      {say(X, 320, sb * life(t, T.vier + 0.3, T.rechne - 0.1, 0.5, 0.3), <>Vier <Marker p={prog(t, T.vier + 0.9, 0.7)}>verschiedene</Marker> Buchstaben</>, TEXT.primary)}
      <Tex tex={`\\cS{${vec([R`\alpha`, R`\beta`, R`\k{c}{\alpha}`, R`\beta`])}} \\k{r}{= \\cK{${vec([R`\gamma`, R`\gamma`, R`\k{d}{\gamma + \delta}`, R`\gamma + \delta`])}}}`} x={X} y={470} size={58} opacity={sb * prog(t, T.li, 0.6)}
        keys={{r: on(T.re), c: hot(T.frage, T.z4), d: hot(T.frage, T.z4)}} />
      <Tex tex={R`\cS{\alpha} = \cK{\gamma} \k{b}{,\quad \cS{\beta} = \cK{\gamma}}`} x={X} y={710} size={60} opacity={sb * prog(t, T.z12 + 1, 0.5)} keys={{b: on(T.z12b)}} />
      {say(X, 780, sb * life(t, T.frage, T.z3 - 0.1, 0.5, 0.3), 'Was folgt aus Zeile drei?', TEXT.primary)}
      <Ring x={X} y={865} p={(t - T.frageEnd - 0.2) / 3} o={sb * life(t, T.frageEnd, T.z3 - 0.1, 0.4, 0.3)} />
      <Tex tex={R`\cK{\gamma} \k{r}{= \cK{\gamma + \delta}} \k{d}{\;\Rightarrow\; \k{e}{\cK{\delta} = 0}}`} x={X} y={820} size={60} opacity={sb * prog(t, T.z3, 0.5)} keys={{r: on(T.z3r), d: on(T.d0)}} rings={{e: {p: prog(t, T.d0 + 0.8, 0.6)}}} />

      {/* b) Seite 2: Ergebnis */}
      <Tex tex={R`\cK{\gamma w_1 + 0 \cdot w_2} = \cK{\gamma w_1}`} x={X} y={250} size={60} opacity={sb2} />
      <Tex tex={R`\text{alle Vielfachen von } \cK{w_1}`} x={X} y={335} size={48} opacity={sb2 * prog(t, T.alle, 0.5)} />
      <Tex tex={R`\cS{U} \cap \cK{W} = \operatorname{span}\Biggl(\cY{${vec(W1)}}\Biggr)`} x={X} y={545} size={56} opacity={sb2 * prog(t, T.basisS, 0.6)} />
      <Tex tex={R`\dim(\cS{U} \cap \cK{W}) = 1`} x={X} y={745} size={60} opacity={sb2 * prog(t, T.basisS + 1.2, 0.6)} />
      <Tex tex={R`\text{Probe:}\;\; \cS{u_1 + u_2} = \cK{w_1}`} x={X} y={860} size={56} opacity={sb2 * prog(t, T.probe, 0.6)} />

      {/* c) */}
      <Tex tex={R`2 + 2 = 4\,?`} x={X} y={245} size={64} opacity={sc * life(t, T.c4, T.formel - 0.1, 0.5, 0.3)} />
      {say(X, 310, sc * life(t, T.fehler, T.formel - 0.1, 0.5, 0.3), <span style={{color: MATH.coral.base}}>typischer Fehler</span>)}
      {say(X, 385, sc * life(t, T.doppelt, T.formel - 0.1, 0.5, 0.3), <>Die <span style={{color: Y}}>Gerade</span> wird doppelt gezählt</>, TEXT.primary)}
      <Tex tex={R`\dim(\cS{U} + \cK{W})`} x={X} y={235} size={56} opacity={sc * prog(t, T.formel, 0.5)} />
      <Tex tex={R`= \dim \cS{U} + \dim \cK{W} - \cY{\dim(U \cap W)}`} x={X} y={325} size={52} opacity={sc * prog(t, T.formel + 0.4, 0.5)} />
      <Tex tex={R`= 2 + 2 - \cY{1} \k{e}{\;=\; 3}`} x={X} y={415} size={60} opacity={sc * prog(t, T.zpz, 0.5)} keys={{e: on(T.drei)}} />
      <Tex tex={R`\cS{U} + \cK{W} = \operatorname{span}\bigl(\cS{u_1}, \cS{u_2}, \k{w}{\cK{w_1}}, \cK{w_2}\bigr)`} x={X} y={555} size={56} opacity={sc * prog(t, T.erz, 0.5)} keys={{w: {opacity: 1 - 0.7 * prog(t, T.streich2, 0.5)}}} rings={{w: {p: life(t, T.streich, T.uebrig, 0.4, 0.4)}}} />
      <Tex tex={R`\cK{w_1} = \cS{u_1 + u_2}`} x={X} y={655} size={56} opacity={sc * prog(t, T.streich, 0.5)} />
      <Tex tex={R`\text{Basis:}\;\; \k{b}{(u_1,\, u_2,\, w_2)}`} x={X} y={790} size={64} opacity={sc * prog(t, T.uebrig, 0.5)} rings={{b: {p: prog(t, T.basis - 0.2, 0.6)}}} />

      {/* d) Seite 1 */}
      <Tex tex={R`\cM{v} = \cS{\alpha u_1 + \beta u_2} + \cK{\delta w_2}`} x={X} y={240} size={64} opacity={sd * prog(t, T.bau, 0.6)} />
      <Tex tex={`\\cM{${vec([1, 2, 3, 4])}} = ${vec([R`\k{a}{\cS{\alpha}}`, R`\k{b}{\cS{\beta}}`, R`\cS{\alpha} + \cK{\delta}`, R`\cS{\beta} + \cK{\delta}`])}`} x={X} y={465} size={58} opacity={sd * prog(t, T.bau + 1.6, 0.6)} />
      <Tex tex={R`\cS{\alpha} = 1 \k{b}{,\quad \cS{\beta} = 2}`} x={X} y={700} size={60} opacity={sd * prog(t, T.y1, 0.5)} keys={{b: on(T.y2)}} />
      <Tex tex={R`1 + \cK{\delta} = 3 \k{r}{\;\Rightarrow\; \cK{\delta} = 2}`} x={X} y={795} size={60} opacity={sd * prog(t, T.y3, 0.5)} keys={{r: on(T.y3e)}} />
      <Tex tex={R`\text{Probe:}\;\; 2 + 2 = 4`} x={X} y={890} size={56} opacity={sd * prog(t, T.y4, 0.5)} />

      {/* d) Seite 2 */}
      <Tex tex={`\\cM{${vec([1, 2, 3, 4])}} = \\cS{${vec([1, 2, 1, 2])}} \\k{w}{+ \\cK{${vec([0, 0, 2, 2])}}}`} x={X} y={325} size={56} opacity={sd2} keys={{w: on(T.antW)}} />
      {say(X + 250, 492, sd2 * prog(t, T.antU + 0.5, 0.5), <span style={{color: MATH.sky.base}}>in U</span>, TEXT.primary, 200)}
      {say(X + 510, 492, sd2 * prog(t, T.antW + 0.5, 0.5), <span style={{color: MATH.coral.base}}>in W</span>, TEXT.primary, 200)}
      <Tex tex={`\\cM{v} = \\cS{${vec([0, 1, 0, 1])}} \\k{w}{+ \\cK{${vec([1, 1, 3, 3])}}}`} x={X} y={808} size={56} opacity={sd2 * prog(t, T.ab + 0.8, 0.6)} keys={{w: on(T.add)}} />
      {say(X, 580, sd2 * prog(t, T.nicht, 0.5), 'Auch richtig:', TEXT.secondary)}

      {/* Beschriftung im Raum */}
      {tag(R`\cS{U}`, [2.45, -1.65, 0], S3 * prog(t, T.bild + 1, 0.5), 10, 40, 56)}
      {tag(R`\cK{W}`, [2.45, 2.45, 2.5], S3 * prog(t, T.bildW + 1, 0.5), -20, -40, 56)}
      {tag(R`\cS{u_1}`, K.u1, S3 * prog(t, T.bild + 1.3, 0.5) * (1 - 0.7 * inD), 22, 34)}
      {tag(R`\cS{u_2}`, K.u2, S3 * prog(t, T.bild + 1.6, 0.5) * (1 - 0.7 * inD), 34, -16)}
      {tag(R`\cK{w_2}`, K.w2, S3 * prog(t, T.bildW + 1.6, 0.5) * (1 - 0.7 * inD), -42, -8)}
      {tag(R`\cK{w_1}`, K.w1, S3 * prog(t, T.gw1 + 0.6, 0.5) * (1 - 0.7 * inD) * (1 - 0.7 * life(t, T.uebrig, T.weg)), 40, 30)}
      {tag(R`\cM{v}`, K.v, S3 * prog(t, T.wegW + 1.1, 0.5), 34, -30, 52)}

      {/* Merke */}
      <Takeaway x={X} y={330} width={900} size={54} label="Erstens" p={clamp((t - T.m1) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Schnitt: gleichsetzen mit <Marker p={prog(t, T.m1 + 2, 0.7)}>vier Buchstaben.</Marker></Takeaway>
      <Takeaway x={X} y={610} width={900} size={54} label="Zweitens" p={clamp((t - T.m2) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Summe: die Dimension des Schnitts <Marker p={prog(t, T.m2 + 1.6, 0.7)}>abziehen.</Marker></Takeaway>

      {t < T.reveal + 1.5 && <TaskTitle t={t} origin={ORIGIN} reveal={T.reveal} topic="Basis & Dimension" title="Was zwei Spanne gemeinsam haben" lead="11 Punkte, Schritt für Schritt gelöst" />}
      {t >= OUTRO && <TaskOutro t={t} at={OUTRO} origin={ORIGIN}>Jetzt du, ohne Hilfe</TaskOutro>}
      {VOICE_READY && <VoiceTrack src={VOICE} clips={CLIPS} />}
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      {[T.wDim + 1.2, T.probe - 0.4, T.basis, T.antW + 2].map((s) => <Sfx key={s} at={s} src="sfx/lock.wav" vol={0.1} />)}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
export {TOTAL};
