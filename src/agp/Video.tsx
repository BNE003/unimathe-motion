// Lösungsvideo zu la-gauss, Aufgabe „Zwei Parameter, drei Fälle“ (8 P)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Points, Ring, Sfx, TaskOutro, TaskTitle, VoiceTrack} from '../aufgabe/kit';
import {FONT, useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {KeyStyle, Tex} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {Lines, ORIGIN, ParamMap} from './scene';
import {CLIPS, OUTRO, T, TOTAL, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const R = String.raw;
// Zelle fester Breite: Inhalte (auch zwei übereinander zum Umblenden) verschieben die Spalten nicht
const cell = (w: number, ...s: string[]) => `\\kern${w}em${s.map((v) => `\\mathclap{${v}}`).join('')}\\kern${w}em`;
const W4 = [0.35, 0.42, 0.95, 0.95];
const row = (...c: (string | string[])[]) => c.map((v, i) => cell(W4[i], ...(Array.isArray(v) ? v : [v]))).join('&');
const aug = (...r: string[]) => R`\left(\begin{array}{ccc|c}` + r.join(R`\\`) + R`\end{array}\right)`;
const k = (n: string, s: string) => `\\k{${n}}{${s}}`;
const R1 = row('1', '-1', '2', '1');
const vec = (a: string, b: string, c: string) => R`\begin{pmatrix}${a}\\${b}\\${c}\end{pmatrix}`;

export const VideoAGP: React.FC = () => {
  useTexFonts();
  const t = useT();
  const on = (at: number, d = 0.5): KeyStyle => ({opacity: prog(t, at, d)});
  const off = (at: number, d = 0.3): KeyStyle => ({opacity: 1 - prog(t, at, d)});
  const hot = (at: number, out: number, c: string): KeyStyle | undefined => (t >= at && t < out ? {ink: c} : undefined);

  const s0 = life(t, T.reveal + 0.4, T.a - 0.2, 0.6, 0.4);
  const sa = life(t, T.a, T.b - 0.2, 0.6, 0.4);
  const sb = life(t, T.b, T.karte - 0.1, 0.6, 0.4);
  const sk = life(t, T.karte + 0.2, T.c - 0.2, 0.6, 0.4);
  const sc = life(t, T.c, T.merk - 0.2, 0.6, 0.4);

  const kick = (at: number, out: number, s: string) => <Kicker x={X} y={104} p={life(t, at, out, 0.6, 0.4)}>{s}</Kicker>;
  const say = (x: number, y: number, p: number, children: React.ReactNode, color: string = TEXT.secondary, w = 900) => (
    <Lead x={x} y={y} size={40} width={w} p={p} color={color}>{children}</Lead>
  );
  const part = (i: number, y: number, l: string, s: string, pts: string) => (
    <div key={l} style={{position: 'absolute', left: 1000, top: y, width: 824, display: 'flex', gap: 26, fontFamily: FONT.body, fontSize: 42, fontWeight: 600, color: TEXT.primary, opacity: s0 * prog(t, T.teile - 0.6 + 0.3 * i, 0.5)}}>
      <span style={{color: MATH.yellow.base, width: 44}}>{l}</span>
      <span style={{flex: 1}}>{s}</span>
      <span style={{color: TEXT.secondary}}>{pts}</span>
    </div>
  );
  const sys = (a: string, b: string, c = '') => R`\begin{aligned} ${k('v1', 'x')} - ${k('v2', 'y')} + 2${k('v3', 'z')} &= 1 \\ 2${k('v4', 'x')} - ${k('v5', 'y')} + 7${k('v6', 'z')} &= 4 \\ ${c}-${k('v7', 'x')} + 3${k('v8', 'y')} + ${a}${k('v9', 'z')} &= ${b} \end{aligned}`;
  const unk = Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => ['v' + i, hot(T.xyz, T.a, MATH.mint.base)]));
  const swap2 = {o1: off(T.z2e), n1: on(T.z2e), o2: off(T.z3e), n2: on(T.z3e)};

  // eine Fallzeile: links die Bedingung, rechts das Ergebnis
  const fall = (y: number, at: number, cond: string, res: React.ReactNode, resAt: number, c: string) => (
    <>
      <Tex tex={cond} x={X} y={y} size={52} opacity={sb * prog(t, at, 0.5)} keys={{b2: on(T.f2b)}} />
      <div style={{position: 'absolute', left: X + 440, top: y - 27, fontFamily: FONT.body, fontSize: 42, fontWeight: 700, lineHeight: 1.3, color: c, opacity: sb * prog(t, resAt, 0.5), whiteSpace: 'nowrap'}}>{res}</div>
    </>
  );

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1440, 440]} />
      <Points t={t} total={8} got={[[T.fertig, 3], [T.f3e + 1, 3], [T.passt, 2]]} o={life(t, T.a, T.merk, 0.6, 0.5)} />

      {kick(T.reveal + 0.6, T.a - 0.2, 'Die Aufgabe')}
      {kick(T.a, T.b - 0.2, 'a) Zeilenstufenform')}
      {kick(T.b, T.c - 0.2, 'b) Die Fälle')}
      {kick(T.c, T.merk - 0.2, 'c) Lösungsmenge')}
      {kick(T.merk, OUTRO, 'Für die Klausur')}

      {/* Aufgabe */}
      <Tex tex={sys(k('a', 'a'), k('b', 'b'))} x={X} y={470} size={64} opacity={s0}
        keys={{...unk, a: t >= T.ab ? {ink: MATH.sky.base} : undefined, b: t >= T.ab ? {ink: MATH.coral.base} : undefined}} />
      {part(0, 360, 'a)', 'Zeilenstufenform', '3 P')}
      {part(1, 450, 'b)', 'Keine, eine, unendlich viele?', '3 P')}
      {part(2, 540, 'c)', 'Die unendlichen Lösungen', '2 P')}

      {/* a) drei Stufen untereinander */}
      <Tex tex={aug(row(k('p', '1'), '-1', '2', '1'), row(k('q', '2'), '-1', '7', '4'), row(k('r', '-1'), '3', R`\cS{a}`, R`\cK{b}`))} x={X} y={285} size={50} opacity={sa * prog(t, T.matrix, 0.6)}
        keys={{q: hot(T.spalte1, T.stoert, MATH.yellow.base), r: hot(T.spalte1, T.stoert, MATH.yellow.base)}} />
      {say(785, 260, sa * life(t, T.buchst + 0.4, T.z2 - 0.1, 0.5, 0.3), 'a und b nur in der dritten Zeile', TEXT.secondary, 760)}
      <Tex tex={aug(R1, row([k('o1', '2'), k('n1', '0')], [k('o1', '-1'), k('n1', '1')], [k('o1', '7'), k('n1', '3')], [k('o1', '4'), k('n1', '2')]),
        row([k('o2', '-1'), k('n2', '0')], [k('o2', '3'), k('n2', k('zw', '2'))], [k('o2', R`\cS{a}`), k('n2', R`\cS{a} + 2`)], [k('o2', R`\cK{b}`), k('n2', R`\cK{b} + 1`)]))}
        x={X} y={545} size={50} opacity={sa * prog(t, T.z2, 0.6)} keys={{...swap2, zw: hot(T.stoert, T.ra, MATH.yellow.base)}} />
      <Tex tex={R`\cN{\text{II} - 2 \cdot \text{I}}`} x={785} y={545} size={46} opacity={sa * prog(t, T.z2 + 0.2, 0.5)} />
      <Tex tex={R`\cN{\text{III} + \text{I}}`} x={785} y={615} size={46} opacity={sa * prog(t, T.z3 + 0.1, 0.5)} />
      <Tex tex={aug(R1, row('0', '1', '3', '2'), row('0', [k('o1', '2'), k('n1', '0')], [k('o1', R`\cS{a} + 2`), k('n1', R`\cS{a} - 4`)], [k('o2', R`\cK{b} + 1`), k('n2', R`\cK{b} - 3`)]))}
        x={X} y={805} size={50} opacity={sa * prog(t, T.abz, 0.6)} keys={{o1: off(T.raE), n1: on(T.raE), o2: off(T.rbE), n2: on(T.rbE)}} />
      <Tex tex={R`\cN{\text{III} - 2 \cdot \text{II}}`} x={785} y={875} size={46} opacity={sa * prog(t, T.abz + 0.3, 0.5)} />
      <Tex tex={R`\cS{a} + 2 - 2 \cdot 3 \k{e}{\;= \cS{a} - 4}`} x={1150} y={760} size={50} opacity={sa * prog(t, T.ra, 0.5)} keys={{e: on(T.raE)}} />
      <Tex tex={R`\cK{b} + 1 - 2 \cdot 2 \k{e}{\;= \cK{b} - 3}`} x={1150} y={845} size={50} opacity={sa * prog(t, T.rb, 0.5)} keys={{e: on(T.rbE)}} />
      {say(1150, 480, sa * prog(t, T.teile0, 0.5), <>Nie durch einen Ausdruck mit a teilen, <Marker p={prog(t, T.teile0 + 2, 0.7)}>er könnte null sein</Marker></>, TEXT.primary, 660)}

      {/* b) die letzte Zeile */}
      <Tex tex={aug(R1, row('0', '1', '3', '2'), row(k('l1', '0'), k('l2', '0'), R`\cS{a - 4}`, R`\cK{b - 3}`))} x={X} y={275} size={50} opacity={sb * prog(t, T.b + 0.3, 0.5)} />
      <Tex tex={R`\k{g}{\cS{(a - 4)}\,\cM{z} = \cK{b - 3}}`} x={X} y={465} size={64} opacity={sb * prog(t, T.gl, 0.6)} />
      {say(X, 560, sb * life(t, T.frage, T.vier - 0.1, 0.5, 0.3), 'Bei welchem a geht es schief?', TEXT.primary)}
      <Ring x={X} y={650} p={(t - T.frageEnd - 0.2) / 3} o={sb * life(t, T.frageEnd, T.vier - 0.1, 0.4, 0.3)} />
      <Tex tex={R`\cS{a = 4}:\quad 0 \cdot \cM{z} = \cK{b - 3}`} x={X} y={595} size={56} opacity={sb * life(t, T.vier, T.f1 - 0.2, 0.5, 0.3)} />
      {fall(600, T.f1, R`\cS{a \ne 4}`, 'genau eine Lösung', T.f1e, MATH.mint.base)}
      {fall(705, T.f2, R`\cS{a = 4}\k{b2}{,\; \cK{b \ne 3}}`, 'keine Lösung', T.f2e, MATH.lavender.base)}
      {fall(810, T.f3, R`\cS{a = 4},\; \cK{b = 3}`, 'unendlich viele Lösungen', T.f3e, MATH.yellow.base)}
      <Tex tex={R`0 = \cK{b - 3} \ne 0 \;\text{ Widerspruch}`} x={X} y={925} size={50} opacity={sb * life(t, T.links0, T.f3 - 0.1, 0.4, 0.3)} />
      <Tex tex={R`0 = 0, \quad \cM{z} \text{ ist frei}`} x={X} y={925} size={50} opacity={sb * prog(t, T.f3n, 0.4)} />
      <Lines t={t} />

      {/* b) alle Paare auf einer Karte */}
      <Tex tex={R`\cS{(a - 4)}\,\cM{z} = \cK{b - 3}`} x={X} y={300} size={64} opacity={sk} />
      {say(X, 390, sk * prog(t, T.viele, 0.5), 'b = 3 allein ist kein Sonderfall:', TEXT.primary)}
      <Tex tex={R`\cS{a \ne 4},\; \cK{b = 3}`} x={X} y={530} size={56} opacity={sk * prog(t, T.folgt, 0.5)} />
      <Tex tex={R`\cS{(a - 4)}\,\cM{z} = 0 \k{r}{\;\Rightarrow\; \cM{z = 0}}`} x={X} y={630} size={56} opacity={sk * prog(t, T.folgt + 0.7, 0.5)} keys={{r: on(T.z0)}} />
      {say(X, 700, sk * prog(t, T.z0 + 0.9, 0.5), <>eine ganz normale <span style={{color: MATH.mint.base}}>eindeutige</span> Lösung</>)}
      <ParamMap t={t} o={life(t, T.karte + 0.2, T.c - 0.2, 0.6, 0.4) + life(t, T.merk + 0.2, OUTRO + 0.3, 0.6, 0.4)} />

      {/* c) */}
      <Tex tex={aug(R1, row('0', '1', '3', '2'), row('0', '0', R`\cS{0}`, R`\cK{0}`))} x={X} y={275} size={50} opacity={sc * prog(t, T.c + 0.3, 0.5)} />
      <Tex tex={R`\cM{z = t}`} x={X} y={455} size={52} opacity={sc * prog(t, T.t + 0.9, 0.5)} />
      <Tex tex={R`y + 3z = 2 \k{r}{\;\Rightarrow\; y = 2 - 3\cM{t}}`} x={X} y={545} size={52} opacity={sc * prog(t, T.y, 0.5)} keys={{r: on(T.yE)}} />
      <Tex tex={R`x - y + 2z = 1 \k{r}{\;\Rightarrow\; x = 1 + y - 2z}`} x={X} y={635} size={52} opacity={sc * prog(t, T.x, 0.5)} keys={{r: on(T.x1)}} />
      <Tex tex={R`x = 1 + 2 - 3\cM{t} - 2\cM{t} \k{r}{\;= 3 - 5\cM{t}}`} x={X} y={725} size={52} opacity={sc * prog(t, T.ein, 0.5)} keys={{r: on(T.einE)}} />
      <Tex tex={R`L = \Biggl\{ ${vec('3', '2', '0')} \k{r}{+\; \cM{t}\, ${vec('-5', '-3', '1')}\,\Bigg|\; \cM{t} \in \mathbb{R} \Biggr\}}`} x={X} y={880} size={50} opacity={sc * prog(t, T.stuetz, 0.6)} keys={{r: on(T.richt)}} />
      {say(1120, 385, sc * prog(t, T.probe, 0.5), 'Probe in der dritten Gleichung')}
      <Tex tex={R`-x + 3y + \cS{4}z = \cK{3}`} x={1120} y={490} size={56} opacity={sc * prog(t, T.probe + 0.5, 0.5)} />
      <Tex tex={R`-3 + 3 \cdot 2 + 4 \cdot 0 = 3`} x={1120} y={620} size={52} opacity={sc * prog(t, T.pS, 0.5)} />
      <Tex tex={R`5 + 3 \cdot (-3) + 4 \cdot 1 = 0`} x={1120} y={710} size={52} opacity={sc * prog(t, T.pR, 0.5)} />
      {say(1120, 775, sc * prog(t, T.passt - 0.2, 0.5), <Marker p={prog(t, T.passt, 0.7)}>Beides passt</Marker>, TEXT.primary)}

      {/* Merke */}
      <Takeaway x={X} y={330} width={980} size={54} label="Erstens" p={clamp((t - T.m1) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Zuerst fragen: Wann wird der <Marker p={prog(t, T.m1 + 0.9, 0.7)}>Pivot null?</Marker></Takeaway>
      <Takeaway x={X} y={610} width={980} size={54} label="Zweitens" p={clamp((t - T.m2) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Erst dann entscheidet die <Marker p={prog(t, T.m2 + 1.4, 0.7)}>rechte Seite.</Marker></Takeaway>

      {t < T.reveal + 1.5 && <TaskTitle t={t} origin={ORIGIN} reveal={T.reveal} topic="Gauß-Verfahren" title="Zwei Parameter, drei Fälle" lead="8 Punkte, Schritt für Schritt gelöst" />}
      {t >= OUTRO && <TaskOutro t={t} at={OUTRO} origin={ORIGIN}>Jetzt du, ohne Hilfe</TaskOutro>}
      {VOICE_READY && <VoiceTrack src={VOICE} clips={CLIPS} />}
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      {[T.fertig, T.f3e + 1, T.passt].map((s) => <Sfx key={s} at={s} src="sfx/lock.wav" vol={0.1} />)}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
export {TOTAL};
