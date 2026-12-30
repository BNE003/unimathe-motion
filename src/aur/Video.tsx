// Lösungsvideo zu Untervektorräumen, Aufgabe „Vier Räume, vier Bedingungen“ (8 P)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Points, Ring, Sfx, TaskOutro, TaskTitle, VoiceTrack} from '../aufgabe/kit';
import {V3} from '../ds/canvas3d/camera';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {KeyStyle, Tex} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {Balken, Liste, Null} from './Bilder';
import {cam, drawScene, KS, ORIGIN, plane, planeAt, sceneA} from './scene';
import {CLIPS, OUTRO, T, TOTAL, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const XR = 1040;
const R = String.raw;
const pm = (s: string) => R`\begin{pmatrix}` + s + R`\end{pmatrix}`;

export const VideoAUR: React.FC = () => {
  useTexFonts();
  const t = useT();
  const on = (a: number, d = 0.5): KeyStyle => ({opacity: prog(t, a, d)});
  const pg = (a: number, b: number) => life(t, a + 0.25, b - 0.1, 0.6, 0.35);
  const s0 = life(t, T.reveal + 0.4, T.p - 0.2, 0.6, 0.4);
  const sp = pg(T.p, T.a);
  const sa = pg(T.a, T.b);
  const sb = pg(T.b, T.c);
  const sc = pg(T.c, T.d);
  const sd = pg(T.d, T.merk);

  const kick = (a: number, b: number, s: string) => <Kicker x={X} y={104} p={pg(a, b)}>{s}</Kicker>;
  const F = (y: number, o: number, tex: string, keys?: Record<string, KeyStyle | undefined>, size = 56, x = X) => <Tex tex={tex} x={x} y={y} size={size} opacity={o} keys={keys} />;
  const say = (y: number, p: number, children: React.ReactNode, color: string = TEXT.primary, x = X, w = 900) => (
    <Lead x={x} y={y} size={40} width={w} p={p} color={color}>{children}</Lead>
  );
  const menge = (i: number, y: number, l: string, tex: string) => (
    <React.Fragment key={l}>
      <Lead x={X} y={y - 28} size={42} p={s0 * prog(t, T.reveal + 0.8 + 0.35 * i, 0.5)} color={MATH.yellow.base} style={{fontWeight: 600}}>{l}</Lead>
      <Tex tex={tex} x={X + 80} y={y} size={50} opacity={s0 * prog(t, T.reveal + 0.8 + 0.35 * i, 0.5)} />
      <Lead x={1724} y={y - 28} size={42} width={100} p={s0 * prog(t, T.punkte + 0.15 * i, 0.5)} style={{fontWeight: 600, textAlign: 'right'}}>2 P</Lead>
    </React.Fragment>
  );
  const urteil = (o: number, at: number, i: string, ja: boolean) => (
    <Lead x={XR} y={930} size={40} width={784} p={o * prog(t, at, 0.5)} color={TEXT.primary} style={{textAlign: 'center', fontWeight: 600}}>
      M<span style={{fontSize: 28, position: 'relative', top: 8}}>{i}</span> ist <Marker p={prog(t, at + 0.4, 0.7)} color={ja ? MATH.mint.base : MATH.coral.base}>{ja ? 'ein' : 'kein'} Untervektorraum</Marker>
    </Lead>
  );
  const tag = (tex: string, q: V3, o: number, dx: number, dy: number, size = 42) => {
    const p = cam.p(q);
    return o > 0.005 && <Tex tex={tex} x={p[0] + dx} y={p[1] + dy} align={0.5} size={size} opacity={o} />;
  };
  const S3 = sceneA(t) * (1 - prog(t, T.merk - 0.2, 0.4));

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1440, 440]} />
      <Canvas3D t={t} draw={drawScene} />
      <Points t={t} total={8} got={[[T.aEnd + 0.4, 2], [T.bEnd + 0.4, 2], [T.cEnd + 0.4, 2], [T.dEnd + 0.4, 2]]} o={life(t, T.a, T.merk, 0.6, 0.5)} />

      {kick(T.reveal + 0.4, T.p, 'Die Aufgabe')}
      {kick(T.p, T.a, 'Drei Prüfungen')}
      {kick(T.a, T.b, 'a) Matrizen')}
      {kick(T.b, T.c, 'b) Polynome')}
      {kick(T.c, T.d, 'c) Folgen')}
      {kick(T.d, T.merk, 'd) Vektoren im Raum')}
      {kick(T.merk, OUTRO, 'Für die Klausur')}

      {/* Aufgabe */}
      {menge(0, 270, 'a)', R`M_1 = \Bigl\{` + pm(R`a&b\\c&d`) + R`\Bigm|\, a + d = b - c\Bigr\} \subseteq \mathbb{R}^{2\times 2}`)}
      {menge(1, 420, 'b)', R`M_2 = \{\,p \in P_2 \mid p'(1) = p(0) + 1\,\} \subseteq P_2`)}
      {menge(2, 550, 'c)', R`M_3 = \{\,(x_n) \mid x_{n+2} = x_{n+1} + x_n \text{ für alle } n \in \mathbb{N}\,\}`)}
      {menge(3, 680, 'd)', R`M_4 = \{\,(x, y, z) \in \mathbb{R}^3 \mid x + y \in \mathbb{Z}\,\}`)}
      {say(800, s0 * prog(t, T.frage, 0.6), 'Untervektorraum: beweisen oder widerlegen?')}

      {/* Kriterium */}
      {F(260, sp * prog(t, T.p1, 0.5), R`\text{Nullvektor:}`, undefined, 60)}
      {F(260, sp * prog(t, T.p1 + 0.3, 0.5), R`0 \in M`, undefined, 60, 520)}
      {F(380, sp * prog(t, T.p2, 0.5), R`\text{Summe:}`, undefined, 60)}
      {F(380, sp * prog(t, T.p2 + 0.3, 0.5), R`\cS{u}, \cL{v} \in M \;\Rightarrow\; \cS{u} + \cL{v} \in M`, undefined, 60, 520)}
      {F(500, sp * prog(t, T.p3, 0.5), R`\text{Vielfaches:}`, undefined, 60)}
      {F(500, sp * prog(t, T.p3 + 0.3, 0.5), R`\cS{u} \in M,\; \cY{\lambda} \in \mathbb{R} \;\Rightarrow\; \cY{\lambda} \cS{u} \in M`, undefined, 60, 520)}
      {say(640, sp * prog(t, T.schau, 0.5), 'Erster Blick auf die Bedingung:', TEXT.secondary)}
      {say(720, sp * prog(t, T.ja, 0.5), <>Gleichung ohne feste Zahl: <span style={{color: MATH.mint.base}}>eher ja</span></>)}
      {say(790, sp * prog(t, T.nein, 0.5), <>Eine Zahl wie <span style={{color: MATH.coral.base}}>+1</span> bleibt übrig: <span style={{color: MATH.coral.base}}>eher nein</span></>)}

      {/* a) */}
      <Liste t={t} o={sa} h={[[T.aNullE, true], [T.aSortE, true], [T.aLamE, true]]} />
      {F(240, sa * prog(t, T.aBed, 0.5), R`M_1\colon\;\; a + d = b - c`, undefined, 60)}
      {say(310, sa * life(t, T.aBew, T.aZwei - 0.1, 0.5, 0.3), <>Keine feste Zahl: <span style={{color: MATH.mint.base}}>Beweis versuchen</span></>, TEXT.secondary)}
      {F(430, sa * life(t, T.aNullR, T.aZwei - 0.1, 0.5, 0.3), R`0 + 0 = 0 - 0`)}
      {F(355, sa * prog(t, T.aGilt - 0.3, 0.5), R`\cS{a + d = b - c}`)}
      {F(435, sa * prog(t, T.aGilt + 0.2, 0.5), R`\cL{a' + d' = b' - c'}`)}
      {F(555, sa * prog(t, T.aAdd, 0.5), R`(\cS{a} + \cL{a'}) + (\cS{d} + \cL{d'})`)}
      {F(635, sa * prog(t, T.aAdd + 0.7, 0.5), R`= (\cS{b - c}) + (\cL{b' - c'})`)}
      {F(715, sa * prog(t, T.aSort, 0.5), R`= (\cS{b} + \cL{b'}) - (\cS{c} + \cL{c'})`)}
      {F(835, sa * prog(t, T.aLam, 0.5), R`\cY{\lambda}\cS{a} + \cY{\lambda}\cS{d} = \cY{\lambda}\cS{b} - \cY{\lambda}\cS{c}`)}
      {F(400, sa * life(t, T.aNull, T.aZwei - 0.1, 0.5, 0.3), R`0 = ` + pm(R`0&0\\0&0`), undefined, 56, XR + 40)}
      {F(365, sa * prog(t, T.aZwei + 0.3, 0.5), R`\cS{A = ` + pm(R`a&b\\c&d`) + '}', undefined, 52, XR)}
      {F(365, sa * prog(t, T.aZwei + 0.8, 0.5), R`\cL{A' = ` + pm(R`a'&b'\\c'&d'`) + '}', undefined, 52, XR + 392)}
      {F(550, sa * prog(t, T.aAdd, 0.5), R`\cS{A} + \cL{A'} = ` + pm(R`\cS{a} + \cL{a'}&\cS{b} + \cL{b'}\\\cS{c} + \cL{c'}&\cS{d} + \cL{d'}`), undefined, 52, XR)}
      {F(735, sa * prog(t, T.aLam, 0.5), R`\cY{\lambda} \cS{A} = ` + pm(R`\cY{\lambda} \cS{a}&\cY{\lambda} \cS{b}\\\cY{\lambda} \cS{c}&\cY{\lambda} \cS{d}`), undefined, 52, XR)}
      {urteil(sa, T.aEnd, '1', true)}

      {/* b) */}
      <Liste t={t} o={sb} h={[[T.bNe, false], null, null]} />
      <Null t={t} o={sb} />
      {F(240, sb * prog(t, T.bBed, 0.5), R`M_2\colon\;\; p'(1) = p(0) \k{e}{\,+\, \cK{1}}`, {e: on(T.bPlus)}, 60)}
      {say(310, sb * life(t, T.bTest - 0.6, T.bNull - 0.1, 0.5, 0.3), <>Feste Zahl: <span style={{color: MATH.coral.base}}>Nullvektor testen</span></>, TEXT.secondary)}
      {F(370, sb * prog(t, T.bNull, 0.5), R`\text{Nullpolynom: }\; \cS{p(x) = 0}`)}
      {F(490, sb * prog(t, T.bL, 0.5), R`\text{links: }\; p'(x) = 0 \k{r}{\;\Rightarrow\; \cS{p'(1) = 0}}`, {r: on(T.bLE)})}
      {F(590, sb * prog(t, T.bR, 0.5), R`\text{rechts: }\; p(0) + 1 = 0 + 1 \k{r}{\;= \cK{1}}`, {r: on(T.bRE)})}
      {F(720, sb * prog(t, T.bNe, 0.5), R`\cS{0} \neq \cK{1} \;\Rightarrow\; 0 \notin M_2`, undefined, 64)}
      {say(810, sb * prog(t, T.bMehr, 0.5), 'Ein Gegenbeispiel genügt.', TEXT.secondary)}
      {urteil(sb, T.bEnd, '2', false)}

      {/* c) */}
      <Liste t={t} o={sc} h={[[T.cNullE, true], [T.cAlsoE, true], [T.cLamE, true]]} />
      <Balken t={t} o={sc} />
      {F(240, sc * prog(t, T.cBed, 0.5), R`M_3\colon\;\; x_{n+2} = x_{n+1} + x_n`, undefined, 60)}
      {F(350, sc * life(t, T.cNull, T.cZwei - 0.1, 0.5, 0.3), R`\text{Nullfolge: }\; 0 = 0 + 0`)}
      {F(350, sc * prog(t, T.cZwei + 0.4, 0.5), R`\cL{y_{n+2} = y_{n+1} + y_n}`)}
      {F(480, sc * prog(t, T.cAdd, 0.5), R`\cS{x_{n+2}} + \cL{y_{n+2}}`)}
      {F(565, sc * prog(t, T.cEin, 0.5), R`= (\cS{x_{n+1} + x_n}) + (\cL{y_{n+1} + y_n})`)}
      {F(650, sc * prog(t, T.cSort, 0.5), R`= (\cS{x_{n+1}} + \cL{y_{n+1}}) + (\cS{x_n} + \cL{y_n})`)}
      {F(780, sc * prog(t, T.cLam, 0.5), R`\cY{\lambda}\cS{x_{n+2}} = \cY{\lambda}\cS{x_{n+1}} + \cY{\lambda}\cS{x_n}`)}
      {say(855, sc * prog(t, T.cAlle, 0.5), <>Dazuschreiben: für <Marker p={prog(t, T.cAlle + 1, 0.7)}>alle n</Marker></>)}
      {urteil(sc, T.cEnd, '3', true)}

      {/* d) */}
      <Liste t={t} o={sd} h={[[T.dNullE, true], [T.dSumE, true], [T.dNicht + 0.8, false]]} />
      {F(240, sd * prog(t, T.dBed, 0.5), R`M_4\colon\;\; x + y \in \mathbb{Z}`, undefined, 60)}
      {F(350, sd * prog(t, T.dNull, 0.5), R`\text{Nullvektor: }\; 0 + 0 = 0 \in \mathbb{Z}`)}
      {F(440, sd * prog(t, T.dSum, 0.5), R`\text{Summe: }\; \text{ganz} + \text{ganz} = \text{ganz}`)}
      {say(510, sd * life(t, T.dViele, T.dFehlt - 0.1, 0.5, 0.3), <>Hier aufhören? <span style={{color: MATH.coral.base}}>Das wäre falsch.</span></>, TEXT.secondary)}
      {F(540, sd * life(t, T.dFehlt, T.dV - 0.1, 0.5, 0.3), R`\text{Vielfaches: }\; \cY{\lambda} = \;?`)}
      <Ring x={X} y={610} p={(t - T.dFrageE - 0.2) / 3} o={sd * life(t, T.dFrageE, T.dV - 0.1, 0.4, 0.3)} />
      {F(560, sd * prog(t, T.dV, 0.5), R`\cY{v = (1, 0, 0)} \k{r}{\colon\;\; 1 + 0 = 1 \in \mathbb{Z}}`, {r: on(T.dVE + 0.6)})}
      {F(670, sd * prog(t, T.dHalb, 0.5), R`\tfrac12 \cdot \cY{v} = \bigl(\tfrac12, 0, 0\bigr)`)}
      {F(780, sd * prog(t, T.dXY, 0.5), R`\tfrac12 + 0 = \cK{\tfrac12} \k{r}{\;\notin \mathbb{Z}}`, {r: on(T.dNicht)})}
      {urteil(sd, T.dEnd, '4', false)}
      {KS.map((k) => <React.Fragment key={k}>{tag(R`\cS{${k}}`, plane(k)(0, 1), S3 * prog(t, planeAt(k) + 0.3, 0.5), 0, -30)}</React.Fragment>)}
      {tag(R`\cS{x + y =\;}`, plane(-1)(0, 1), S3 * prog(t, planeAt(-1) + 0.3, 0.5), -126, -30)}

      {/* Merke */}
      <Takeaway x={X} y={310} width={900} size={54} label="Erstens" p={clamp((t - T.m1) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Ja: alle drei Prüfungen beweisen. Nein: <Marker p={prog(t, T.m1b + 0.6, 0.7)}>ein Gegenbeispiel.</Marker></Takeaway>
      <Takeaway x={X} y={610} width={900} size={54} label="Zweitens" p={clamp((t - T.m2) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Beim Vielfachen auch <Marker p={prog(t, T.m2 + 1.1, 0.7)}>Brüche</Marker> und negative Zahlen testen.</Takeaway>

      {t < T.reveal + 1.5 && <TaskTitle t={t} origin={ORIGIN} reveal={T.reveal} topic="Untervektorräume" title="Vier Räume, vier Bedingungen" lead="8 Punkte, Schritt für Schritt gelöst" />}
      {t >= OUTRO && <TaskOutro t={t} at={OUTRO} origin={ORIGIN}>Jetzt du, ohne Hilfe</TaskOutro>}
      {VOICE_READY && <VoiceTrack src={VOICE} clips={CLIPS} />}
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      {[T.aEnd, T.bEnd, T.cEnd, T.dEnd].map((s) => <Sfx key={s} at={s + 0.4} src="sfx/lock.wav" vol={0.1} />)}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
export {TOTAL};
