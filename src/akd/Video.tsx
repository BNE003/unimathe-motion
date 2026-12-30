// Lösungsvideo zu ana-kurvendiskussion, Aufgabe „Quadrat gegen Logarithmus“ (11 P)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Points, Ring, Sfx, TaskOutro, TaskTitle, VoiceTrack} from '../aufgabe/kit';
import {FONT, useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {KeyStyle, Tex} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {Graph, ORIGIN} from './scene';
import {CLIPS, OUTRO, T, TOTAL, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const R = String.raw;
const Y = MATH.yellow.base;

export const VideoAKD: React.FC = () => {
  useTexFonts();
  const t = useT();
  const on = (at: number, d = 0.5): KeyStyle => ({opacity: prog(t, at, d)});

  const s0 = life(t, T.reveal + 0.4, T.a - 0.2, 0.6, 0.4);
  const sa = life(t, T.a, T.rand - 0.1, 0.6, 0.4);
  const sa2 = life(t, T.rand + 0.2, T.b - 0.2, 0.6, 0.4);
  const sb = life(t, T.b, T.links - 0.1, 0.6, 0.4);
  const sb2 = life(t, T.links + 0.1, T.c - 0.2, 0.6, 0.4);
  const sc = life(t, T.c, T.d - 0.2, 0.6, 0.4);
  const sd = life(t, T.d, T.merk - 0.2, 0.6, 0.4);

  const kick = (at: number, out: number, s: string) => <Kicker x={X} y={104} p={life(t, at, out, 0.6, 0.4)}>{s}</Kicker>;
  const say = (y: number, p: number, children: React.ReactNode, color: string = TEXT.secondary, w = 900) => (
    <Lead x={X} y={y} size={40} width={w} p={p} color={color}>{children}</Lead>
  );
  const part = (i: number, y: number, l: string, s: string, pts: string) => (
    <div key={l} style={{position: 'absolute', left: X, top: y, width: 860, display: 'flex', gap: 26, fontFamily: FONT.body, fontSize: 42, fontWeight: 600, color: TEXT.primary, opacity: s0 * prog(t, T.teile - 0.6 + 0.3 * i, 0.5)}}>
      <span style={{color: Y, width: 44}}>{l}</span>
      <span style={{flex: 1}}>{s}</span>
      <span style={{color: TEXT.secondary}}>{pts}</span>
    </div>
  );
  // Zeile: Formel bei y, sichtbar ab at in Seite s
  const L = (s: number, y: number, at: number, tex: string, extra: Partial<React.ComponentProps<typeof Tex>> = {}) => (
    <Tex tex={tex} x={X} y={y} size={56} opacity={s * prog(t, at, 0.5)} {...extra} />
  );
  const got: [number, number][] = [[T.start, 3], [T.global + 1.5, 4], [T.hwE + 1.5, 3], [T.menge + 1.5, 1]];

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1440, 440]} />
      <Graph t={t} />
      <Points t={t} total={11} got={got} o={life(t, T.a, T.merk, 0.6, 0.5)} />

      {kick(T.reveal + 0.6, T.a - 0.2, 'Die Aufgabe')}
      {kick(T.a, T.b - 0.2, 'a) Nullstellen und Ränder')}
      {kick(T.b, T.c - 0.2, 'b) Monotonie und Tiefpunkt')}
      {kick(T.c, T.d - 0.2, 'c) Wendepunkt')}
      {kick(T.d, T.merk - 0.2, 'd) Wertemenge')}
      {kick(T.merk, OUTRO, 'Für die Klausur')}

      {/* Aufgabe */}
      <Tex tex={R`\cS{f(x)} = x^2 \ln x, \quad x > 0`} x={X} y={300} size={72} opacity={s0} />
      {part(0, 430, 'a)', 'Nullstellen und Grenzwerte', '3 P')}
      {part(1, 520, 'b)', 'Monotonie, Extrempunkte', '4 P')}
      {part(2, 610, 'c)', 'Wendepunkt', '3 P')}
      {part(3, 700, 'd)', 'Wertemenge', '1 P')}

      {/* a) Seite 1 */}
      {L(sa, 270, T.prod, R`x^2 \cdot \ln x = 0`, {size: 64})}
      {L(sa, 390, T.nie, R`x^2 > 0 \;\text{ für }\; x > 0`)}
      {L(sa, 490, T.ln0, R`\ln x = 0 \k{r}{\;\Rightarrow\; \cM{x = 1}}`, {keys: {r: on(T.eins)}})}
      {L(sa, 660, T.inf, R`x \to \infty:\quad x^2 \to \infty,\;\; \ln x \to \infty`, {size: 54})}
      {L(sa, 760, T.infE, R`\cS{f(x)} \to \infty`)}

      {/* a) Seite 2: linker Rand */}
      {L(sa2, 240, T.rand + 0.3, R`x \to 0^+:\quad \k{a}{x^2 \to 0} \k{b}{,\;\; \ln x \to -\infty}`, {size: 54, keys: {a: on(T.q0), b: on(T.l0)}})}
      {say(290, sa2 * life(t, T.unb, T.bruch - 0.1, 0.5, 0.3), <>Null mal minus unendlich ist <Marker p={prog(t, T.unb + 0.3, 0.7)}>unbestimmt</Marker></>, TEXT.primary)}
      {L(sa2, 400, T.bruch, R`x^2 \ln x = \dfrac{\ln x}{x^{-2}}`, {size: 60})}
      <Tex tex={R`\cN{\text{Typ }\; \dfrac{-\infty}{\infty}}`} x={X + 620} y={400} size={48} opacity={sa2 * prog(t, T.typ, 0.5)} />
      {L(sa2, 600, T.lh, R`\lim_{x \to 0^+} \dfrac{\ln x}{x^{-2}} \k{r}{\;\overset{\text{L'H}}{=}\; \lim_{x \to 0^+} \dfrac{x^{-1}}{-2x^{-3}}}`, {display: true, size: 54, keys: {r: on(T.ablO)}})}
      {L(sa2, 790, T.kurz, R`= \lim_{x \to 0^+} \left(-\dfrac{x^2}{2}\right) \k{n}{= \cS{0}}`, {display: true, size: 54, keys: {n: on(T.null)}})}
      {say(890, sa2 * prog(t, T.start + 1.4, 0.5), 'Der Punkt selbst gehört nicht zum Graphen.')}

      {/* b) Seite 1: Ableitung und Nullstelle */}
      {L(sb, 250, T.pr, R`\cK{f'(x)} = 2x \ln x \k{p}{+ x^2 \cdot \tfrac{1}{x}}`, {size: 60, keys: {p: on(T.pr2)}})}
      {L(sb, 355, T.kl, R`\cK{f'(x)} = x\,\k{k}{(2 \ln x + 1)}`, {size: 60, rings: {k: {p: life(t, T.vz + 1, T.frage)}}})}
      {say(425, sb * life(t, T.vz, T.ja, 0.5, 0.3), 'x > 0, also zählt nur die Klammer')}
      {L(sb, 560, T.sie, R`2 \ln x + 1 = 0 \k{r}{\;\Rightarrow\; \ln x = -\tfrac12}`, {keys: {r: on(T.sie + 1)}})}
      {say(640, sb * life(t, T.frage, T.ja - 0.1, 0.5, 0.3), 'Gibt es so ein x?', TEXT.primary)}
      <Ring x={X} y={725} p={(t - T.frageEnd - 0.2) / 3} o={sb * life(t, T.frageEnd, T.ja - 0.1, 0.4, 0.3)} />
      {say(640, sb * prog(t, T.ja + 0.3, 0.5), <>Ja, <Marker p={prog(t, T.ja + 1, 0.7)}>ln x darf negativ sein.</Marker> Nur x nicht.</>, TEXT.primary)}
      {L(sb, 780, T.xm, R`\cY{x = e^{-1/2}} \k{r}{\approx 0{,}607}`, {size: 60, keys: {r: on(T.xmA)}})}

      {/* b) Seite 2: Vorzeichen, Höhe */}
      <Tex tex={R`\cK{f'(x)} = x\,(2 \ln x + 1)`} x={X} y={240} size={56} opacity={sb2} />
      {L(sb2, 350, T.links, R`x < e^{-1/2}:\;\; \cK{f'(x) < 0} \k{r}{,\;\; \cS{f}\text{ fällt}}`, {size: 52, keys: {r: on(T.faellt)}})}
      {L(sb2, 440, T.rechts, R`x > e^{-1/2}:\;\; \cK{f'(x) > 0} \k{r}{,\;\; \cS{f}\text{ wächst}}`, {size: 52, keys: {r: on(T.waechst)}})}
      {L(sb2, 590, T.hoehe, R`\cS{f}\bigl(e^{-1/2}\bigr) = \k{q}{\tfrac1e} \k{m}{\cdot \bigl(-\tfrac12\bigr)} \k{e}{= \cY{-\tfrac{1}{2e}}}`, {keys: {q: on(T.hoeheQ), m: on(T.hoeheM), e: on(T.hoeheE)}})}
      {L(sb2, 720, T.hoeheE + 0.8, R`\cY{\text{Tiefpunkt }\; \bigl(e^{-1/2} \,\big|\, {-\tfrac{1}{2e}}\bigr)}`)}
      {say(800, sb2 * prog(t, T.global, 0.5), <><Marker p={prog(t, T.global + 0.5, 0.7)}>global:</Marker> davor fällt f, danach wächst f</>, TEXT.primary)}

      {/* c) */}
      {L(sc, 240, T.c + 0.8, R`\cK{f'(x)} = 2x \ln x + x`)}
      {L(sc, 335, T.f2, R`\cL{f''(x)} = 2 \ln x + 2 + 1 \k{r}{= 2 \ln x + 3}`, {keys: {r: on(T.f2 + 1)}})}
      {L(sc, 450, T.f20, R`\ln x = -\tfrac32 \k{r}{\;\Rightarrow\; \cL{x = e^{-3/2}}}`, {keys: {r: on(T.xw)}})}
      {say(505, sc * prog(t, T.wechsel, 0.5), <><span style={{color: MATH.lavender.base}}>f″</span> wechselt von − nach +</>, TEXT.primary)}
      {L(sc, 660, T.hw, R`\cS{f}\bigl(e^{-3/2}\bigr) = \k{q}{e^{-3}} \k{m}{\cdot \bigl(-\tfrac32\bigr)} \k{e}{= \cL{-\tfrac{3}{2e^3}}}`, {keys: {q: on(T.hwQ), m: on(T.hwM), e: on(T.hwE)}})}
      {L(sc, 790, T.hwE + 1.2, R`\cL{\text{Wendepunkt }\; \bigl(e^{-3/2} \,\big|\, {-\tfrac{3}{2e^3}}\bigr)}`)}

      {/* d) */}
      {L(sd, 300, T.klein, R`\text{kleinster Wert: }\; \cY{-\tfrac{1}{2e}}`)}
      {L(sd, 420, T.oben, R`\text{nach oben: }\; \cS{f(x)} \to \infty`)}
      {L(sd, 540, T.stetig, R`\cS{f}\text{ stetig} \;\Rightarrow\; \text{jeder Wert dazwischen}`, {size: 52})}
      {L(sd, 720, T.menge, R`\cY{\text{Wertemenge }\; \bigl[-\tfrac{1}{2e},\, \infty\bigr)}`, {size: 64})}

      {/* Merke */}
      <Takeaway x={X} y={330} width={880} size={54} label="Erstens" p={clamp((t - T.m1) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Bei ln x immer den <Marker p={prog(t, T.m1 + 1, 0.7)}>Grenzwert gegen 0</Marker> angeben.</Takeaway>
      <Takeaway x={X} y={610} width={880} size={54} label="Zweitens" p={clamp((t - T.m2) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Nach dem Ableiten <Marker p={prog(t, T.m2 + 0.9, 0.7)}>x ausklammern.</Marker></Takeaway>

      {t < T.reveal + 1.5 && <TaskTitle t={t} origin={ORIGIN} reveal={T.reveal} topic="Kurvendiskussion" title="Quadrat gegen Logarithmus" lead="11 Punkte, Schritt für Schritt gelöst" />}
      {t >= OUTRO && <TaskOutro t={t} at={OUTRO} origin={ORIGIN}>Jetzt du, ohne Hilfe</TaskOutro>}
      {VOICE_READY && <VoiceTrack src={VOICE} clips={CLIPS} />}
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      {got.map(([s]) => <Sfx key={s} at={s} src="sfx/lock.wav" vol={0.1} />)}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
export {TOTAL};
