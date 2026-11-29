// MA-V3 „Was Gauß mit den Ebenen macht“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {V3} from '../ds/canvas3d/camera';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex, TexMorph} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {E1, P} from './math';
import {camAt, disc, drawScene, main, plane2, plane3, special} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const row = (c: string, v: (string | number)[]) => v.map((x) => `\\${c}{${x}}`).join(' & ');
const R1 = row('cW', [1, 1, 1, 6]);
const R2 = [row('cL', [2, 1, -1, 1]), row('cL', [0, -1, -3, -11])];
const R3 = [row('cK', [1, -1, 2, 5]), row('cK', [0, -2, 1, -1]), row('cK', [0, 0, 7, 21])];
const mat = (a: string, b: string, c: string) => String.raw`\left(\begin{array}{rrr|r} ${a} \\ ${b} \\ ${c} \end{array}\right)`;
const M0 = mat(R1, R2[0], R3[0]);
const M1 = mat(R1, R2[1], R3[0]);
const M2 = mat(R1, R2[1], R3[1]);
const M3 = mat(R1, R2[1], R3[2]);

const F = {
  z: String.raw`\cK{7z = 21} \;\Rightarrow\; z = 3`,
  y: String.raw`\cL{-y - 9 = -11} \;\Rightarrow\; y = 2`,
  x: String.raw`\cW{x + 2 + 3 = 6} \;\Rightarrow\; x = 1`,
  sol: String.raw`(x,\,y,\,z) = (1,\,2,\,3)`,
  a: String.raw`\cK{\mathrm{III} = \mathrm{I} + \mathrm{II}}:\ \ (3\;\;2\;\;0 \mid 7) \;\leadsto\; (0\;\;0\;\;0 \mid 0)`,
  b: String.raw`\cK{\text{rechte Seite} + 1}:\ \ (3\;\;2\;\;0 \mid 8) \;\leadsto\; (0\;\;0\;\;0 \mid 1)`,
};

export const VideoIMA3: React.FC = () => {
  useTexFonts();
  const t = useT();
  const cam = camAt(t);
  const P2s = (p: V3) => cam.p(p);
  const tex = (s: string, p: [number, number], op: number, size = 40, dx = 0, dy = 0) =>
    op > 0.005 && <Tex tex={s} x={p[0] + dx} y={p[1] + dy} align={0.5} valign={0.5} size={size} opacity={op} />;
  const m = main(t);
  const sp = special(t);

  const s1 = life(t, T.sys, T.gauss, 0.6, 0.5);
  const s24 = life(t, T.gauss, T.ablesen, 0.6, 0.5);
  const s56 = life(t, T.ablesen, T.nichtImmer, 0.6, 0.5);
  const s7 = life(t, T.nichtImmer, T.regel, 0.6, 0.5);

  // Matrix: Die geänderte Zeile wechselt mitten in der Drehung (kurze Überblendung)
  const matOp = life(t, T.sys, T.nichtImmer, 0.6, 0.6);
  const MY = 330;
  const sw = (at: number) => prog(t, at, 0.5);
  const w1 = sw(T.dreht + 1.4);
  const w2 = sw(T.auch + 1.2);
  const w3 = sw(T.nochmal + 1.4);
  const states: [string, number][] = [
    [M0, 1 - w1],
    [M1, w1 * (1 - w2)],
    [M2, w2 * (1 - w3)],
    [M3, w3],
  ];
  const matEl = states.map(([tx, o], i) => (o > 0.005 ? <Tex key={i} tex={tx} x={X} y={MY} size={54} opacity={matOp * o} /> : null));
  void TexMorph;

  // Beschriftung der Scheiben
  const labAt = (e: Parameters<typeof disc>[0], phi: number): [number, number] => P2s(disc(e).at(2.95, phi));

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1370, 520]} />
      <Canvas3D t={t} draw={drawScene} />

      {tex(String.raw`\cW{\mathrm{I}}`, labAt(E1, 0.4), m * prog(t, T.g1 + 0.6, 0.6), 44)}
      {tex(String.raw`\cL{\mathrm{II}}`, labAt(plane2(t), 2.2), m * prog(t, T.g2 + 0.6, 0.6), 44)}
      {tex(String.raw`\cK{\mathrm{III}}`, labAt(plane3(t), 4.2), m * prog(t, T.g3 + 0.6, 0.6), 44)}
      {tex(String.raw`(1,\,2,\,3)`, P2s(P), m * life(t, T.loesung, T.nichtImmer, 0.5, 0.5), 40, 90, -30)}
      {tex('x', P2s([4.5, 0, 0]), prog(t, T.reveal + 0.6, 0.6), 40)}
      {tex('y', P2s([0, 4.9, 0]), prog(t, T.reveal + 0.6, 0.6), 40)}
      {tex('z', P2s([0, 0, 5.9]), prog(t, T.reveal + 0.6, 0.6), 40)}

      {/* Kapitelzeile */}
      <Kicker x={X} y={110} p={s1}>Drei Ebenen</Kicker>
      <Kicker x={X} y={110} p={s24}>Umformen heißt drehen</Kicker>
      <Kicker x={X} y={110} p={s56}>Ablesen</Kicker>
      <Kicker x={X} y={110} p={s7}>Sonderfälle</Kicker>

      {matEl}
      <Tex tex={String.raw`\cL{\mathrm{II} - 2\cdot\mathrm{I}}`} x={X + 730} y={MY} size={44} opacity={life(t, T.zuerst, T.dritte, 0.5, 0.5)} />
      <Tex tex={String.raw`\cK{\mathrm{III} - \mathrm{I}}`} x={X + 730} y={MY + 70} size={44} opacity={life(t, T.dritte, T.zweiter, 0.5, 0.5)} />
      <Tex tex={String.raw`\cK{\mathrm{III} - 2\cdot\mathrm{II}}`} x={X + 730} y={MY + 70} size={44} opacity={life(t, T.zweiter, T.ablesen, 0.5, 0.5)} />
      <Lead x={X} y={500} size={38} width={820} p={s24 * life(t, T.dreht, T.keinX, 0.6, 0.5)} color={TEXT.secondary}>
        Die Ebene dreht sich um ihre Schnittgerade mit Ebene I.
      </Lead>
      <Lead x={X} y={500} size={38} width={820} p={s24 * life(t, T.keinX, T.nichtBewegt, 0.6, 0.5)} color={TEXT.secondary}>
        Kein x mehr: Die Ebene ist parallel zur x-Achse.
      </Lead>
      <Lead x={X} y={500} size={40} width={820} p={s24 * life(t, T.nichtBewegt, T.zweiter, 0.6, 0.5)}>
        Der gemeinsame Punkt <Marker p={prog(t, T.nichtBewegt + 0.6, 0.7)}>bewegt sich nie.</Marker>
      </Lead>
      <Lead x={X} y={500} size={38} width={820} p={s24 * prog(t, T.sieben, 0.6)} color={TEXT.secondary}>
        Kein x, kein y: Die Ebene liegt waagerecht.
      </Lead>

      {/* S5/S6 */}
      <Tex tex={F.z} x={X} y={540} size={48} opacity={s56 * prog(t, T.z3, 0.6)} />
      <Tex tex={F.y} x={X} y={630} size={48} opacity={s56 * prog(t, T.y2 + 0.6, 0.6)} />
      <Tex tex={F.x} x={X} y={720} size={48} opacity={s56 * prog(t, T.x1 + 0.6, 0.6)} />
      <Tex tex={F.sol} x={X} y={830} size={54} opacity={s56 * prog(t, T.loesung, 0.6)} />
      <Lead x={X} y={900} size={36} width={820} p={s56 * prog(t, T.rueck, 0.6)} color={TEXT.secondary}>
        Jeder Schritt ist umkehrbar: Es kommt keine Lösung hinzu.
      </Lead>

      {/* S7 */}
      <Tex tex={F.a} x={X} y={300} size={44} opacity={s7 * prog(t, T.summe, 0.6)} />
      <Lead x={X} y={360} size={36} width={820} p={s7 * prog(t, T.wegfallen, 0.6)} color={TEXT.secondary}>
        Die Ebene fällt weg, jeder Punkt der <span style={{color: MATH.mint.base}}>Geraden</span> ist eine Lösung.
      </Lead>
      <Tex tex={F.b} x={X} y={520} size={44} opacity={s7 * prog(t, T.groesser, 0.6)} />
      <Lead x={X} y={580} size={36} width={820} p={s7 * prog(t, T.prisma, 0.6)} color={TEXT.secondary}>
        Ein Prisma ohne gemeinsamen Punkt: keine Lösung.
      </Lead>

      {/* S8 */}
      <Takeaway x={X} y={280} width={820} size={44} p={clamp((t - T.regel) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Eine Zeilenumformung dreht eine Ebene um eine Gerade, auf der alle Lösungen bleiben.{' '}
        <Marker p={prog(t, T.bleibt, 0.7)}>Die Lösungsmenge ändert sich nicht.</Marker>
      </Takeaway>

      <TitleLayer
        t={t}
        T={T}
        origin={[1370, 580]}
        step={84}
        kicker="Matrizen · Kapitel 6"
        title="Was Gauß mit den Ebenen macht"
        size={112}
        lead={
          <>
            Drei Gleichungen, drei Ebenen, <Marker p={prog(t, T.mark, 0.7)}>ein fester Punkt.</Marker>
          </>
        }
      />
      <OutroLayer t={t} at={OUTRO} origin={[1370, 580]} step={84} title="Gauß selbst rechnen" />

      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.nichtBewegt + 0.6} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.loesung} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
      {void sp}
    </AbsoluteFill>
  );
};
