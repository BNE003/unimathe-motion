// Lösungsvideo zu ana-extremwerte, Aufgabe „Der Faktor, der nie null wird“ (10 P)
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
import {at, camAt, drawScene, ORIGIN, PMIN, PSAD, sceneA, YOUT} from './scene';
import {CLIPS, OUTRO, T, TOTAL, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const R = String.raw;
const E = R`\cM{e^{-x}}`;

export const VideoAEX: React.FC = () => {
  useTexFonts();
  const t = useT();
  const on = (a: number, d = 0.5): KeyStyle => ({opacity: prog(t, a, d)});

  const s0 = life(t, T.reveal + 0.4, T.a - 0.1, 0.6, 0.4);
  const sa = life(t, T.a + 0.2, T.null - 0.1, 0.6, 0.4);
  const sn = life(t, T.null + 0.2, T.b - 0.1, 0.6, 0.4);
  const sb = life(t, T.b + 0.2, T.p0 - 0.1, 0.6, 0.4);
  const s1 = life(t, T.p0 + 0.2, T.p2 - 0.1, 0.6, 0.4);
  const s2 = life(t, T.p2 + 0.2, T.c - 0.1, 0.6, 0.4);
  const sc = life(t, T.c + 0.2, T.merk - 0.2, 0.6, 0.4);
  const S3 = sceneA(t);

  const kick = (a: number, out: number, s: string) => <Kicker x={X} y={104} p={life(t, a, out, 0.6, 0.4)}>{s}</Kicker>;
  const tag = (tex: string, p: V3, o: number, dx = 0, dy = 0, size = 42) => {
    const q = camAt(t).p(p);
    return o > 0.005 && <Tex tex={tex} x={q[0] + dx} y={q[1] + dy} align={0.5} size={size} opacity={o} style={{textShadow: '0 0 6px #0A1430, 0 0 12px #0A1430, 0 0 18px #0A1430'}} />;
  };
  const say = (y: number, p: number, children: React.ReactNode, color: string = TEXT.primary, x = X, w = 1000) => (
    <Lead x={x} y={y} size={40} width={w} p={p} color={color}>{children}</Lead>
  );
  const part = (i: number, y: number, l: string, s: string, pts: string) => (
    <div key={l} style={{position: 'absolute', left: 1060, top: y, width: 764, display: 'flex', gap: 26, fontFamily: FONT.body, fontSize: 42, fontWeight: 600, color: TEXT.primary, opacity: s0 * prog(t, T.teile + 0.4 + 0.9 * i, 0.5)}}>
      <span style={{color: MATH.yellow.base, width: 44}}>{l}</span>
      <span style={{flex: 1}}>{s}</span>
      <span style={{color: TEXT.secondary}}>{pts}</span>
    </div>
  );

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1440, 440]} />
      <Canvas3D t={t} draw={drawScene} />
      <Points t={t} total={10} got={[[T.fy + 1, 2], [T.krit2, 2], [T.yy + 0.6, 2], [T.min, 1], [T.wert2 + 0.6, 1], [T.gmin, 1], [T.kein, 1]]} o={life(t, T.a, T.merk, 0.6, 0.5)} />

      {kick(T.reveal + 0.6, T.a - 0.1, 'Die Aufgabe')}
      {kick(T.a + 0.2, T.b - 0.1, 'a) Kritische Punkte')}
      {kick(T.b + 0.2, T.p0 - 0.1, 'b) Zweite Ableitungen')}
      {kick(T.p0 + 0.2, T.p2 - 0.1, 'b) Der Ursprung')}
      {kick(T.p2 + 0.2, T.c - 0.1, 'b) Der Punkt (2, 0)')}
      {kick(T.c + 0.2, T.merk - 0.2, 'c) Globale Extrema')}
      {kick(T.merk, OUTRO, 'Für die Klausur')}

      {/* Aufgabe */}
      <Tex tex={R`f(x, y) = (x^2 + y^2)\, \k{e}{e^{-x}}`} x={X} y={470} size={66} opacity={s0} keys={{e: {ink: t >= T.faktor ? MATH.mint.base : undefined}}} />
      <Tex tex={R`\cM{e^{-x} \ne 0}`} x={X} y={610} size={60} opacity={s0 * prog(t, T.faktor + 5, 0.5)} />
      {part(0, 345, 'a)', 'Kritische Punkte', '4 P')}
      {part(1, 440, 'b)', 'Art und Funktionswerte', '4 P')}
      {part(2, 535, 'c)', 'Globale Extrema', '2 P')}

      {/* a) Ableiten */}
      <Tex tex={R`f(x, y) = (x^2 + y^2)\, ${E}`} x={X} y={250} size={58} opacity={sa} />
      <Tex tex={R`\cK{f_x} = \k{a}{2x\, ${E}} \k{b}{\;-\; (x^2 + y^2)\, ${E}}`} x={X} y={390} size={58} opacity={sa * prog(t, T.nachx + 0.6, 0.5)} keys={{a: on(T.kl), b: on(T.minus)}} />
      <Tex tex={R`\cK{f_x} = \k{a}{(2x - x^2 - y^2)}\, ${E}`} x={X} y={510} size={58} opacity={sa * prog(t, T.aus + 0.6, 0.5)} keys={{a: on(T.bleibt)}} />
      <Tex tex={R`\cS{f_y} = 2y\, ${E}`} x={X} y={660} size={58} opacity={sa * prog(t, T.fy, 0.5)} />

      {/* a) Nullsetzen */}
      <Tex tex={R`\cK{f_x} = (2x - x^2 - y^2)\, ${E} = 0`} x={X} y={225} size={56} opacity={sn} />
      <Tex tex={R`\cS{f_y} = 2y\, ${E} = 0`} x={X} y={320} size={56} opacity={sn} />
      <Tex tex={R`\k{m}{e^{-x} \ne 0}`} x={X + 520} y={320} size={56} opacity={sn * prog(t, T.nie, 0.5)} rings={{m: {p: prog(t, T.schreib, 0.6)}}} />
      <Tex tex={R`2y = 0 \;\Rightarrow\; \cS{y = 0}`} x={X} y={460} size={58} opacity={sn * prog(t, T.y0, 0.5)} />
      <Tex tex={R`2x - x^2 \k{p}{\;=\; x\,(2 - x) = 0}`} x={X} y={565} size={58} opacity={sn * prog(t, T.ein, 0.5)} keys={{p: on(T.prod)}} />
      <Tex tex={R`\cK{x = 0} \quad\text{oder}\quad \cK{x = 2}`} x={X} y={670} size={58} opacity={sn * prog(t, T.x02, 0.5)} />
      <Tex tex={R`\cY{(0, 0)} \k{b}{\quad\text{und}\quad \cY{(2, 0)}}`} x={X} y={800} size={68} opacity={sn * prog(t, T.krit, 0.5)} keys={{b: on(T.krit2)}} />

      {/* b) zweite Ableitungen */}
      <Tex tex={R`\cK{f_x} = (2x - x^2 - y^2)\, ${E}`} x={X} y={225} size={54} opacity={sb * 0.8} />
      <Tex tex={R`f_{xx} = \bigl(\k{a}{2 - 2x}\k{b}{\, - (2x - x^2 - y^2)}\bigr)\, ${E}`} x={X} y={350} size={54} opacity={sb * prog(t, T.xx1, 0.5)} keys={{b: on(T.xx2)}} />
      <Tex tex={R`f_{xx} = (2 - 4x + x^2 + y^2)\, ${E}`} x={X} y={450} size={56} opacity={sb * prog(t, T.xx3, 0.5)} />
      <Tex tex={R`f_{xy} = -2y\, ${E}`} x={X} y={570} size={56} opacity={sb * prog(t, T.xy + 0.6, 0.5)} />
      <Tex tex={R`f_{yy} = 2\, ${E}`} x={X} y={670} size={56} opacity={sb * prog(t, T.yy, 0.5)} />
      <Tex tex={R`\cS{y = 0} \k{r}{\;\Rightarrow\; f_{xy} = 0}`} x={X} y={810} size={58} opacity={sb * prog(t, T.weg, 0.5)} keys={{r: on(T.weg2)}} />

      {/* b) Ursprung */}
      <Tex tex={R`\cM{e^{-0}} = e^0 = 1`} x={X} y={230} size={58} opacity={s1 * prog(t, T.p0 + 0.6, 0.5)} />
      <Tex tex={R`H_f(0, 0) = \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}`} x={X} y={385} size={62} opacity={s1 * prog(t, T.h0 + 0.6, 0.5)} />
      <Tex tex={R`\det H_f = 4 > 0 \k{b}{,\quad f_{xx} = 2 > 0}`} x={X} y={550} size={58} opacity={s1 * prog(t, T.det0, 0.5)} keys={{b: on(T.pos0)}} />
      {say(645, s1 * prog(t, T.min, 0.5), <Marker p={prog(t, T.min + 0.3, 0.7)}>Lokales Minimum</Marker>)}
      <Tex tex={R`f(0, 0) = 0`} x={X} y={775} size={58} opacity={s1 * prog(t, T.wert0, 0.5)} />

      {/* b) (2, 0) */}
      <Tex tex={R`2 - 4 \cdot 2 + 2^2 \k{a}{\;=\; 2 - 8 + 4} \k{b}{\;=\; -2}`} x={X} y={230} size={56} opacity={s2 * prog(t, T.p2 + 1, 0.5)} keys={{a: on(T.p2k), b: on(T.p2e)}} />
      <Tex tex={R`H_f(2, 0) = \begin{pmatrix} \cK{-2}e^{-2} & 0 \\ 0 & \cS{2}e^{-2} \end{pmatrix}`} x={X} y={385} size={60} opacity={s2 * prog(t, T.unten, 0.5)} />
      {say(520, s2 * life(t, T.frage, T.det2 - 0.1, 0.5, 0.3), 'Verschiedene Vorzeichen: Was für ein Punkt ist das?')}
      <Ring x={X} y={610} p={(t - T.frageEnd - 0.2) / 3} o={s2 * life(t, T.frageEnd, T.det2 - 0.1, 0.4, 0.3)} />
      <Tex tex={R`\det H_f = -4e^{-4} < 0`} x={X} y={550} size={58} opacity={s2 * prog(t, T.det2, 0.5)} />
      {say(645, s2 * prog(t, T.sat, 0.5), <Marker p={prog(t, T.sat + 0.3, 0.7)}>Sattelpunkt</Marker>)}
      <Tex tex={R`f(2, 0) = 4e^{-2} \approx 0{,}54`} x={X} y={775} size={58} opacity={s2 * prog(t, T.wert2, 0.5)} />

      {/* c) */}
      <Tex tex={R`x^2 + y^2 \ge 0 \k{b}{,\quad \cM{e^{-x} > 0}}`} x={X} y={250} size={60} opacity={sc * prog(t, T.c1, 0.5)} keys={{b: on(T.c2)}} />
      <Tex tex={R`\Rightarrow\; f(x, y) \ge 0 \k{b}{,\quad f(0, 0) = 0}`} x={X} y={355} size={60} opacity={sc * prog(t, T.c3, 0.5)} keys={{b: on(T.c4)}} />
      {say(420, sc * prog(t, T.gmin, 0.5), <Marker p={prog(t, T.gmin + 0.3, 0.7) * (1 - prog(t, T.kein, 0.4))}>Globales Minimum 0 im Ursprung</Marker>)}
      <Tex tex={R`\cK{x = 0}{:}\k{b}{\quad f(0, y) = \cS{y^2}}\k{c}{\;\to\; \infty}`} x={X} y={640} size={60} opacity={sc * prog(t, T.yachse + 0.6, 0.5)} keys={{b: on(T.yq), c: on(T.wachs)}} />
      {say(710, sc * prog(t, T.kein, 0.5), <Marker p={prog(t, T.kein + 0.3, 0.7)}>Kein globales Maximum</Marker>)}

      {/* Beschriftung im Raum */}
      {tag(R`\cK{x}`, [4.15, 0, 0], S3, 26, 10)}
      {tag(R`\cS{y}`, [0, -1.95, 0], S3, -24, 14)}
      {tag(R`\cY{(0, 0)}`, PMIN, S3 * prog(t, T.krit + 0.3, 0.4), -20, 50)}
      {tag(R`\cY{(2, 0)}`, PSAD, S3 * prog(t, T.krit2 + 0.3, 0.4) * (1 - life(t, T.sat + 0.4, T.c, 0.4, 0.5)), 56, 46)}
      {tag(R`\cS{f(0, y) = y^2}`, at(0, -YOUT), S3 * life(t, T.wachs + 0.8, T.merk, 0.5, 0.4), 40, -42, 44)}

      {/* Merke */}
      <Takeaway x={X} y={330} width={940} size={54} label="Erstens" p={clamp((t - T.m1) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>e-Funktion ausklammern und <Marker p={prog(t, T.m1 + 2.6, 0.7)}>„nie null“</Marker> dazuschreiben.</Takeaway>
      <Takeaway x={X} y={610} width={940} size={54} label="Zweitens" p={clamp((t - T.m2) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>Auch die zweite Ableitung braucht die <Marker p={prog(t, T.m2 + 1.6, 0.7)}>Produktregel.</Marker></Takeaway>

      {t < T.reveal + 1.5 && <TaskTitle t={t} origin={ORIGIN} reveal={T.reveal} topic="Extremwerte mehrerer Variablen" title="Der Faktor, der nie null wird" lead="10 Punkte, Schritt für Schritt gelöst" />}
      {t >= OUTRO && <TaskOutro t={t} at={OUTRO} origin={ORIGIN}>Jetzt du, ohne Hilfe</TaskOutro>}
      {VOICE_READY && <VoiceTrack src={VOICE} clips={CLIPS} />}
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      {[T.krit2, T.min, T.sat, T.gmin, T.kein].map((s) => <Sfx key={s} at={s} src="sfx/lock.wav" vol={0.1} />)}
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
export {TOTAL};
