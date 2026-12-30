// Lösungsvideo zu Determinanten, Aufgabe „Vier Zeilen und ein Buchstabe“ (8 P)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Points, Ring, Sfx, TaskOutro, TaskTitle, VoiceTrack} from '../aufgabe/kit';
import {FONT, useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {KeyStyle, Tex, useAnchors} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {Graph, ORIGIN} from './Graph';
import './math';
import {CLIPS, OUTRO, T, TOTAL, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const X2 = 945;
const R = String.raw;
const pm = (s: string) => R`\begin{pmatrix}` + s + R`\end{pmatrix}`;
const vm = (s: string) => R`\begin{vmatrix}` + s + R`\end{vmatrix}`;
// breite Spalten, damit unter jeder die Summe Platz hat
const wide = vm([['a', '1', '1', '0'], ['1', 'a', '0', '1'], ['1', '0', 'a', '1'], [R`\k{c1}{0}`, R`\k{c2}{1}`, R`\k{c3}{1}`, R`\k{c4}{a}`]].map((r) => r.map((e) => R`\;${e}\;`).join('&')).join(R`\\`));
const REST = R`1&a&0&1\\1&0&a&1\\0&1&1&a`;

export const VideoADE: React.FC = () => {
  useTexFonts();
  const t = useT();
  const {reg, at} = useAnchors();
  const on = (a: number, d = 0.5): KeyStyle => ({opacity: prog(t, a, d)});
  const hot = (a: number, out: number, c: string): KeyStyle | undefined => (t >= a && t < out ? {ink: c} : undefined);

  const s0 = life(t, T.reveal + 0.4, T.a - 0.2, 0.6, 0.4);
  const sa = life(t, T.a, T.p2 - 0.1, 0.6, 0.4);
  const s2 = life(t, T.p2 + 0.3, T.p3 - 0.1, 0.6, 0.4);
  const s3 = life(t, T.p3 + 0.3, T.b - 0.1, 0.6, 0.4);
  const sb = life(t, T.b, T.c - 0.2, 0.6, 0.4);
  const sc = life(t, T.c, T.merk - 0.2, 0.6, 0.4);

  const kick = (a: number, out: number, s: string) => <Kicker x={X} y={104} p={life(t, a, out, 0.6, 0.4)}>{s}</Kicker>;
  const say = (y: number, p: number, children: React.ReactNode, color: string = TEXT.secondary, x = X, w = 900) => (
    <Lead x={x} y={y} size={40} width={w} p={p} color={color}>{children}</Lead>
  );
  const part = (i: number, y: number, l: string, s: React.ReactNode, pts: string) => (
    <div key={l} style={{position: 'absolute', left: 1000, top: y, width: 824, display: 'flex', gap: 26, fontFamily: FONT.body, fontSize: 42, fontWeight: 600, color: TEXT.primary, opacity: s0 * prog(t, T.teile - 0.3 + 0.3 * i, 0.5)}}>
      <span style={{color: MATH.yellow.base, width: 44}}>{l}</span>
      <span style={{flex: 1}}>{s}</span>
      <span style={{color: TEXT.secondary}}>{pts}</span>
    </div>
  );
  const Y1: Record<string, KeyStyle | undefined> = Object.fromEntries(['r1', 'r2', 'r3', 'r4', 'q1', 'q2', 'q3', 'q4'].map((k) => [k, hot(k[0] === 'r' ? T.z14 : T.z23, T.frei, k[0] === 'r' ? MATH.yellow.base : MATH.lavender.base)]));

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1440, 440]} />
      <Graph t={t} />
      <Points t={t} total={8} got={[[T.aEnd, 5], [T.bEnd, 1], [T.zwei, 2]]} o={life(t, T.a, T.merk, 0.6, 0.5)} />

      {kick(T.reveal + 0.6, T.a - 0.2, 'Die Aufgabe')}
      {kick(T.a, T.p2 - 0.1, 'a) Einen Faktor finden')}
      {kick(T.p2 + 0.3, T.p3 - 0.1, 'a) Nullen erzeugen')}
      {kick(T.p3 + 0.3, T.b - 0.1, 'a) Der Rest')}
      {kick(T.b, T.c - 0.2, 'b) Invertierbar?')}
      {kick(T.c, T.merk - 0.2, 'c) Das Gleichungssystem')}
      {kick(T.merk, OUTRO, 'Für die Klausur')}

      {/* Aufgabe */}
      <Tex tex={`A_a = ${pm(R`a&1&1&0\\1&a&0&1\\1&0&a&1\\0&1&1&a`)}`} x={X} y={470} size={72} opacity={s0} />
      {part(0, 340, 'a)', 'Formel für die Determinante', '5 P')}
      {part(1, 440, 'b)', 'Wann invertierbar?', '1 P')}
      {part(2, 540, 'c)', 'Alle Lösungen für a = 0', '2 P')}

      {/* a) Seite 1: Spaltensummen */}
      <Tex tex={R`\det A_a = ` + wide} x={X} y={340} size={56} opacity={sa} onRects={reg('w')} />
      <Tex tex={R`\text{Zu zeigen: }\; a^2(a-2)(a+2)`} x={985} y={340} size={54} opacity={sa * life(t, T.beh, T.add - 0.3, 0.6, 0.4)} />
      {say(560, sa * life(t, T.sarrus, T.poly - 0.1, 0.5, 0.3), <>Sarrus gilt <span style={{color: MATH.coral.base}}>nur bei drei Zeilen</span></>)}
      {say(560, sa * life(t, T.poly, T.such - 0.1, 0.5, 0.3), <>Sofort entwickeln: <span style={{color: MATH.coral.base}}>Polynom vierten Grades</span></>)}
      {say(560, sa * life(t, T.such, T.zaehl - 0.1, 0.5, 0.3), 'Erst einen Faktor suchen', TEXT.primary)}
      {say(560, sa * life(t, T.zaehl, T.summe - 0.1, 0.5, 0.3), 'Summe jeder Spalte = ?', TEXT.primary)}
      <Ring x={X} y={650} p={(t - T.frageEnd - 0.2) / 3} o={sa * life(t, T.frageEnd, T.summe - 0.1, 0.4, 0.3)} />
      <Tex tex={R`\text{Summe:}`} x={X} y={566} size={44} color={TEXT.secondary} opacity={sa * prog(t, T.summe, 0.5)} />
      {['c1', 'c2', 'c3', 'c4'].map((k, i) => {
        const q = at('w', k);
        return q && <Tex key={k} tex={R`\cK{a+2}`} x={q[0]} y={566} align={0.5} size={39} opacity={sa * prog(t, T.summe + 0.3 + 0.35 * i, 0.5)} />;
      })}
      {say(690, sa * prog(t, T.add, 0.6), 'Zeilen II, III und IV zu Zeile I addieren', TEXT.primary)}
      {say(750, sa * prog(t, T.gleich, 0.6), 'Die Determinante bleibt gleich.')}
      <Tex tex={'= ' + vm(R`\cK{a+2}&\cK{a+2}&\cK{a+2}&\cK{a+2}\\` + REST)} x={985} y={340} size={50} opacity={sa * prog(t, T.oben, 0.6)} />
      <Tex tex={R`= \k{f}{\cK{(a+2)}}\; ` + vm(R`1&1&1&1\\` + REST)} x={985} y={730} size={54} opacity={sa * prog(t, T.fak, 0.6)} rings={{f: {p: life(t, T.fak + 0.6, T.einsen), color: MATH.coral.base}}} />

      {/* a) Seite 2: Nullen */}
      <Tex tex={R`\cK{(a+2)}\; ` + vm(R`\k{a1}{1}&1&1&1\\\k{a2}{1}&a&0&1\\\k{a3}{1}&0&a&1\\\k{a4}{0}&1&1&a`)} x={X} y={340} size={56} opacity={s2}
        keys={Object.fromEntries(['a1', 'a2', 'a3', 'a4'].map((k) => [k, hot(T.zieh, T.eins, MATH.yellow.base)]))} />
      {say(530, s2 * life(t, T.zieh + 0.3, T.entw - 0.1, 0.5, 0.3), <><span style={{color: MATH.yellow.base}}>Spalte 1</span> von den anderen abziehen</>, TEXT.primary)}
      {say(590, s2 * life(t, T.auch, T.entw - 0.1, 0.5, 0.3), 'Die Determinante bleibt gleich.')}
      <Tex tex={R`= \cK{(a+2)}\; ` + vm(R`\k{e}{1}&0&0&0\\1&a-1&-1&0\\1&-1&a-1&0\\0&1&1&a`)} x={X2} y={340} size={52} opacity={s2 * prog(t, T.auch - 0.4, 0.6)} keys={{e: hot(T.eins, T.drei, MATH.yellow.base)}} />
      <Tex tex={R`= \cK{(a+2)} \cdot ` + vm(R`a-1&-1&\k{o1}{0}\\-1&a-1&\k{o2}{0}\\1&1&\k{o3}{a}`)} x={X} y={720} size={54} opacity={s2 * prog(t, T.drei, 0.6)}
        keys={{o1: hot(T.letzte, T.p3, MATH.mint.base), o2: hot(T.letzte, T.p3, MATH.mint.base), o3: hot(T.letzte, T.p3, MATH.mint.base)}} rings={{o3: {p: life(t, T.plus, T.vorn + 1), color: MATH.mint.base}}} />
      <Tex tex={R`= \cK{(a+2)} \cdot \cM{a} \cdot ` + vm(R`a-1&-1\\-1&a-1`)} x={X2 + 35} y={720} size={54} opacity={s2 * prog(t, T.vorn, 0.6)} />

      {/* a) Seite 3: der Rest */}
      <Tex tex={R`\det A_a = \cK{(a+2)} \cdot \cM{a} \cdot ` + vm(R`a-1&-1\\-1&a-1`)} x={X} y={260} size={60} opacity={s3} />
      <Tex tex={vm(R`\k{d1}{a-1}&\k{g1}{-1}\\\k{g2}{-1}&\k{d2}{a-1}`) + R`\k{r}{\;= (a-1)^2 - 1}`} x={X} y={470} size={60} opacity={s3 * prog(t, T.dia, 0.6)}
        keys={{r: on(T.diaE), d1: hot(T.dia, T.aus, MATH.yellow.base), d2: hot(T.dia, T.aus, MATH.yellow.base), g1: hot(T.dia + 0.6, T.aus, MATH.lavender.base), g2: hot(T.dia + 0.6, T.aus, MATH.lavender.base)}} />
      <Tex tex={R`= a^2 - 2a + 1 - 1 = a^2 - 2a`} x={X} y={605} size={60} opacity={s3 * prog(t, T.aus, 0.6)} />
      <Tex tex={R`= \cM{a}\,\cS{(a-2)}`} x={X} y={700} size={60} opacity={s3 * prog(t, T.prod, 0.6)} />
      <Tex tex={R`\det A_a = \cK{(a+2)} \cdot \cM{a} \cdot \cM{a}\,\cS{(a-2)} \k{e}{\;= \k{m}{a^2(a-2)(a+2)}}`} x={X} y={835} size={64} opacity={s3 * prog(t, T.zus, 0.6)} keys={{e: on(T.genau)}} rings={{m: {p: prog(t, T.genau + 0.8, 0.8)}}} />

      {/* b) */}
      <Tex tex={R`A_a \text{ invertierbar} \k{r}{\;\Leftrightarrow\; \det A_a \neq 0}`} x={X} y={270} size={56} opacity={sb * prog(t, T.b + 0.6, 0.6)} keys={{r: on(T.nn - 0.2)}} />
      <Tex tex={R`\det A_a = \cM{a^2}\,\cS{(a-2)}\,\cK{(a+2)}`} x={X} y={400} size={60} opacity={sb * prog(t, T.kurve, 0.6)} />
      <Tex tex={R`= 0 \text{ bei } \k{n1}{\cK{-2}}\k{n2}{,\;\; \cM{0}}\k{n3}{,\;\; \cS{2}}`} x={X} y={500} size={60} opacity={sb * prog(t, T.fnull, 0.6)} keys={{n1: on(T.n1 + 0.3), n2: on(T.n2), n3: on(T.n3 + 0.2)}} />
      {say(620, sb * prog(t, T.alle, 0.6), <>Invertierbar für alle a <Marker p={prog(t, T.alle + 1, 0.7)}>außer −2, 0 und 2</Marker></>, TEXT.primary)}
      {say(710, sb * prog(t, T.verg, 0.6), <>Die <span style={{color: MATH.mint.base}}>0</span> steckt im Faktor <span style={{color: MATH.mint.base}}>a²</span></>)}

      {/* c) */}
      <Tex tex={R`\det A_0 = 0 \k{r}{\;\Rightarrow\; \text{mehr als } x = 0}`} x={X} y={270} size={56} opacity={sc * life(t, T.c + 1, T.setz - 0.1, 0.6, 0.3)} keys={{r: on(T.mehr)}} />
      <Tex tex={pm(R`\k{r1}{0}&\k{r2}{1}&\k{r3}{1}&\k{r4}{0}\\\k{q1}{1}&\k{q2}{0}&\k{q3}{0}&\k{q4}{1}\\\k{q1}{1}&\k{q2}{0}&\k{q3}{0}&\k{q4}{1}\\\k{r1}{0}&\k{r2}{1}&\k{r3}{1}&\k{r4}{0}`) + pm(R`x_1\\x_2\\x_3\\x_4`) + '= 0'} x={X} y={315} size={50} opacity={sc * prog(t, T.setz, 0.6)} keys={Y1} />
      <Tex tex={R`\cY{x_2 + x_3 = 0} \k{r}{\;\Rightarrow\; x_2 = -\cY{s}}`} x={X} y={510} size={56} opacity={sc * prog(t, T.g1, 0.6)} keys={{r: on(T.x2)}} />
      <Tex tex={R`\cL{x_1 + x_4 = 0} \k{r}{\;\Rightarrow\; x_1 = -\cL{r}}`} x={X} y={592} size={56} opacity={sc * prog(t, T.g2, 0.6)} keys={{r: on(T.x1)}} />
      {say(645, sc * life(t, T.vier, T.s - 0.1, 0.6, 0.3), <>4 Unbekannte, 2 Gleichungen<span style={{opacity: prog(t, T.frei, 0.5), color: MATH.yellow.base}}>: zwei sind frei</span></>)}
      <Tex tex={R`\text{frei: }\; x_3 = \cY{s}\k{r}{,\;\; x_4 = \cL{r}}`} x={X} y={675} size={56} opacity={sc * life(t, T.s, T.sort - 0.1, 0.5, 0.3)} keys={{r: on(T.r)}} />
      <Tex tex={'x = \\cY{s}' + pm(R`0\\-1\\1\\0`) + ' + \\cL{r}' + pm(R`-1\\0\\0\\1`) + R`\k{q}{,\;\; s, r \in \mathbb{R}}`} x={X} y={778} size={48} opacity={sc * prog(t, T.sort, 0.6)} />
      {say(925, sc * prog(t, T.nurEine, 0.6), <><Marker p={prog(t, T.nurEine + 0.3, 0.7)}>Zwei Richtungen</Marker> angeben, nicht eine</>, TEXT.primary)}

      {/* Merke */}
      <Takeaway x={X} y={330} width={900} size={54} label="Erstens" p={clamp((t - T.m1) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Zuerst die <Marker p={prog(t, T.m1 + 1.6, 0.7)}>Summen</Marker> der Zeilen und Spalten prüfen.</Takeaway>
      <Takeaway x={X} y={610} width={900} size={54} label="Zweitens" p={clamp((t - T.m2) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Gefundene Faktoren <Marker p={prog(t, T.m2 + 0.8, 0.7)}>stehen lassen.</Marker></Takeaway>

      {t < T.reveal + 1.5 && <TaskTitle t={t} origin={ORIGIN} reveal={T.reveal} topic="Determinanten berechnen" title="Vier Zeilen und ein Buchstabe" lead="8 Punkte, Schritt für Schritt gelöst" />}
      {t >= OUTRO && <TaskOutro t={t} at={OUTRO} origin={ORIGIN}>Jetzt du, ohne Hilfe</TaskOutro>}
      {VOICE_READY && <VoiceTrack src={VOICE} clips={CLIPS} />}
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      {[T.aEnd, T.bEnd, T.zwei].map((s) => <Sfx key={s} at={s} src="sfx/lock.wav" vol={0.1} />)}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
export {TOTAL};
