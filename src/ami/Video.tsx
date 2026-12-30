// Lösungsvideo zu Mehrfachintegralen, Aufgabe „Erst zeichnen, dann tauschen“ (7 P)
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
import './math';
import {drawScene, ORIGIN, pa, pb, sceneA, sceneB, Y0} from './scene';
import {CLIPS, OUTRO, T, TOTAL, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const R = String.raw;
const I = (a: string, b: string) => R`\displaystyle\int_{${a}}^{${b}}\!`;
const IA = R`${I('0', '1')}${I(R`\cL{\sqrt{x}}`, R`\cL{1}`)} \cos(y^3)\,\k{dy}{dy}\,dx`;
const IB = R`${I('0', '1')}${I(R`\cL{x}`, R`\cL{2-x}`)} f(x, y)\,dy\,dx`;
const NEW = R`\cK{${I('0', '1')}${I('0', 'y')} f\,dx\,dy} \k{p}{\;+\; \cM{${I('1', '2')}${I('0', '2-y')} f\,dx\,dy}}`;

export const VideoAMI: React.FC = () => {
  useTexFonts();
  const t = useT();
  const on = (at: number, d = 0.5): KeyStyle => ({opacity: prog(t, at, d)});

  const s0 = life(t, T.reveal + 0.4, T.a - 0.2, 0.6, 0.4);
  const s1 = life(t, T.a, T.er - 0.1, 0.6, 0.4);
  const s2 = life(t, T.er + 0.3, T.neu - 0.1, 0.5, 0.4);
  const s3 = life(t, T.neu + 0.3, T.b - 0.2, 0.5, 0.4);
  const s4 = life(t, T.b, T.probe - 0.1, 0.6, 0.4);
  const s5 = life(t, T.probe + 0.3, T.merk - 0.2, 0.6, 0.4);
  const SA = sceneA(t);
  const SB = sceneB(t);

  const kick = (at: number, out: number, s: string) => <Kicker x={X} y={104} p={life(t, at, out, 0.6, 0.4)}>{s}</Kicker>;
  const tag = (tex: string, p: [number, number], o: number, dx = 0, dy = 0, size = 40, align = 0.5) =>
    o > 0.005 && <Tex tex={tex} x={p[0] + dx} y={p[1] + dy} align={align} size={size} opacity={o} />;
  const say = (y: number, p: number, children: React.ReactNode, color: string = TEXT.secondary, w = 1040) => (
    <Lead x={X} y={y} size={40} width={w} p={p} color={color}>{children}</Lead>
  );
  const part = (y: number, l: string, s: string, pts: string) => (
    <div style={{position: 'absolute', left: X, top: y, width: 1500, display: 'flex', gap: 26, fontFamily: FONT.body, fontSize: 42, fontWeight: 600, color: TEXT.primary, opacity: s0}}>
      <span style={{color: MATH.yellow.base, width: 44}}>{l}</span>
      <span style={{flex: 1}}>{s}</span>
      <span style={{color: TEXT.secondary, opacity: prog(t, T.punkte, 0.5)}}>{pts}</span>
    </div>
  );

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1440, 440]} />
      <Canvas3D t={t} draw={drawScene} />
      <Points t={t} total={7} got={[[T.ungef, 4], [T.jeden, 3]]} o={life(t, T.a, T.merk, 0.6, 0.5)} />

      {kick(T.reveal + 0.6, T.a - 0.2, 'Die Aufgabe')}
      {kick(T.a, T.dreh - 0.1, 'a) Gebiet ablesen')}
      {kick(T.dreh + 0.3, T.neu - 0.1, 'a) Streifen umdrehen')}
      {kick(T.neu + 0.3, T.b - 0.2, 'a) Neu integrieren')}
      {kick(T.b, T.probe - 0.1, 'b) Ein Integral wird zu zwei')}
      {kick(T.probe + 0.3, T.merk - 0.2, 'b) Probe über die Fläche')}
      {kick(T.merk, OUTRO, 'Für die Klausur')}

      {/* Aufgabe */}
      {part(260, 'a)', 'Berechne:', '4 P')}
      <Tex tex={R`${I('0', '1')}${I(R`\sqrt{x}`, '1')} \cos(y^3)\,dy\,dx`} x={X + 70} y={425} size={64} opacity={s0} />
      {part(570, 'b)', 'Vertausche die Reihenfolge der Integration:', '3 P')}
      <Tex tex={R`${I('0', '1')}${I('x', '2-x')} f(x, y)\,dy\,dx`} x={X + 70} y={735} size={64} opacity={s0} />

      {/* a) warum tauschen, dann Gebiet */}
      <Tex tex={IA} x={X} y={260} size={60} opacity={s1} keys={{dy: t > T.a + 1.5 && t < T.lies ? {ink: MATH.yellow.base} : undefined}} />
      {say(385, s1 * life(t, T.keine, T.lies - 0.1, 0.5, 0.4), 'Nach y gibt es keine elementare Stammfunktion.')}
      <Tex tex={R`\text{Zur Substitution fehlt der Faktor } \cK{y^2}\text{.}`} x={X} y={490} size={50} opacity={s1 * life(t, T.subst, T.lies - 0.1, 0.5, 0.4)} />
      {say(555, s1 * life(t, T.signal, T.lies - 0.1, 0.5, 0.4), <>Signal: <Marker p={prog(t, T.signal + 1.2, 0.7)}>Reihenfolge tauschen</Marker></>, TEXT.primary)}
      <Tex tex={R`0 \le x \le 1`} x={X} y={420} size={60} opacity={s1 * prog(t, T.xl, 0.5)} />
      <Tex tex={R`\cL{\sqrt{x}} \le y \le \cL{1}`} x={X} y={510} size={60} opacity={s1 * prog(t, T.yl, 0.5)} />
      {say(580, s1 * life(t, T.ueber, T.dreh - 0.1, 0.5, 0.4), <>Das Gebiet liegt <span style={{color: MATH.sky.base}}>über der Kurve</span>.</>)}
      <Tex tex={R`y \text{ fest:}\quad \k{a}{\cK{0} \le x \le}\k{b}{\; \cK{?}}`} x={X} y={640} size={60} opacity={s1 * prog(t, T.dreh + 1, 0.5)} keys={{a: on(T.links + 1), b: on(T.frage)}} />
      <Ring x={X} y={715} p={(t - T.frageEnd - 0.2) / 3} o={s1 * life(t, T.frageEnd, T.er - 0.1, 0.4, 0.3)} />

      {/* a) neue Grenzen */}
      <Tex tex={R`y = \sqrt{x} \k{r}{\;\Rightarrow\; \cK{x = y^2}}`} x={X} y={250} size={60} opacity={s2 * prog(t, T.quad, 0.5)} keys={{r: on(T.quadE)}} />
      <Tex tex={R`0 \le y \le 1`} x={X} y={390} size={60} opacity={s2 * prog(t, T.aussen, 0.5)} />
      <Tex tex={R`\cK{0 \le x \le y^2}`} x={X} y={485} size={60} opacity={s2 * prog(t, T.quadE + 0.6, 0.5)} />

      {/* a) integrieren */}
      <Tex tex={R`${I('0', '1')}${I(R`\cK{0}`, R`\cK{y^2}`)} \cos(y^3)\,dx\,dy`} x={X} y={250} size={56} opacity={s3} />
      <Tex tex={R`= ${I('0', '1')} \k{f}{\cK{y^2}} \cos(y^3)\,dy`} x={X} y={448} size={56} opacity={s3 * prog(t, T.mal, 0.5)} rings={{f: {p: life(t, T.genau, T.stamm), color: MATH.coral.base}}} />
      <Tex tex={R`= \Bigl[\tfrac13 \sin(y^3)\Bigr]_0^1 \k{e}{\;=\; \tfrac13 \sin 1}\k{z}{\;\approx\; \cY{0{,}28}}`} x={X} y={615} size={56} opacity={s3 * prog(t, T.stamm, 0.5)} keys={{e: on(T.grenz), z: on(T.ungef)}} />
      <Tex tex={R`\text{Kontrolle: } \bigl(\tfrac13 \sin(y^3)\bigr)' = \tfrac13 \cos(y^3) \cdot 3y^2`} x={X} y={750} size={50} opacity={s3 * life(t, T.leite, T.passt - 0.1, 0.5, 0.4)} />
      {say(825, s3 * life(t, T.bogen, T.passt - 0.1, 0.5, 0.4), <>Taschenrechner auf <span style={{color: TEXT.primary}}>Bogenmaß</span> stellen</>)}
      <Tex tex={R`\text{Fläche } = \tfrac13 \k{c}{\;,\quad \cos(y^3) \le 1}`} x={X} y={750} size={54} opacity={s3 * prog(t, T.passt + 0.8, 0.5)} keys={{c: on(T.hoechst)}} />
      <Tex tex={R`\Rightarrow\; \text{Ergebnis} < \tfrac13 \k{s}{\;:\quad 0{,}28 < 0{,}33}`} x={X} y={850} size={54} opacity={s3 * prog(t, T.muss, 0.5)} keys={{s: on(T.stimmt)}} />

      {/* b) */}
      <Tex tex={IB} x={X} y={260} size={60} opacity={s4} />
      <Tex tex={R`\cL{x} \le y\k{r}{ \le \cL{2 - x}}`} x={X} y={420} size={60} opacity={s4 * life(t, T.g1, T.unten - 0.5, 0.5, 0.4)} keys={{r: on(T.g2)}} />
      <Tex tex={R`\text{Ecken: } (0, 0),\; (1, 1),\; (0, 2)`} x={X} y={520} size={52} opacity={s4 * life(t, T.ecken + 1, T.unten - 0.5, 0.5, 0.4)} />
      <Tex tex={R`0 \le y \le 1: \quad \cK{0 \le x \le y}`} x={X} y={420} size={56} opacity={s4 * prog(t, T.unten, 0.5)} />
      <Tex tex={R`1 \le y \le 2: \quad \cM{0 \le x \le 2 - y}`} x={X} y={515} size={56} opacity={s4 * prog(t, T.oben, 0.5)} />
      <Tex tex={NEW} x={X} y={670} size={56} opacity={s4 * prog(t, T.zwei, 0.5)} />
      {say(785, s4 * prog(t, T.wer, 0.5), 'Oben gilt x = y nicht mehr.')}

      {/* b) Probe */}
      <Tex tex={NEW} x={X} y={260} size={56} opacity={s5} />
      <Tex tex={R`\text{Vorher: } ${I('0', '1')} (2 - 2x)\,dx = \cY{1}`} x={X} y={440} size={56} opacity={s5 * prog(t, T.vorher, 0.5)} />
      <Tex tex={R`\text{Nachher: } \cK{\tfrac12} + \cM{\tfrac12} \k{e}{\;=\; \cY{1}}`} x={X} y={590} size={56} opacity={s5 * prog(t, T.nachher, 0.5)} keys={{e: on(T.auch)}} />

      {/* Beschriftung a) */}
      {tag('x', pa(1.1, 0), SA, 0, 32, 38)}
      {tag('y', pa(0, 1.12), SA, -30, 0, 38)}
      {tag('1', pa(1, 0), SA * prog(t, T.xl, 0.5), 0, 32, 38)}
      {tag('1', pa(0, 1), SA * prog(t, T.yl, 0.5), -28, 0, 38)}
      {tag(R`\cS{y = \sqrt{x}}`, pa(0.27, 0.5), SA * life(t, T.yl + 1, T.quadE, 0.5, 0.4), 40, 50, 42, 0)}
      {tag(R`\cS{x = y^2}`, pa(0.27, 0.5), SA * prog(t, T.quadE + 0.3, 0.5), 40, 50, 42, 0)}
      {tag(R`\cS{y = 1}`, pa(0.8, 1), SA * prog(t, T.yl + 1.8, 0.5), 0, -36, 42)}
      {tag(R`\text{falsch}`, pa(0.62, 0.17), SA * life(t, T.viele + 0.5, T.dreh - 0.2, 0.5, 0.4), 0, 0, 44)}
      {tag(R`\cK{?}`, pa(Y0 * Y0 * 0.45, Y0), SA * life(t, T.frage, T.er - 0.1, 0.4, 0.2), 34, 0, 52)}
      {tag(R`\cK{\text{Länge } y^2}`, pa(1.11, 0.66), SA * prog(t, T.laenge, 0.5), 0, 0, 44, 1)}

      {/* Beschriftung b) */}
      {tag('x', pb(1.55, 0), SB, 0, 32, 38)}
      {tag('y', pb(0, 2.15), SB, -30, -18, 38)}
      {tag('1', pb(0, 1), SB * prog(t, T.treff, 0.5), -28, 0, 38)}
      {tag('2', pb(0, 2), SB * prog(t, T.g2, 0.5), -28, 0, 38)}
      {tag('1', pb(1, 0), SB * prog(t, T.treff, 0.5), 0, 32, 38)}
      {tag(R`\cS{y = x}`, pb(0.62, 0.5), SB * life(t, T.g1 + 0.6, T.unten, 0.5, 0.4), 20, 16, 42, 0)}
      {tag(R`\cK{x = y}`, pb(0.62, 0.5), SB * prog(t, T.unten + 0.3, 0.5), 20, 16, 42, 0)}
      {tag(R`\cS{y = 2 - x}`, pb(0.55, 1.6), SB * life(t, T.g2 + 0.6, T.oben, 0.5, 0.4), 0, -20, 42, 0)}
      {tag(R`\cM{x = 2 - y}`, pb(0.55, 1.6), SB * prog(t, T.oben + 0.3, 0.5), 0, -20, 42, 0)}

      {/* Merke */}
      <Takeaway x={X} y={330} width={1000} size={54} label="Erstens" p={clamp((t - T.m1) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Innen keine Stammfunktion? <Marker p={prog(t, T.m1 + 2, 0.7)}>Zeichnen und tauschen.</Marker></Takeaway>
      <Takeaway x={X} y={610} width={1000} size={54} label="Zweitens" p={clamp((t - T.m2) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Wechselt der Streifen sein Ende, das Integral <Marker p={prog(t, T.m2 + 2.6, 0.7)}>aufteilen.</Marker></Takeaway>

      {t < T.reveal + 1.5 && <TaskTitle t={t} origin={ORIGIN} reveal={T.reveal} topic="Mehrfachintegrale" title="Erst zeichnen, dann tauschen" lead="7 Punkte, Schritt für Schritt gelöst" />}
      {t >= OUTRO && <TaskOutro t={t} at={OUTRO} origin={ORIGIN}>Jetzt du, ohne Hilfe</TaskOutro>}
      {VOICE_READY && <VoiceTrack src={VOICE} clips={CLIPS} />}
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      {[T.ungef, T.jeden].map((s) => <Sfx key={s} at={s} src="sfx/lock.wav" vol={0.1} />)}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
export {TOTAL};
