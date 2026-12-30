// Lösungsvideo zu L’Hôpital, Aufgabe „Eine Lücke schließen und weiterfragen“ (9 P)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Points, Ring, Sfx, TaskOutro, TaskTitle, VoiceTrack} from '../aufgabe/kit';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {FONT, useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {KeyStyle, Tex} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {f} from './math';
import {BOX, drawScene, hAt, ORIGIN, sceneA, toPx} from './scene';
import {CLIPS, OUTRO, T, TOTAL, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const R = String.raw;
const LIM = (a: string) => R`\lim\limits_{x \to ${a}}`;
const LH = R`\overset{\text{L’H}}{=}`;
const F = R`\dfrac{x}{e^x - 1}`;

export const VideoALH: React.FC = () => {
  useTexFonts();
  const t = useT();
  const on = (at: number, d = 0.5): KeyStyle => ({opacity: prog(t, at, d)});

  const s0 = life(t, T.reveal + 0.4, T.a - 0.2, 0.6, 0.4);
  const sa = life(t, T.a, T.b - 0.2, 0.6, 0.4);
  const sb = life(t, T.b, T.bring - 0.1, 0.6, 0.4);
  const sb2 = life(t, T.bring + 0.3, T.c - 0.2, 0.6, 0.4);
  const sc = life(t, T.c, T.merk - 0.2, 0.6, 0.4);
  const S = sceneA(t);

  const kick = (at: number, out: number, s: string) => <Kicker x={X} y={104} p={life(t, at, out, 0.6, 0.4)}>{s}</Kicker>;
  const tag = (tex: string, p: [number, number], o: number, dx = 0, dy = 0, size = 42) =>
    o > 0.005 && <Tex tex={tex} x={p[0] + dx} y={p[1] + dy} align={0.5} size={size} opacity={o} />;
  const say = (y: number, p: number, children: React.ReactNode, color: string = TEXT.secondary, w = 1080) => (
    <Lead x={X} y={y} size={40} width={w} p={p} color={color}>{children}</Lead>
  );
  const part = (i: number, y: number, l: string, s: string, pts: string) => (
    <div key={l} style={{position: 'absolute', left: X, top: y, width: 960, display: 'flex', gap: 26, fontFamily: FONT.body, fontSize: 42, fontWeight: 600, color: TEXT.primary, opacity: s0 * prog(t, T.teile - 0.6 + 0.3 * i, 0.5)}}>
      <span style={{color: MATH.yellow.base, width: 44}}>{l}</span>
      <span style={{flex: 1}}>{s}</span>
      <span style={{color: TEXT.secondary}}>{pts}</span>
    </div>
  );
  const type = (y: number, tex: string, o: number) => <Tex tex={R`\text{Typ } \cY{${tex}}`} x={1035} y={y} size={48} opacity={o} />;
  const h = hAt(t);

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1440, 440]} />
      <Canvas3D t={t} draw={drawScene} />
      <Points t={t} total={9} got={[[T.c1 + 0.6, 2], [T.bEnd, 4], [T.unend, 3]]} o={life(t, T.a, T.merk, 0.6, 0.5)} />

      {kick(T.reveal + 0.6, T.a - 0.2, 'Die Aufgabe')}
      {kick(T.a, T.b - 0.2, 'a) Die Lücke schließen')}
      {kick(T.b, T.bring - 0.1, 'b) Differenzenquotient')}
      {kick(T.bring + 0.3, T.c - 0.2, 'b) Zwei Runden L’Hôpital')}
      {kick(T.c, T.merk - 0.2, 'c) Die beiden Enden')}
      {kick(T.merk, OUTRO, 'Für die Klausur')}

      {/* Aufgabe */}
      <Tex tex={R`f(x) = \begin{cases} \dfrac{x}{e^x-1} & x \ne 0 \\[14pt] \cY{c} & x = 0 \end{cases}`} x={X} y={350} size={64} opacity={s0} />
      {part(0, 570, 'a)', 'Welches c macht f in 0 stetig?', '2 P')}
      {part(1, 660, 'b)', 'Differenzierbar in 0? Ableitung dort?', '4 P')}
      {part(2, 750, 'c)', 'Grenzwerte an beiden Enden', '3 P')}

      {/* a) */}
      <Tex tex={R`${LIM('0')} f(x) \k{r}{\;=\; f(0)}\k{c}{\;=\; \cY{c}}`} x={X} y={235} size={60} opacity={sa * prog(t, T.grenz, 0.6)} keys={{r: on(T.gleichF), c: on(T.derC)}} />
      <Tex tex={R`${F} \k{o}{\;\;\longrightarrow\;\; \dfrac{0}{\k{u}{1 - 1}}}`} x={X} y={400} size={56} opacity={sa * prog(t, T.setz, 0.6)} keys={{o: on(T.oben0), u: on(T.unten0)}} />
      <Tex tex={R`\text{Typ } \cY{\tfrac{0}{0}} \k{d}{\;\Rightarrow\; \text{L’Hôpital erlaubt}}`} x={X} y={535} size={52} opacity={sa * prog(t, T.typ, 0.5)} keys={{d: on(T.denn)}} />
      {say(620, sa * prog(t, T.leite, 0.5), <>Zähler und Nenner <span style={{color: TEXT.primary}}>getrennt</span> ableiten</>)}
      <Tex tex={R`${LIM('0')} ${F} ${LH} ${LIM('0')} \dfrac{1}{\k{u}{e^x}} \k{e}{\;=\; \cY{1}}`} x={X} y={760} size={56} opacity={sa * prog(t, T.oben1, 0.5)} keys={{u: on(T.untenE), e: on(T.lim1)}} />
      <Tex tex={R`\k{c}{c = 1}`} x={X + 8} y={915} size={64} opacity={sa * prog(t, T.c1, 0.5)} marks={{c: prog(t, T.c1 + 0.5, 0.7)}} />

      {/* b) Differenzenquotient */}
      <Tex tex={R`f(x) = ${F}\;\; (x \ne 0), \qquad \cY{f(0) = 1}`} x={X} y={250} size={54} opacity={sb * prog(t, T.regeln + 1.2, 0.6)} />
      <Tex tex={R`\dfrac{f(x) - f(0)}{x - 0} \k{r}{\;=\; \dfrac{f(x) - \cY{1}}{x}}`} x={X} y={430} size={58} opacity={sb * prog(t, T.dq, 0.6)} keys={{r: on(T.dq2)}} />
      <Tex tex={R`\dfrac{f(x) - \cY{1}}{x} \;=\; \dfrac{\;\dfrac{x}{e^x - 1} - \cY{1}\;}{x}`} x={X} y={640} size={58} opacity={sb * prog(t, T.ein, 0.6)} />
      {say(790, sb * life(t, T.frage, T.bring, 0.5, 0.3), 'Was tun mit dem Doppelbruch?', TEXT.primary)}
      <Ring x={X} y={870} p={(t - T.frageEnd - 0.2) / 3} o={sb * life(t, T.frageEnd, T.bring - 0.1, 0.4, 0.3)} />

      {/* b) zwei Runden */}
      <Tex tex={R`${LIM('0')} \dfrac{f(x) - 1}{x} \k{r}{\;=\; ${LIM('0')} \dfrac{x - e^x + 1}{\k{n}{x\,(e^x - 1)}}}`} x={X} y={240} size={54} opacity={sb2} keys={{r: on(T.zae + 0.4), n: on(T.nen)}} />
      {type(240, R`\tfrac{0}{0}`, sb2 * prog(t, T.typ1, 0.5))}
      <Tex tex={R`${LH} ${LIM('0')} \dfrac{1 - e^x}{\k{n}{e^x - 1 + x\,e^x}}`} x={X} y={410} size={54} opacity={sb2 * prog(t, T.r1z + 0.3, 0.5)} keys={{n: on(T.r1n)}} />
      {type(410, R`\tfrac{0}{0}`, sb2 * prog(t, T.typ2, 0.5))}
      <Tex tex={R`${LH} ${LIM('0')} \dfrac{-e^x}{\k{n}{2e^x + x\,e^x}}`} x={X} y={580} size={54} opacity={sb2 * prog(t, T.r2z, 0.5)} keys={{n: on(T.r2n)}} />
      <Tex tex={R`= ${LIM('0')} \dfrac{-1}{2 + x} \k{e}{\;=\; \cK{-\dfrac12}}`} x={X} y={750} size={54} opacity={sb2 * prog(t, T.r3, 0.5)} keys={{e: on(T.r3e)}} />
      <Tex tex={R`\cK{f'(0) = -\tfrac12} \text{, also differenzierbar}`} x={X} y={905} size={50} opacity={sb2 * prog(t, T.reell + 0.4, 0.5)} />

      {/* c) die Enden */}
      <Tex tex={R`${LIM(R`\infty`)} ${F} \k{r}{${LH} ${LIM(R`\infty`)} \dfrac{1}{e^x}}\k{e}{\;=\; \cM{0}}`} x={X} y={250} size={56} opacity={sc * prog(t, T.plus, 0.5)} keys={{r: on(T.plusR), e: on(T.plus0)}} />
      <Tex tex={R`\text{Typ } \cY{\tfrac{\infty}{\infty}} \k{d}{\;\Rightarrow\; \text{L’Hôpital erlaubt}}`} x={X} y={385} size={52} opacity={sc * prog(t, T.plusT - 0.6, 0.5)} keys={{d: on(T.erlaubt)}} />
      <Tex tex={R`${LIM(R`-\infty`)} ${F} \k{e}{\;=\; \cM{\infty}}`} x={X} y={565} size={56} opacity={sc * prog(t, T.minus, 0.5)} keys={{e: on(T.unend + 0.5)}} />
      <Tex tex={R`\k{z}{x \to -\infty}\k{n}{, \quad e^x - 1 \to -1}`} x={X} y={695} size={52} opacity={sc} keys={{z: on(T.minZ), n: on(T.minN)}} />
      <Tex tex={R`\text{Nicht unbestimmt}\k{d}{\;\Rightarrow\; \cY{\text{Regel verboten}}}`} x={X} y={785} size={52} opacity={sc * prog(t, T.nicht, 0.5)} keys={{d: on(T.verboten)}} />
      <Tex tex={R`f(-10) = \dfrac{-10}{e^{-10} - 1} \approx \dfrac{-10}{-1} \approx 10`} x={X} y={905} size={50} opacity={sc * life(t, T.riesig, T.trotz - 0.1, 0.5, 0.3)} />
      <Tex tex={R`${LIM(R`-\infty`)} \dfrac{1}{e^x} = \infty \k{v}{\;:\; \cY{\text{Begründung falsch}}}`} x={X} y={905} size={50} opacity={sc * prog(t, T.trotz + 0.4, 0.5)} keys={{v: on(T.zufall)}} />

      {/* Beschriftung am Graphen */}
      <Tex tex="x" x={BOX.x1 - 8} y={toPx(t, 0, 0)[1] + 34} align={1} size={38} color={MATH.mist.base} opacity={S * (1 - life(t, T.dq, T.c + 1.5, 0.5, 0.6))} />
      {tag(R`\cS{f(x)}`, toPx(t, 2, f(2)), S * life(t, T.reveal + 2, T.dq, 0.5, 0.4), 70, -52)}
      {tag(R`1`, toPx(t, 0, 1), S * prog(t, T.c1 + 0.8, 0.5) * (1 - prog(t, T.c, 0.6)), -40, 26, 40)}
      {tag(R`\cY{c}`, toPx(t, 0, 1), S * life(t, T.derC, T.c1 + 0.4, 0.4, 0.4), 40, -34, 46)}
      {h > 0.35 && tag(R`x`, toPx(t, h, 0), S * life(t, T.zweiter + 0.3, T.rueckt + 3, 0.4, 0.4), 0, 34, 38)}
      <Tex tex={R`\cL{\text{Steigung } \tfrac{f(x) - 1}{x}}`} x={(BOX.x0 + BOX.x1) / 2} y={920} align={0.5} size={46} opacity={S * life(t, T.zweiter + 0.5, T.tang, 0.5, 0.4)} />
      <Tex tex={R`\cK{\text{Tangente}}\k{m}{\cK{\text{, Steigung } {-\tfrac12}}}`} x={BOX.x0 + 20} y={920} size={46} opacity={S * life(t, T.tang + 1, T.c - 0.1, 0.5, 0.4)} keys={{m: on(T.r3e)}} />
      <Tex tex={R`y = -x`} x={BOX.x0 + 20} y={690} size={40} color={MATH.chalk.base} opacity={0.8 * S * life(t, T.riesig + 1, T.merk, 0.5, 0.4)} />

      {/* Merke */}
      <Takeaway x={X} y={330} width={1000} size={54} label="Erstens" p={clamp((t - T.m1) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Vor jedem L’Hôpital den <Marker p={prog(t, T.m1 + 1, 0.7)}>Typ hinschreiben.</Marker></Takeaway>
      <Takeaway x={X} y={610} width={1000} size={54} label="Zweitens" p={clamp((t - T.m2) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>An der geflickten Stelle nimmst du den <Marker p={prog(t, T.m2 + 1.6, 0.7)}>Differenzenquotienten.</Marker></Takeaway>

      {t < T.reveal + 1.5 && <TaskTitle t={t} origin={ORIGIN} reveal={T.reveal} topic="Regel von L’Hôpital" title="Eine Lücke schließen und weiterfragen" lead="9 Punkte, Schritt für Schritt gelöst" />}
      {t >= OUTRO && <TaskOutro t={t} at={OUTRO} origin={ORIGIN}>Jetzt du, ohne Hilfe</TaskOutro>}
      {VOICE_READY && <VoiceTrack src={VOICE} clips={CLIPS} />}
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      {[T.c1 + 0.6, T.bEnd, T.unend].map((s) => <Sfx key={s} at={s} src="sfx/lock.wav" vol={0.1} />)}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
export {TOTAL};
