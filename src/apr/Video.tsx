// Lösungsvideo zu ana-potenzreihen, Aufgabe „Der ganze Weg, einmal schräg“ (7 P)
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
import {HI, LIMIT, LO, X0} from './math';
import {BY, bx, drawScene, ly, NY, ORIGIN, px, sL, sN, sR} from './scene';
import {CLIPS, OUTRO, T, TOTAL, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const R = String.raw;
const Y = MATH.yellow.base;
const SUM = R`\displaystyle\sum_{k=0}^{\infty}`;
const REIHE = R`${SUM} \dfrac{(2x+3)^k}{(2k+1) \cdot 5^k}`;

export const VideoAPR: React.FC = () => {
  useTexFonts();
  const t = useT();
  const on = (at: number, d = 0.5): KeyStyle => ({opacity: prog(t, at, d)});
  const hot = (at: number, out: number, c: string = Y): KeyStyle | undefined => (t >= at && t < out ? {ink: c} : undefined);

  const s0 = life(t, T.reveal + 0.4, T.m - 0.2, 0.6, 0.4);
  const sm = life(t, T.m, T.r - 0.2, 0.6, 0.4);
  const sr = life(t, T.r, T.geh - 0.2, 0.6, 0.4);
  const se = life(t, T.geh, T.re - 0.2, 0.6, 0.4);
  const sR1 = life(t, T.re, T.li - 0.2, 0.6, 0.4);
  const sL1 = life(t, T.li, T.ber - 0.1, 0.6, 0.4);
  const sB = life(t, T.ber + 0.1, T.merk - 0.2, 0.6, 0.4);
  const N = sN(t);
  const ref = life(t, T.einz + 0.6, T.ber - 0.1, 0.6, 0.4);

  const kick = (at: number, out: number, s: string) => <Kicker x={X} y={104} p={life(t, at, out, 0.6, 0.4)}>{s}</Kicker>;
  const F = (tex: string, y: number, o: number, keys?: Record<string, KeyStyle | undefined>, size = 56, marks?: Record<string, number>, rings?: Record<string, {p: number; color?: string}>) => (
    <Tex tex={tex} x={X} y={y} size={size} opacity={o} keys={keys} marks={marks} rings={rings} />
  );
  const say = (y: number, p: number, children: React.ReactNode, color: string = TEXT.secondary, x = X, w = 960) => (
    <Lead x={x} y={y} size={40} width={w} p={p} color={color}>{children}</Lead>
  );
  const part = (y: number, at: number, l: string, s: string, pts: string) => (
    <div key={l} style={{position: 'absolute', left: 1060, top: y, width: 764, display: 'flex', gap: 26, fontFamily: FONT.body, fontSize: 42, fontWeight: 600, color: TEXT.primary, opacity: s0 * prog(t, at, 0.4)}}>
      <span style={{color: Y, width: 44}}>{l}</span>
      <span style={{flex: 1}}>{s}</span>
      <span style={{color: TEXT.secondary}}>{pts}</span>
    </div>
  );
  const tick = (x: number, tex: string, o: number, dy = 58) => <Tex tex={tex} x={px(x)} y={NY + dy} align={0.5} size={44} opacity={N * o} />;

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1440, 440]} />
      <Canvas3D t={t} draw={drawScene} />
      <Points t={t} total={7} got={[[T.koeff + 1.6, 2], [T.alsoE, 1], [T.auss + 0.8, 1], [T.nicht, 1], [T.konE, 1], [T.berE + 1.8, 1]]} o={life(t, T.m, T.merk, 0.6, 0.5)} />

      {kick(T.reveal + 0.6, T.m - 0.2, 'Die Aufgabe')}
      {kick(T.m, T.r - 0.2, 'Mitte und Koeffizient')}
      {kick(T.r, T.geh - 0.2, 'Radius')}
      {kick(T.geh, T.re - 0.2, 'Die Enden')}
      {kick(T.re, T.li - 0.2, 'Rechter Rand')}
      {kick(T.li, T.ber - 0.1, 'Linker Rand')}
      {kick(T.ber + 0.1, T.merk - 0.2, 'Konvergenzbereich')}
      {kick(T.merk, OUTRO, 'Für die Klausur')}

      {/* Aufgabe */}
      {say(280, s0, <>Für welche reellen x konvergiert die Reihe?</>, TEXT.primary)}
      <Tex tex={REIHE} x={X} y={510} size={84} opacity={s0} />
      {part(400, T.w1, '1', 'Mitte und Koeffizient', '2 P')}
      {part(490, T.w2, '2', 'Radius', '2 P')}
      {part(580, T.w3, '3', 'Ränder und Ergebnis', '3 P')}

      {/* Mitte und Koeffizient */}
      {F(R`${SUM} \dfrac{(\k{i}{2x+3})^k}{(2k+1) \cdot 5^k}`, 268, sm, {i: hot(T.da, T.zieh)}, 58)}
      {F(R`(2x+3)^k = \k{b}{\bigl(\cY{2}\,(x + \tfrac32)\bigr)^k} \k{c}{= \cY{2^k}\,(x + \tfrac32)^k}`, 430, sm * prog(t, T.zieh, 0.5), {b: on(T.zieh + 0.7), c: on(T.davor)}, 56)}
      {F(R`${SUM} \k{a}{\dfrac{\cY{2^k}}{(2k+1) \cdot 5^k}}\; (\k{z}{x + \tfrac32})^k`, 590, sm * prog(t, T.wer, 0.6), {a: hot(T.koeff, 1e9, MATH.sky.base), z: hot(T.null, 1e9, MATH.lavender.base)}, 58)}
      {F(R`x + \tfrac32 = 0 \k{r}{\;\Rightarrow\; \cL{x_0 = -\tfrac32}}`, 750, sm * prog(t, T.null, 0.5), {r: on(T.nullE)}, 56)}
      {F(R`\cS{a_k = \dfrac{2^k}{(2k+1) \cdot 5^k}}`, 890, sm * prog(t, T.koeff + 0.5, 0.5), undefined, 56)}

      {/* Radius */}
      {F(R`\left|\dfrac{\k{t}{\cS{a_k}}}{\cS{a_{k+1}}}\right| \k{r}{= \dfrac{2^k}{(2k+1) \cdot 5^k} \cdot \dfrac{(2k+3) \cdot 5^{k+1}}{2^{k+1}}}`, 265, sr * prog(t, T.teil, 0.6), {t: hot(T.frueh, T.kuerz), r: on(T.frueh + 0.9)}, 56)}
      {F(R`\phantom{\left|\dfrac{a_k}{a_{k+1}}\right|} = \dfrac{\k{f}{\cY{5}}}{\k{z}{\cY{2}}} \k{q}{\,\cdot\, \dfrac{2k+3}{2k+1}}`, 440, sr * prog(t, T.fuenf, 0.4), {z: on(T.zwei, 0.3), q: on(T.dazu)}, 56)}
      {F(R`\dfrac{2k+3}{2k+1} \;\longrightarrow\; 1`, 620, sr * prog(t, T.gegen, 0.5), undefined, 56)}
      {F(R`\k{r}{r = \tfrac52}`, 790, sr * prog(t, T.also, 0.5), undefined, 68, undefined, {r: {p: prog(t, T.alsoE, 0.6)}})}

      {/* Enden */}
      {F(R`\cL{x_0 = -\tfrac32} \qquad \cS{r = \tfrac52}`, 250, se, undefined, 56)}
      {F(R`\cL{-\tfrac32} - \cS{\tfrac52} \k{e}{= -4}`, 380, se * prog(t, T.links - 0.4, 0.5), {e: on(T.l4)}, 60)}
      {F(R`\cL{-\tfrac32} + \cS{\tfrac52} \k{e}{= 1}`, 490, se * prog(t, T.rechts - 0.2, 0.5), {e: on(T.l1)}, 60)}
      {F(R`-4 < x < 1: \;\; \cM{\text{konvergent}}`, 630, se * prog(t, T.dazw, 0.5), undefined, 54)}
      {F(R`x < -4 \text{ oder } x > 1: \;\; \cK{\text{divergent}}`, 730, se * prog(t, T.auss, 0.5), undefined, 54)}
      {say(810, se * prog(t, T.ueber, 0.5), <>Bei −4 und 1: <Marker p={prog(t, T.einz + 0.4, 0.7)}>einzeln einsetzen</Marker></>, TEXT.primary)}

      {/* rechts: ursprüngliche Reihe */}
      <Tex tex={REIHE} x={1824} y={250} align={1} size={44} opacity={ref} />

      {/* rechter Rand */}
      {F(R`x = 1: \k{r}{\quad 2 \cdot 1 + 3 = \cY{5}}`, 220, sR1, {r: on(T.reK)}, 56)}
      {F(R`${SUM} \dfrac{\cY{5^k}}{(2k+1) \cdot \cY{5^k}} \k{r}{= ${SUM} \dfrac{1}{2k+1}}`, 360, sR1 * prog(t, T.reF - 0.3, 0.5), {r: on(T.reS)}, 54)}
      {F(R`= 1 + \tfrac13 + \tfrac15 + \dots`, 505, sR1 * life(t, T.reA, T.ab - 0.1, 0.5, 0.3), undefined, 56)}
      {F(R`\cN{\text{harmonisch:}\; 1 + \tfrac12 + \tfrac13 + \dots}`, 610, sR1 * life(t, T.fast, T.ab - 0.1, 0.4, 0.3), undefined, 50)}
      {say(670, sR1 * life(t, T.aber, T.ab - 0.1, 0.4, 0.3), 'Ähnlich reicht nicht: Vergleich nötig', TEXT.primary)}
      {F(R`2k + 1 \;\le\; \cY{?}`, 800, sR1 * life(t, T.frage, T.ab - 0.1, 0.5, 0.3), undefined, 60)}
      <Ring x={500} y={760} p={(t - T.frageE - 0.2) / 3} o={sR1 * life(t, T.frageE, T.ab - 0.1, 0.4, 0.3)} />
      {F(R`k \ge 1: \;\; 2k + 1 \k{r}{\;\le\; 2k + k = 3k}`, 515, sR1 * prog(t, T.ab, 0.5), {r: on(T.abE - 0.2)}, 52)}
      {F(R`\dfrac{1}{2k+1} \;\ge\; \cK{\dfrac{1}{3k}} \k{r}{\;= \cK{\tfrac13 \cdot \dfrac1k}}`, 650, sR1 * prog(t, T.gr + 0.6, 0.5), {r: on(T.unsE)}, 56)}
      {F(R`\cK{\tfrac13 \,{\textstyle\sum}\, \tfrac1k} \text{ divergiert}`, 780, sR1 * prog(t, T.div, 0.5), undefined, 54)}
      {say(840, sR1 * prog(t, T.min, 0.5), <>Minorantenkriterium: <Marker color={MATH.coral.base} p={prog(t, T.min + 1.8, 0.7)}>divergent</Marker></>, TEXT.primary)}

      {/* linker Rand */}
      {F(R`x = -4: \k{r}{\quad 2 \cdot (-4) + 3 = \cY{-5}}`, 220, sL1, {r: on(T.liK)}, 56)}
      {F(R`${SUM} \dfrac{\cY{(-5)^k}}{(2k+1) \cdot \cY{5^k}} \k{r}{= ${SUM} \dfrac{\cY{(-1)^k}}{2k+1}}`, 370, sL1 * prog(t, T.liK + 1.2, 0.5), {r: on(T.liG)}, 54)}
      {F(R`\text{Vorzeichen: }\; +,\, -,\, +,\, -,\, \dots`, 530, sL1 * prog(t, T.liV, 0.5), undefined, 54)}
      {F(R`\dfrac{1}{2k+1} \text{ fällt monoton}\k{r}{\; \text{ und } \to 0}`, 660, sL1 * prog(t, T.fall, 0.5), {r: on(T.gn)}, 54)}
      {say(760, sL1 * prog(t, T.leib + 1.4, 0.5), <>Leibniz-Kriterium: <Marker color={MATH.mint.base} p={prog(t, T.kon, 0.7)}>konvergent</Marker></>, TEXT.primary)}

      {/* Bereich */}
      {F(R`\k{r}{x \in [-4,\; 1)}`, 340, sB * prog(t, T.berE, 0.6), undefined, 84, undefined, {r: {p: prog(t, T.berE + 1.8, 0.6)}})}
      {say(440, sB * prog(t, T.berE + 1.6, 0.5), <><span style={{color: MATH.mint.base}}>−4 gehört dazu</span>, <span style={{color: MATH.coral.base}}>1 nicht</span></>, TEXT.primary)}
      {F(R`-\tfrac32 - (-4) = \tfrac52`, 610, sB * prog(t, T.pro + 0.4, 0.5), undefined, 56)}
      {F(R`1 - (-\tfrac32) = \tfrac52`, 720, sB * prog(t, T.pro + 1, 0.5), undefined, 56)}

      {/* Beschriftung am Zahlenstrahl */}
      {tick(X0, R`\cL{-\tfrac32}`, prog(t, T.nullE, 0.5))}
      {tick(LO, t >= T.konE ? R`\cM{-4}` : R`-4`, prog(t, T.l4, 0.5))}
      {tick(HI, t >= T.nicht ? R`\cK{1}` : R`1`, prog(t, T.l1, 0.5))}
      <Tex tex={R`\cS{\tfrac52}`} x={px(X0 - 1.25)} y={NY - 108} align={0.5} size={48} opacity={N * life(t, T.links - 0.1, T.re, 0.5, 0.5)} />
      <Tex tex={R`\cS{\tfrac52}`} x={px(X0 + 1.25)} y={NY - 108} align={0.5} size={48} opacity={N * life(t, T.rechts + 0.3, T.re, 0.5, 0.5)} />

      {/* Vergleich der Summanden */}
      <Tex tex={R`\dfrac{1}{2k+1}`} x={1460} y={700} align={0.5} size={40} opacity={sR(t) * prog(t, T.gr + 0.6, 0.5)} />
      <Tex tex={R`\cK{\ge\; \dfrac{1}{3k}}`} x={1610} y={700} align={0.5} size={40} opacity={sR(t) * prog(t, T.unsE, 0.5)} />
      {[1, 2, 3, 4, 5, 6, 7, 8].map((k) => <Tex key={k} tex={k === 1 ? 'k{=}1' : String(k)} x={bx(k)} y={BY + 34} align={0.5} size={32} color={MATH.mist.base} opacity={sR(t)} />)}
      {/* Teilsummen */}
      <Lead x={1400} y={620} size={34} width={424} p={sL(t) * prog(t, T.liV + 0.6, 0.5)}>Teilsummen der Reihe</Lead>
      <Lead x={1520} y={ly(LIMIT) + 50} size={34} width={304} p={sL(t) * prog(t, T.gn + 0.8, 0.5)} color={MATH.mint.base}>pendeln sich ein</Lead>

      {/* Merke */}
      <Takeaway x={X} y={300} width={900} size={50} label="Erstens" p={clamp((t - T.m1) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Ablesen: Klammer umformen. Einsetzen: <Marker p={prog(t, T.m1 + 3, 0.7)}>ursprüngliche Reihe.</Marker></Takeaway>
      <Takeaway x={X} y={600} width={900} size={50} label="Zweitens" p={clamp((t - T.m2) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>„Sieht harmonisch aus“ zählt nicht. <Marker p={prog(t, T.m2e, 0.7)}>Vergleich hinschreiben.</Marker></Takeaway>

      {t < T.reveal + 1.5 && <TaskTitle t={t} origin={ORIGIN} reveal={T.reveal} topic="Potenzreihen" title="Der ganze Weg, einmal schräg" lead="7 Punkte, Schritt für Schritt gelöst" />}
      {t >= OUTRO && <TaskOutro t={t} at={OUTRO} origin={ORIGIN}>Jetzt du, ohne Hilfe</TaskOutro>}
      {VOICE_READY && <VoiceTrack src={VOICE} clips={CLIPS} />}
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      {[T.koeff + 1.6, T.alsoE, T.auss + 0.8, T.nicht, T.konE, T.berE + 1.8].map((s) => <Sfx key={s} at={s} src="sfx/lock.wav" vol={0.1} />)}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
export {TOTAL};
