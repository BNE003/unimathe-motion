// Lösungsvideo zu ana-folgen, Aufgabe „Zwei Fixpunkte, ein Grenzwert“ (12 P)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Points, Ring, Sfx, TaskOutro, TaskTitle, VoiceTrack} from '../aufgabe/kit';
import {FONT, useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {KeyStyle, Tex} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {ORIGIN, Plot} from './Plot';
import {CLIPS, OUTRO, T, TOTAL, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const R = String.raw;
const YEL = MATH.yellow.base;

export const VideoAFO: React.FC = () => {
  useTexFonts();
  const t = useT();
  const on = (at: number, d = 0.5): KeyStyle => ({opacity: prog(t, at, d)});

  const s0 = life(t, T.reveal + 0.4, T.schm - 0.1, 0.6, 0.4);
  const ss = life(t, T.schm + 0.3, T.a - 0.1, 0.6, 0.4);
  const sa1 = life(t, T.a + 0.2, T.schritt - 0.1, 0.6, 0.4);
  const sa2 = life(t, T.schritt + 0.3, T.b - 0.1, 0.6, 0.4);
  const sb = life(t, T.b + 0.2, T.c - 0.1, 0.6, 0.4);
  const sc = life(t, T.c + 0.2, T.d - 0.1, 0.6, 0.4);
  const sd = life(t, T.d + 0.2, T.merk - 0.2, 0.6, 0.4);

  const kick = (at: number, out: number, s: string) => <Kicker x={X} y={104} p={life(t, at, out, 0.6, 0.4)}>{s}</Kicker>;
  const say = (y: number, p: number, children: React.ReactNode, color: string = TEXT.secondary, x = X, w = 1000) => (
    <Lead x={x} y={y} size={40} width={w} p={p} color={color}>{children}</Lead>
  );
  const part = (i: number, y: number, l: string, s: string, pts: string) => (
    <div key={l} style={{position: 'absolute', left: 1000, top: y, width: 824, display: 'flex', gap: 26, fontFamily: FONT.body, fontSize: 42, fontWeight: 600, color: TEXT.primary, opacity: s0 * prog(t, T.teile - 0.3 + 0.7 * i, 0.5)}}>
      <span style={{color: YEL, width: 44}}>{l}</span>
      <span style={{flex: 1}}>{s}</span>
      <span style={{color: TEXT.secondary}}>{pts}</span>
    </div>
  );
  const turn = <span style={{color: YEL}}>Reihenfolge dreht sich um</span>;

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1500, 520]} />
      <Plot t={t} />
      <Points t={t} total={12} got={[[T.aEnd, 4], [T.mono, 3], [T.aus, 3], [T.dEnd, 2]]} o={life(t, T.a, T.merk, 0.6, 0.5)} />

      {kick(T.reveal + 0.6, T.schm - 0.1, 'Die Aufgabe')}
      {kick(T.schm + 0.3, T.a - 0.1, 'Schmierblatt')}
      {kick(T.a + 0.2, T.b - 0.1, 'a) Schranken')}
      {kick(T.b + 0.2, T.c - 0.1, 'b) Monotonie')}
      {kick(T.c + 0.2, T.d - 0.1, 'c) Grenzwert')}
      {kick(T.d + 0.2, T.merk - 0.2, 'd) Anderer Startwert')}
      {kick(T.merk, OUTRO, 'Für die Klausur')}

      {/* Aufgabe */}
      <Tex tex={R`a_1 = 4`} x={X} y={390} size={76} opacity={s0} />
      <Tex tex={R`a_{n+1} = 5 - \dfrac{6}{a_n}`} x={X} y={540} size={76} opacity={s0} />
      {part(0, 320, 'a)', '3 ≤ aₙ ≤ 4 zeigen', '4 P')}
      {part(1, 410, 'b)', 'Folge fällt monoton', '3 P')}
      {part(2, 500, 'c)', 'Konvergenz und Grenzwert', '3 P')}
      {part(3, 590, 'd)', 'Startwert 2 statt 4', '2 P')}

      {/* Schmierblatt */}
      <Tex tex={R`\cM{a_1} = 4`} x={X} y={240} size={56} opacity={ss * prog(t, T.start, 0.5)} />
      <Tex tex={R`a_{n+1} = 5 - \dfrac{6}{a_n}`} x={X} y={355} size={56} opacity={ss * prog(t, T.regel, 0.5)} />
      <Tex tex={R`\cM{a_2} = 5 - \dfrac{6}{4} = 3{,}5`} x={X} y={525} size={56} opacity={ss * prog(t, T.a2, 0.5)} />
      <Tex tex={R`\cM{a_3} = 5 - \dfrac{6}{3{,}5} \approx 3{,}29`} x={X} y={695} size={56} opacity={ss * prog(t, T.a3, 0.5)} />
      {say(815, ss * prog(t, T.fallt, 0.5), 'Die Folge fällt.', TEXT.primary)}

      {/* a) Anfang */}
      <Tex tex={R`3 \le \cM{a_n} \le 4 \quad \text{für alle } n`} x={X} y={280} size={64} opacity={sa1 * prog(t, T.a + 0.8, 0.5)} />
      {say(355, sa1 * prog(t, T.ind, 0.5), <>Rekursion und „für alle n“: <span style={{color: YEL}}>Induktion</span></>, TEXT.primary)}
      <Tex tex={R`\text{Anfang:} \quad 3 \le \cM{a_1} = 4 \le 4`} x={X} y={530} size={60} opacity={sa1 * prog(t, T.anf + 0.4, 0.5)} />

      {/* a) Schritt */}
      <Tex tex={R`\text{Annahme:} \quad 3 \le \cM{a_n} \le 4`} x={X} y={225} size={56} opacity={sa2 * prog(t, T.ann, 0.5)} />
      <Tex tex={R`\k{l}{\dfrac64 \;\le\;} \dfrac{6}{\cM{a_n}} \k{r}{\;\le\; \dfrac63 = 2}`} x={X} y={360} size={54} opacity={sa2 * prog(t, T.br, 0.5)} keys={{l: on(T.br2), r: on(T.br2)}} />
      {say(446, sa2 * prog(t, T.um1, 0.5), <>Kehrwert: {turn}</>, TEXT.primary)}
      <Tex tex={R`\k{l}{5 - 2 \;\le\;} 5 - \dfrac{6}{\cM{a_n}} \k{r}{\;\le\; 5 - \dfrac64}`} x={X} y={595} size={54} opacity={sa2 * prog(t, T.ab, 0.5)} keys={{l: on(T.um2 + 1), r: on(T.um2 + 1)}} />
      {say(682, sa2 * prog(t, T.um2, 0.5), <>Abziehen: {turn}</>, TEXT.primary)}
      <Tex tex={R`3 \;\le\; \cM{a_{n+1}} \;\le\; 3{,}5 \k{e}{\;\le\; 4}`} x={X} y={815} size={60} opacity={sa2 * prog(t, T.erg, 0.5)} keys={{e: on(T.aEnd)}} />

      {/* b) */}
      <Tex tex={R`\cK{a_{n+1} - a_n} = 5 - \dfrac{6}{a_n} - a_n`} x={X} y={240} size={54} opacity={sb * prog(t, T.diff, 0.5)} />
      <Tex tex={R`= -\dfrac{\k{z}{a_n^2 - 5a_n + 6}}{a_n}`} x={X} y={415} size={54} opacity={sb * prog(t, T.nenner + 0.5, 0.5)} keys={{z: on(T.zaehl)}} />
      <Tex tex={R`= -\dfrac{\k{p}{(a_n - 2)}\,\k{q}{(a_n - 3)}}{\k{r}{a_n}}`} x={X} y={590} size={54} opacity={sb * prog(t, T.zerf, 0.5)} />
      <Tex tex={R`\cM{a_n} \ge 3{:}\k{s}{\quad a_n - 2 > 0,\;\; a_n - 3 \ge 0}`} x={X} y={725} size={54} opacity={sb * prog(t, T.weil, 0.5)} keys={{s: on(T.neg)}} />
      <Tex tex={R`\cK{a_{n+1} - a_n} \le 0`} x={X} y={835} size={60} opacity={sb * prog(t, T.minus + 0.6, 0.5)} />
      {say(809, sb * prog(t, T.mono, 0.5), <Marker p={prog(t, T.mono + 0.2, 0.7)}>fällt monoton</Marker>, TEXT.primary, 590, 500)}

      {/* c) */}
      <Tex tex={R`\text{fallend, } \cM{a_n} \ge 3 \k{k}{\;\Rightarrow\; \text{konvergent}}`} x={X} y={240} size={58} opacity={sc * prog(t, T.fu, 0.5)} keys={{k: on(T.konv)}} />
      <Tex tex={R`a = \lim_{n \to \infty} \cM{a_n} \k{m}{\;\ge\; 3}`} x={X} y={350} size={58} opacity={sc * prog(t, T.nenn, 0.5)} keys={{m: on(T.mind)}} />
      <Tex tex={R`a = 5 - \dfrac6a`} x={X} y={485} size={60} opacity={sc * prog(t, T.fix, 0.5)} />
      <Tex tex={R`a^2 - 5a + 6 = 0`} x={X} y={610} size={60} opacity={sc * prog(t, T.quad + 0.4, 0.5)} />
      <Tex tex={R`\cK{a = 2} \quad\text{oder}\quad \cY{a = 3}`} x={X} y={710} size={60} opacity={sc * prog(t, T.loes, 0.5)} />
      {say(785, sc * life(t, T.frage, T.drei - 0.1, 0.5, 0.3), 'Welcher Wert ist es, und warum?', TEXT.primary)}
      <Ring x={X} y={860} p={(t - T.frageEnd - 0.2) / 3} o={sc * life(t, T.frageEnd, T.drei - 0.1, 0.4, 0.3)} />
      <Tex tex={R`\k{m}{a = 3}\k{w}{\,,\ \text{ denn } \cM{a_n} \ge 3 \;\Rightarrow\; a \ge 3}`} x={X + 8} y={845} size={60} opacity={sc * prog(t, T.drei, 0.5)} marks={{m: prog(t, T.drei + 0.4, 0.7)}} keys={{w: on(T.alle)}} />

      {/* d) */}
      <Tex tex={R`\cM{a_1} = 2`} x={X} y={250} size={64} opacity={sd * prog(t, T.d + 0.6, 0.5)} />
      <Tex tex={R`\cM{a_2} = 5 - \dfrac62 \k{b}{\;=\; 5 - 3} \k{e}{\;=\; 2}`} x={X} y={385} size={64} opacity={sd * prog(t, T.d2, 0.5)} keys={{b: on(T.d2b), e: on(T.d2e)}} />
      <Tex tex={R`\cM{a_3} = 2, \quad \cM{a_4} = 2, \quad \dots`} x={X} y={520} size={64} opacity={sd * prog(t, T.fixp + 0.6, 0.5)} />
      <Tex tex={R`\lim_{n \to \infty} \cM{a_n} = \k{m}{2}`} x={X} y={645} size={64} opacity={sd * prog(t, T.dEnd, 0.5)} />
      <Tex tex={R`\text{Start } 4 \to \text{Grenzwert } \cY{3}`} x={X} y={780} size={56} opacity={sd * prog(t, T.regel2 + 1.4, 0.5)} />
      <Tex tex={R`\text{Start } 2 \to \text{Grenzwert } \cK{2}`} x={X} y={865} size={56} opacity={sd * prog(t, T.regel2 + 1.8, 0.5)} />

      {/* Merke */}
      <Takeaway x={X} y={330} width={960} size={54} label="Erstens" p={clamp((t - T.m1) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Erst <Marker p={prog(t, T.m1 + 0.6, 0.7)}>Konvergenz</Marker> begründen, dann die Gleichung lösen.</Takeaway>
      <Takeaway x={X} y={610} width={960} size={54} label="Zweitens" p={clamp((t - T.m2) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Die Gleichung liefert Kandidaten, die <Marker p={prog(t, T.m2 + 1.8, 0.7)}>Schranken</Marker> entscheiden.</Takeaway>

      {t < T.reveal + 1.5 && <TaskTitle t={t} origin={ORIGIN} reveal={T.reveal} topic="Folgen & Folgengrenzwerte" title="Zwei Fixpunkte, ein Grenzwert" lead="12 Punkte, Schritt für Schritt gelöst" />}
      {t >= OUTRO && <TaskOutro t={t} at={OUTRO} origin={ORIGIN}>Jetzt du, ohne Hilfe</TaskOutro>}
      {VOICE_READY && <VoiceTrack src={VOICE} clips={CLIPS} />}
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      {[T.aEnd, T.mono, T.aus, T.dEnd].map((s) => <Sfx key={s} at={s} src="sfx/lock.wav" vol={0.1} />)}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
export {TOTAL};
