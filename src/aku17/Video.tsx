// Lösungsvideo zu la-kern-bild, Aufgabe „Fünf Spalten, zwei Basen“ (8 P)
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
import {A, col, K1, K2, M1, M2, M3, M4} from './math';
import {camAt, drawScene, ORIGIN, P1, P2, P3, P4, P5, sceneA} from './scene';
import {CLIPS, OUTRO, T, TOTAL, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const R = String.raw;
const SKY = MATH.sky.base;
const COR = MATH.coral.base;
const YEL = MATH.yellow.base;
const MINT = MATH.mint.base;
// feste Spaltenbreite, damit beim Umformen nichts springt
const cell = (v: number, i: number, j: number) => R`\hphantom{{-}0}\mathllap{\k{c${i}${j}}{${v < 0 ? `{-}${-v}` : v}}}`;
const matTex = (m: number[][]) => R`\begin{pmatrix}` + m.map((r, i) => r.map((v, j) => cell(v, i + 1, j + 1)).join('&')).join(R`\\`) + R`\end{pmatrix}`;
const colTex = (v: number[]) => R`\begin{pmatrix}` + v.join(R`\\`) + R`\end{pmatrix}`;
type Keys = Record<string, KeyStyle | undefined>;
const eachCell = (f: (i: number, j: number) => KeyStyle | undefined): Keys => {
  const k: Keys = {};
  for (let i = 1; i <= 4; i++) for (let j = 1; j <= 5; j++) k[`c${i}${j}`] = f(i, j);
  return k;
};
// Zeile i ändert sich zu diesen Zeiten
const EV: [number, number[][]][][] = [
  [[T.hoch1 + 0.3, M4]],
  [[T.hoch2 + 0.2, M4]],
  [[T.s1a + 1.4, M1], [T.s2b, M2], [T.s3 + 1, M3]],
  [[T.s1b + 1.2, M1], [T.s2b + 0.4, M2], [T.s3b + 0.4, M3]],
];
const OPS: [number, number, number, string][] = [
  [3, T.s1a, T.s2 - 0.3, R`-\,2 \cdot \text{I}`],
  [4, T.s1b, T.s2 - 0.3, R`+\,\text{I}`],
  [3, T.s2 + 0.4, T.s3 - 0.3, R`-\,\text{II}`],
  [4, T.s2 + 1.2, T.s3 - 0.3, R`-\,\text{II}`],
  [3, T.s3, T.hoch - 0.3, R`:\,(-3)`],
  [4, T.s3b, T.hoch - 0.3, R`-\,2 \cdot \text{III}`],
  [1, T.hoch, T.piv - 0.2, R`-\,\text{III}`],
  [2, T.hoch + 0.6, T.piv - 0.2, R`-\,\text{III}`],
];

export const VideoAKU17: React.FC = () => {
  useTexFonts();
  const t = useT();
  const on = (at: number, d = 0.5): KeyStyle => ({opacity: prog(t, at, d)});

  const s0 = life(t, T.reveal + 0.4, T.a - 0.2, 0.6, 0.4);
  const sg = life(t, T.a, T.kern - 0.1, 0.6, 0.4);
  const sk = life(t, T.kern + 0.3, T.bild - 0.1, 0.6, 0.4);
  const si = life(t, T.bild + 0.2, T.b - 0.1, 0.6, 0.4);
  const sb = life(t, T.b + 0.1, T.c - 0.1, 0.6, 0.4);
  const sc = life(t, T.c + 0.2, T.schau - 0.1, 0.6, 0.4);
  const sq = life(t, T.schau + 0.2, T.c2 - 0.1, 0.6, 0.4);
  const sd = life(t, T.c2 + 0.2, T.merk - 0.2, 0.6, 0.4);
  const S3 = sceneA(t);

  const kick = (at: number, out: number, s: string) => <Kicker x={X} y={104} p={life(t, at, out, 0.6, 0.4)}>{s}</Kicker>;
  const tag = (tex: string, at: V3, o: number, dx = 0, dy = 0, size = 46) => {
    const q = camAt(t).p(at);
    return o > 0.005 && <Tex tex={tex} x={q[0] + dx} y={q[1] + dy} align={0.5} size={size} opacity={o} />;
  };
  const say = (y: number, p: number, children: React.ReactNode, color: string = TEXT.secondary, x = X, w = 1040) => (
    <Lead x={x} y={y} size={40} width={w} p={p} color={color}>{children}</Lead>
  );
  const part = (i: number, y: number, l: string, s: string, pts: string) => (
    <div key={l} style={{position: 'absolute', left: 1080, top: y, width: 744, display: 'flex', gap: 26, fontFamily: FONT.body, fontSize: 42, fontWeight: 600, color: TEXT.primary, opacity: s0 * prog(t, T.teile - 0.6 + 0.3 * i, 0.5)}}>
      <span style={{color: YEL, width: 44}}>{l}</span>
      <span style={{flex: 1}}>{s}</span>
      <span style={{color: TEXT.secondary}}>{pts}</span>
    </div>
  );

  // laufendes Gauß-Verfahren: jede Zeile hat ihren eigenen Stand
  const gauss = A.map((r, i) => EV[i].reduce((cur, [at, m]) => (t >= at ? m[i] : cur), r));
  const gKeys = eachCell((i, j) => {
    let o = 1;
    let ink: string | undefined;
    for (const [at] of EV[i - 1]) {
      if (Math.abs(t - at) < 0.3) o = Math.abs(t - at) / 0.3;
      if (t >= at && t < at + 1.6) ink = MINT;
    }
    if (t >= T.piv) ink = [1, 2, 4].includes(j) ? SKY : t >= T.frei ? COR : undefined;
    return {opacity: o, ink};
  });
  const GY = 480;
  const GS = 74;
  const pitch = GS * 1.21 * 1.2;
  const rowHot = (from: number, to: number) => t >= from && t < to;
  const box = (x: number, y: number, c: string, o: number, fill = true) => (
    <rect x={x} y={y} width={150} height={78} rx={14} fill={c} fillOpacity={fill ? 0.28 : 0} stroke={c} strokeWidth={3.5} strokeDasharray={fill ? undefined : '12 10'} opacity={o} />
  );

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1440, 440]} />
      <Canvas3D t={t} draw={drawScene} />
      <Points t={t} total={8} got={[[T.aEnd, 5], [T.sur, 1], [T.keine, 1], [T.basis, 1]]} o={life(t, T.a, T.merk, 0.6, 0.5)} />

      {kick(T.reveal + 0.6, T.a - 0.2, 'Die Aufgabe')}
      {kick(T.a, T.kern - 0.1, 'a) Stufenform')}
      {kick(T.kern + 0.3, T.bild - 0.1, 'a) Basis des Kerns')}
      {kick(T.bild + 0.2, T.b - 0.1, 'a) Basis des Bildes')}
      {kick(T.b + 0.1, T.c - 0.1, 'b) Injektiv? Surjektiv?')}
      {kick(T.c + 0.2, T.merk - 0.2, 'c) Andere Spalten')}
      {kick(T.merk, OUTRO, 'Für die Klausur')}

      {/* Aufgabe */}
      <Tex tex={`A = ${matTex(A)}`} x={X} y={470} size={51} opacity={s0} />
      {part(0, 345, 'a)', 'Basis von Kern und Bild', '5 P')}
      {part(1, 440, 'b)', 'Injektiv? Surjektiv?', '1 P')}
      {part(2, 535, 'c)', 'Andere Spalten als Basis?', '2 P')}

      {/* a) Gauß */}
      <Tex tex="A =" x={X} y={GY} size={GS} opacity={sg * (1 - prog(t, T.s1a + 1, 0.4))} />
      <Tex tex={R`A \to`} x={X} y={GY} size={GS} opacity={sg * prog(t, T.s1a + 1.3, 0.4)} />
      <Tex tex={matTex(gauss)} x={280} y={GY} size={GS} opacity={sg} keys={gKeys}
        rings={{c11: {p: prog(t, T.piv + 0.6, 0.5), color: SKY}, c22: {p: prog(t, T.piv + 1, 0.5), color: SKY}, c34: {p: prog(t, T.piv + 1.4, 0.5), color: SKY}}} />
      {OPS.map(([i, at, out, s]) => <Tex key={`${i}${at}`} tex={R`\cM{${s}}`} x={1390} y={GY + (i - 2.5) * pitch} size={60} opacity={sg * life(t, at, out, 0.4, 0.3)} />)}
      <Tex tex={R`\cK{x_3 \text{ und } x_5 \text{ sind frei}}`} x={X} y={830} size={64} opacity={sg * prog(t, T.freiX, 0.5)} />

      {/* a) Kern */}
      <Tex tex={matTex(M4)} x={X} y={322} size={54} opacity={sk}
        keys={eachCell((i, j) => ({ink: (i === 1 && rowHot(T.z1, T.z2)) || (i === 2 && rowHot(T.z2, T.z3)) || (i === 3 && rowHot(T.z3, T.setz1)) ? ([3, 5].includes(j) ? COR : SKY) : undefined}))} />
      <Tex tex={R`x_1 = -2\cK{x_3}`} x={X} y={560} size={60} opacity={sk * prog(t, T.g1, 0.5)} />
      <Tex tex={R`x_2 = \cK{x_3} - 2\cK{x_5}`} x={X} y={655} size={60} opacity={sk * prog(t, T.g2, 0.5)} />
      <Tex tex={R`x_4 = \cK{x_5}`} x={X} y={750} size={60} opacity={sk * prog(t, T.g3, 0.5)} />
      <Tex tex={R`\cK{x_3 = 1,\ x_5 = 0}`} x={1020} y={330} size={46} opacity={sk * prog(t, T.setz1, 0.5)} />
      <Tex tex={R`k_1 = ${colTex(K1)}`} x={1020} y={600} size={56} opacity={sk * prog(t, T.k1, 0.5)} />
      <Tex tex={R`\cK{x_3 = 0,\ x_5 = 1}`} x={1450} y={330} size={46} opacity={sk * prog(t, T.setz2, 0.5)} />
      <Tex tex={R`k_2 = ${colTex(K2)}`} x={1450} y={600} size={56} opacity={sk * prog(t, T.k2, 0.5)} />
      {say(850, sk * prog(t, T.k2 + 0.4, 0.5), <><Marker p={prog(t, T.k2 + 0.6, 0.6)}>Basis des Kerns</Marker></>, TEXT.primary, 1020)}

      {/* a) Bild */}
      <Tex tex={`A = ${matTex(A)}`} x={X} y={320} size={52} opacity={si}
        keys={eachCell((i, j) => ({ink: i === 4 && j === 1 && t >= T.inA ? YEL : t >= T.sp && [1, 2, 4].includes(j) ? SKY : undefined}))}
        rings={{c41: {p: prog(t, T.inA, 0.5)}}} />
      <Tex tex={matTex(M4)} x={1824} y={320} align={1} size={52} opacity={si * 0.85 * prog(t, T.stufe, 0.5)} color={TEXT.secondary}
        keys={eachCell((i) => ({ink: i === 4 && t >= T.dort ? YEL : undefined}))} />
      {say(484, si * prog(t, T.stufe, 0.5), 'Stufenform: nur die Nummern ablesen', TEXT.secondary, 1096, 740)}
      <Tex tex={[1, 2, 4].map((j) => R`\cS{a_${j} = ${colTex(col(j))}}`).join(R`\quad`)} x={X} y={716} size={54} opacity={si * prog(t, T.hol + 0.4, 0.6)} />
      {say(890, si * prog(t, T.hol + 1, 0.5), <><Marker p={prog(t, T.hol + 1.2, 0.6)}>Basis des Bildes</Marker></>, TEXT.primary)}
      <Tex tex={R`\cK{2} + \cS{3} = 5`} x={1300} y={680} size={76} opacity={si * prog(t, T.summe, 0.5)} />
      {say(745, si * prog(t, T.summe + 0.3, 0.5), <><span style={{color: COR}}>Kern</span> + <span style={{color: SKY}}>Bild</span> = Spalten</>, TEXT.primary, 1300, 520)}

      {/* b) */}
      <Tex tex={R`\cK{\ker A} \neq \{0\}`} x={X} y={330} size={64} opacity={sb * prog(t, T.bK, 0.5)} />
      <Tex tex={R`\Rightarrow\; \k{m}{\text{nicht injektiv}}`} x={X} y={435} size={64} opacity={sb * prog(t, T.inj - 0.3, 0.5)} />
      <Tex tex={R`\dim \cS{\operatorname{im} A} = 3 \k{z}{\;<\; 4 = \dim \mathbb{R}^4}`} x={X} y={610} size={60} opacity={sb * prog(t, T.bB, 0.5)} keys={{z: on(T.bZ)}} />
      <Tex tex={R`\Rightarrow\; \text{nicht surjektiv}`} x={X} y={715} size={64} opacity={sb * prog(t, T.sur - 0.3, 0.5)} />
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: sb}}>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            {box(1230, 310 + 98 * i, SKY, 1)}
            <line x1={1395} x2={1395 + 215 * prog(t, T.bB + 0.15 * i, 0.7)} y1={349 + 98 * i} y2={349 + 98 * i} stroke={SKY} strokeWidth={4} opacity={prog(t, T.bB, 0.3)} />
            {box(1625, 310 + 98 * i, SKY, prog(t, T.bB + 0.4 + 0.15 * i, 0.4))}
          </g>
        ))}
        {box(1625, 310 + 98 * 3, MATH.mist.base, prog(t, T.bZ, 0.5), false)}
        {[3, 4].map((i) => (
          <g key={i}>
            {box(1230, 310 + 98 * i, COR, 1)}
            <line x1={1395} x2={1395 + 130 * prog(t, T.bK + 0.2, 0.7)} y1={349 + 98 * i} y2={349 + 98 * i + (792 - (349 + 98 * i)) * prog(t, T.bK + 0.2, 0.7)} stroke={COR} strokeWidth={4} opacity={prog(t, T.bK, 0.3)} />
          </g>
        ))}
      </svg>
      <Tex tex={R`\cK{0}`} x={1555} y={795} align={0.5} size={54} opacity={sb * prog(t, T.bK + 0.7, 0.4)} />
      <Tex tex={R`\mathbb{R}^5`} x={1305} y={255} align={0.5} size={52} opacity={sb} />
      <Tex tex={R`\mathbb{R}^4`} x={1700} y={255} align={0.5} size={52} opacity={sb} />

      {/* c) Einstieg */}
      <Tex tex={R`a_1, a_3, a_5\,? \qquad a_2, a_4, a_5\,?`} x={X} y={270} size={64} opacity={sc * prog(t, T.c + 0.8, 0.5)} />
      <Tex tex={R`\dim \cS{\operatorname{im} A} = 3`} x={X} y={420} size={64} opacity={sc * prog(t, T.cD, 0.5)} />
      {say(510, sc * prog(t, T.cL, 0.6), <>3 Spalten aus dem Bild sind eine Basis, wenn sie <span style={{color: YEL}}>linear unabhängig</span> sind.</>, TEXT.primary, X, 860)}

      {/* c) Beziehungen aus dem Kern */}
      <Tex tex={R`k_1 = ${colTex(K1)} \qquad k_2 = ${colTex(K2)}`} x={X} y={355} size={50} opacity={sq} />
      {say(590, sq * life(t, T.frage, T.antw - 0.1, 0.5, 0.3), 'Was verraten sie über die Spalten von A?', TEXT.primary)}
      <Ring x={X} y={690} p={(t - T.frageEnd - 0.2) / 3} o={sq * life(t, T.frageEnd, T.antw - 0.1, 0.4, 0.3)} />
      <Tex tex={R`-2a_1 + a_2 + \cK{a_3} = 0`} x={X} y={620} size={56} opacity={sq * life(t, T.e1, T.e2 - 0.1, 0.5, 0.3)} />
      <Tex tex={R`\cK{a_3} = 2a_1 - a_2`} x={X} y={710} size={60} opacity={sq * life(t, T.a3, T.e2 - 0.1, 0.5, 0.3)} />
      <Tex tex={R`\cK{a_3} = 2a_1 - a_2`} x={X} y={620} size={60} opacity={sq * prog(t, T.e2 + 0.2, 0.5)} />
      <Tex tex={R`\cK{a_5} = 2a_2 - a_4`} x={X} y={710} size={60} opacity={sq * prog(t, T.a5, 0.5)} />
      <Tex tex={R`a_2,\, a_4,\, \cK{a_5} \text{ sind abhängig}\k{b}{\text{: keine Basis}}`} x={X} y={850} size={56} opacity={sq * prog(t, T.abh, 0.5)} keys={{b: on(T.keine)}} />

      {/* c) a1, a3, a5 */}
      <Tex tex={R`\cK{a_3} = 2a_1 - a_2 \qquad \cK{a_5} = 2a_2 - a_4`} x={X} y={215} size={48} opacity={sd * 0.8} />
      <Tex tex={R`\lambda a_1 + \mu \cK{a_3} + \nu \cK{a_5} = 0`} x={X} y={340} size={58} opacity={sd * prog(t, T.lk, 0.5)} />
      <Tex tex={R`\lambda a_1 + \mu(2a_1 - a_2) + \nu(2a_2 - a_4) = 0`} x={X} y={440} size={54} opacity={sd * prog(t, T.ers + 0.4, 0.5)} />
      <Tex tex={R`\k{a}{(\lambda + 2\mu)}\,a_1 + \k{b}{(2\nu - \mu)}\,a_2 \k{c}{\,-\,\nu}\,a_4 = 0`} x={X} y={545} size={54} opacity={sd * prog(t, T.sort, 0.5)}
        keys={{a: {ink: t >= T.unab ? YEL : undefined}, b: {ink: t >= T.unab ? YEL : undefined}, c: {ink: t >= T.unab ? YEL : undefined}}} />
      <Tex tex={R`\k{n}{\nu = 0}\k{m}{\;\Rightarrow\; \mu = 0}\k{l}{\;\Rightarrow\; \lambda = 0}`} x={X} y={680} size={60} opacity={sd * prog(t, T.nu, 0.5)} keys={{m: on(T.mu), l: on(T.la)}} />
      <Tex tex={R`a_1,\, \cK{a_3},\, \cK{a_5} \text{ sind eine }\k{m}{\text{Basis}}`} x={X} y={815} size={60} opacity={sd * prog(t, T.basis, 0.5)} marks={{m: prog(t, T.basis + 0.4, 0.8)}} />

      {/* Beschriftung im Raum */}
      {tag(R`\cS{a_1}`, P1, S3 * prog(t, T.cD + 0.6, 0.4), 10, -40)}
      {tag(R`\cS{a_2}`, P2, S3 * prog(t, T.cD + 0.9, 0.4), -14, -40)}
      {tag(R`\cS{a_4}`, P4, S3 * prog(t, T.cD + 1.2, 0.4), 44, -10)}
      {tag(R`\cK{a_3}`, P3, S3 * prog(t, T.a3 + 1.5, 0.4), 20, 44)}
      {tag(R`\cK{a_5}`, P5, S3 * prog(t, T.a5 + 1.5, 0.4), 40, 40)}
      <Tex tex={R`\cS{\text{Bild von } A}`} x={ORIGIN[0]} y={ORIGIN[1] - 370} align={0.5} size={44} opacity={S3 * life(t, T.cD, T.merk, 0.5, 0.4)} />

      {/* Merke */}
      <Takeaway x={X} y={330} width={900} size={54} label="Erstens" p={clamp((t - T.m1) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Pivots nennen die Nummern, die Spalten kommen <Marker p={prog(t, T.m1 + 2.4, 0.7)}>aus A.</Marker></Takeaway>
      <Takeaway x={X} y={610} width={900} size={54} label="Zweitens" p={clamp((t - T.m2) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Der <Marker p={prog(t, T.m2 + 0.5, 0.7)}>Kern</Marker> zeigt, wie die Spalten zusammenhängen.</Takeaway>

      {t < T.reveal + 1.5 && <TaskTitle t={t} origin={ORIGIN} reveal={T.reveal} topic="Kern & Bild" title="Fünf Spalten, zwei Basen" lead="8 Punkte, Schritt für Schritt gelöst" />}
      {t >= OUTRO && <TaskOutro t={t} at={OUTRO} origin={ORIGIN}>Jetzt du, ohne Hilfe</TaskOutro>}
      {VOICE_READY && <VoiceTrack src={VOICE} clips={CLIPS} />}
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      {[T.aEnd, T.sur, T.keine, T.basis].map((s) => <Sfx key={s} at={s} src="sfx/lock.wav" vol={0.1} />)}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
export {TOTAL};
