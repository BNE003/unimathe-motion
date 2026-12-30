// Lösungsvideo zu uneigentlichen Integralen, Aufgabe „Drei Integrale im Stil der Klausur“ (12 P)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Points, Ring, Sfx, TaskOutro, TaskTitle, VoiceTrack} from '../aufgabe/kit';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {KeyStyle, Tex} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {GraphA, GraphB, GraphC, ORIGIN} from './Graph';
import './math';
import {CLIPS, OUTRO, T, TOTAL, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const R = String.raw;
const LB = R`\ln\Bigl(1 + \dfrac{1}{x^2}\Bigr)`;

export const VideoAUI: React.FC = () => {
  useTexFonts();
  const t = useT();
  const on = (a: number, d = 0.5): KeyStyle => ({opacity: prog(t, a, d)});
  const pg = (a: number, b: number) => life(t, a + 0.25, b - 0.1, 0.6, 0.35);
  const s0 = life(t, T.reveal + 0.4, T.a - 0.2, 0.6, 0.4);
  const sa = pg(T.a, T.a2);
  const sa2 = pg(T.a2, T.b);
  const sb = pg(T.b, T.b2);
  const sb2 = pg(T.b2, T.c);
  const sc = pg(T.c, T.merk);

  const kick = (a: number, b: number, s: string) => <Kicker x={X} y={104} p={pg(a, b)}>{s}</Kicker>;
  const F = (y: number, o: number, tex: string, keys?: Record<string, KeyStyle | undefined>, size = 54, rings?: Record<string, {p: number; color?: string}>) => <Tex tex={R`\displaystyle ` + tex} x={X} y={y} size={size} opacity={o} keys={keys} rings={rings} />;
  const say = (y: number, p: number, children: React.ReactNode, color: string = TEXT.primary, w = 920) => (
    <Lead x={X} y={y} size={40} width={w} p={p} color={color}>{children}</Lead>
  );
  const teil = (i: number, y: number, l: string, tex: string, pts: string, prob: string, at: number) => {
    const p = s0 * prog(t, T.reveal + 0.8 + 0.35 * i, 0.5);
    return (
      <React.Fragment key={l}>
        <Lead x={X} y={y - 28} size={42} p={p} color={MATH.yellow.base} style={{fontWeight: 600}}>{l}</Lead>
        <Tex tex={R`\displaystyle ` + tex} x={X + 90} y={y} size={58} opacity={p} keys={{g: t >= at ? {ink: MATH.coral.base} : undefined}} />
        <Lead x={1000} y={y - 28} size={42} width={600} p={s0 * prog(t, at + 0.4, 0.5)}>Problemstelle: <span style={{color: MATH.coral.base}}>{prob}</span></Lead>
        <Lead x={1674} y={y - 28} size={42} width={150} p={s0 * prog(t, T.zwoelf + 0.15 * i, 0.5)} style={{fontWeight: 600, textAlign: 'right'}}>{pts}</Lead>
      </React.Fragment>
    );
  };

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1440, 440]} />
      <GraphA t={t} />
      <GraphB t={t} />
      <GraphC t={t} />
      <Points t={t} total={12} got={[[T.aEnd + 0.4, 4], [T.bEnd, 5], [T.cEnd + 0.4, 3]]} o={life(t, T.a, T.merk, 0.6, 0.5)} />

      {kick(T.reveal + 0.4, T.a, 'Die Aufgabe')}
      {kick(T.a, T.a2, 'a) Partielle Integration')}
      {kick(T.a2, T.b, 'a) Der Grenzwert')}
      {kick(T.b, T.b2, 'b) Eine Eins als Faktor')}
      {kick(T.b2, T.c, 'b) Der Grenzwert')}
      {kick(T.c, T.merk, 'c) Nur ein Vergleich')}
      {kick(T.merk, OUTRO, 'Für die Klausur')}

      {/* Aufgabe */}
      {teil(0, 270, 'a)', R`\int_{\k{g}{0}}^1 \frac{\ln x}{\sqrt{x}}\,dx`, '4 P', '0', T.pAC)}
      {teil(1, 480, 'b)', R`\int_1^{\k{g}{\infty}} ${LB}\,dx`, '5 P', '∞', T.pB)}
      {teil(2, 690, 'c)', R`\int_{\k{g}{0}}^1 \frac{1}{e^x - 1}\,dx`, '3 P', '0', T.pAC)}
      {say(850, s0 * prog(t, T.reveal + 2, 0.6), 'Konvergenz untersuchen, bei a) und b) den Wert berechnen', TEXT.secondary, 1400)}

      {/* a) Rechnung */}
      {F(235, sa * prog(t, T.aGr, 0.5), R`\int_{\cY{a}}^1 \cS{\ln x} \cdot \cL{\frac{1}{\sqrt{x}}}\,dx`, undefined, 56)}
      {F(365, sa * prog(t, T.aU, 0.5), R`\cS{u = \ln x} \k{r}{\;\;\longrightarrow\;\; \cS{u' = \tfrac1x}}`, {r: on(T.aUE)}, 56)}
      {F(450, sa * prog(t, T.aV, 0.5), R`\cL{v' = \tfrac{1}{\sqrt{x}}} \k{r}{\;\;\longrightarrow\;\; \cL{v = 2\sqrt{x}}}`, {r: on(T.aVE)}, 56)}
      {F(585, sa * prog(t, T.aNeu, 0.5), R`= \Bigl[\cL{2\sqrt{x}}\,\cS{\ln x}\Bigr]_{\cY{a}}^1 - \int_{\cY{a}}^1 \frac{2}{\sqrt{x}}\,dx`)}
      {F(735, sa * prog(t, T.aSt, 0.5), R`= \Bigl[2\sqrt{x}\,\ln x - 4\sqrt{x}\Bigr]_{\cY{a}}^1`)}
      {F(860, sa * prog(t, T.aEin, 0.5), R`= -4 - 2\sqrt{\cY{a}}\,\ln \cY{a} + 4\sqrt{\cY{a}}`)}

      {/* a) Grenzwert */}
      {F(240, sa2, R`-4 - \k{l}{2\sqrt{\cY{a}}\,\ln \cY{a}} + \k{w}{4\sqrt{\cY{a}}}`, undefined, 60, {w: {p: life(t, T.aVier, T.aWl), color: MATH.lavender.base}, l: {p: life(t, T.aWl, T.aSchreib), color: MATH.lavender.base}})}
      {F(370, sa2 * prog(t, T.aVier + 0.4, 0.5), R`4\sqrt{\cY{a}} \to 0`, undefined, 56)}
      {F(465, sa2 * prog(t, T.aWl, 0.5), R`\sqrt{\cY{a}}\,\ln \cY{a} \k{r}{\;\to 0}`, {r: on(T.aAuch)}, 56)}
      {say(520, sa2 * prog(t, T.aPot, 0.5), <>Grund: <Marker p={prog(t, T.aSchreib, 0.7)}>Potenz gewinnt bei 0 gegen ln</Marker></>)}
      {F(700, sa2 * prog(t, T.aKon, 0.5), R`\int_0^1 \frac{\ln x}{\sqrt{x}}\,dx \k{k}{\;\text{ konvergiert}}\k{r}{,\;\; \k{e}{= -4}}`, {r: on(T.aEnd)}, 60, {e: {p: prog(t, T.aEnd + 0.4, 0.6)}})}

      {/* b) Rechnung */}
      {F(235, sb * life(t, T.b + 0.4, T.bEins + 0.3, 0.5, 0.25), R`\int_1^{\cY{b}} \cS{${LB}}\,dx`, undefined, 56)}
      {F(235, sb * prog(t, T.bEins + 0.5, 0.5), R`\int_1^{\cY{b}} \cL{1} \cdot \cS{${LB}}\,dx`, undefined, 56)}
      {say(330, sb * life(t, T.bFr, T.bEins - 0.1, 0.5, 0.3), 'Partiell integrieren, aber womit?')}
      <Ring x={X} y={420} p={(t - T.bFrE - 0.2) / 3} o={sb * life(t, T.bFrE, T.bEins - 0.1, 0.4, 0.3)} />
      {F(375, sb * prog(t, T.bV, 0.5), R`\cL{v' = 1} \;\;\longrightarrow\;\; \cL{v = x}`, undefined, 54)}
      {F(465, sb * prog(t, T.bU, 0.5), R`\cS{u = \ln\bigl(1 + \tfrac{1}{x^2}\bigr)} \longrightarrow \cS{u' = -\tfrac{2}{x(x^2 + 1)}}`, undefined, 54)}
      {F(600, sb * prog(t, T.bNeu - 0.5, 0.5), R`= \Bigl[\cL{x}\,\cS{${LB}}\Bigr]_1^{\cY{b}}`)}
      {F(752, sb * life(t, T.bNeu - 0.2, T.bRest - 0.4, 0.5, 0.3), R`- \int_1^{\cY{b}} \cL{x} \cdot \Bigl(\cS{-\frac{2}{x(x^2 + 1)}}\Bigr)dx`)}
      {F(752, sb * prog(t, T.bRest, 0.5), R`+ \int_1^{\cY{b}} \frac{2}{x^2 + 1}\,dx \k{r}{\;\longrightarrow\; 2\arctan x}`, {r: on(T.bAt)})}

      {/* b) Grenzwert */}
      {F(235, sb2, R`\Bigl[x\,${LB}\Bigr]_1^{\cY{b}} + \Bigl[2\arctan x\Bigr]_1^{\cY{b}}`, undefined, 54)}
      {F(375, sb2 * life(t, T.bRand, T.bLn - 0.1, 0.5, 0.3), R`\cY{b} \cdot \ln\bigl(1 + \tfrac{1}{\cY{b}^2}\bigr)\colon\;\; \cK{\infty \cdot 0}`)}
      {say(440, sb2 * life(t, T.bAbs, T.bLn - 0.1, 0.5, 0.3), <>Kein Ergebnis, erst <span style={{color: MATH.yellow.base}}>abschätzen</span></>)}
      {F(365, sb2 * prog(t, T.bLn, 0.5), R`\ln(1 + t) \le t \;\; \text{ für } t \ge 0`)}
      {F(475, sb2 * prog(t, T.bDam, 0.5), R`0 \le \cY{b} \ln\Bigl(1 + \frac{1}{\cY{b}^2}\Bigr) \le \cY{b} \cdot \frac{1}{\cY{b}^2} = \frac{1}{\cY{b}} \k{r}{\to 0}`, {r: on(T.bNull)}, 50)}
      {F(590, sb2 * prog(t, T.bUnt, 0.5), R`\text{Randterm: }\; 0 - \ln 2`)}
      {F(700, sb2 * prog(t, T.bPi, 0.5), R`2\arctan \cY{b} - 2\arctan 1 \to \pi - \frac{\pi}{2}`)}
      {F(850, sb2 * prog(t, T.bZus, 0.5), R`\text{Wert: }\; \k{e}{\tfrac{\pi}{2} - \ln 2} \k{r}{\;\approx 0{,}88}`, {r: on(T.bUng)}, 68, {e: {p: prog(t, T.bZus + 1.6, 0.6)}})}

      {/* c) */}
      {F(235, sc * prog(t, T.cNahe, 0.5), R`e^x - 1 \approx x \k{r}{\;\Rightarrow\; \cS{\frac{1}{e^x - 1}} \approx \frac1x}`, {r: on(T.cDiv)})}
      {say(320, sc * life(t, T.cDiv + 0.6, T.cInt - 0.1, 0.5, 0.3), <>Vermutung: <span style={{color: MATH.coral.base}}>Divergenz</span></>)}
      {say(390, sc * life(t, T.cKl, T.cInt - 0.1, 0.5, 0.3), <>Gesucht: <span style={{color: MATH.mint.base}}>kleinere Funktion</span>, die divergiert</>)}
      {F(380, sc * prog(t, T.cInt, 0.5), R`e^x - 1 = \int_0^x e^t\,dt \k{r}{\;\le\; e \cdot x}`, {r: on(T.cEx)})}
      {F(495, sc * prog(t, T.cMax, 0.5), R`\text{denn } e^t \le e \text{ für } 0 \le t \le 1`, undefined, 46)}
      {F(615, sc * prog(t, T.cNen, 0.5), R`\cS{\frac{1}{e^x - 1}} \ge \cM{\frac{1}{e\,x}} \k{r}{\; > 0}`)}
      {F(777, sc * prog(t, T.cFl, 0.5), R`\cM{\int_0^1 \frac{1}{e\,x}\,dx} \;\text{ divergiert}`)}
      {say(880, sc * prog(t, T.cMin, 0.5), <>Minorantenkriterium: <Marker p={prog(t, T.cEnd, 0.7)}>c) divergiert auch</Marker></>)}

      {/* Merke */}
      <Takeaway x={X} y={310} width={900} size={54} label="Erstens" p={clamp((t - T.m1) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Jeden <Marker p={prog(t, T.m1 + 0.7, 0.7)}>Randterm</Marker> begründen, null mal unendlich reicht nicht.</Takeaway>
      <Takeaway x={X} y={610} width={900} size={54} label="Zweitens" p={clamp((t - T.m2) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Kein Wert verlangt? Dann <Marker p={prog(t, T.m2 + 1.6, 0.7)}>vergleichen.</Marker></Takeaway>

      {t < T.reveal + 1.5 && <TaskTitle t={t} origin={ORIGIN} reveal={T.reveal} topic="Uneigentliche Integrale" title="Drei Integrale im Stil der Klausur" lead="12 Punkte, Schritt für Schritt gelöst" />}
      {t >= OUTRO && <TaskOutro t={t} at={OUTRO} origin={ORIGIN}>Jetzt du, ohne Hilfe</TaskOutro>}
      {VOICE_READY && <VoiceTrack src={VOICE} clips={CLIPS} />}
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      {[T.aEnd + 0.4, T.bEnd, T.cEnd + 0.4].map((s) => <Sfx key={s} at={s} src="sfx/lock.wav" vol={0.1} />)}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
export {TOTAL};
