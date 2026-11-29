// LA-V1 „Gerade bleibt gerade“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {P2, px, sc} from '../ima/kit2d';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {h, U} from './math';
import {drawScene, mapAt, W1} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const F = {
  add: String.raw`f(u + v) = f(u) + f(v)`,
  hom: String.raw`f(\lambda u) = \lambda\, f(u)`,
  f: String.raw`f(x,\,y) = (2x + y,\ y)`,
  uv: String.raw`\cS{u} = (1,\,0), \quad \cK{v} = (0,\,2)`,
  w1: String.raw`f(\cM{u + v}) = f(1,\,2) = \cM{(4,\,2)}`,
  w2: String.raw`\cS{f(u)} + \cK{f(v)} = (2,\,0) + (2,\,2) = \cM{(4,\,2)}`,
  f0: String.raw`f(0) = 0`,
  g: String.raw`g(x,\,y) = (x + 1,\ y)`,
  g0: String.raw`g(0) = (1,\,0) \neq 0`,
  h: String.raw`h(x,\,y) = \bigl(x,\ y + \tfrac12 x^2\bigr)`,
  h0: String.raw`h(0) = 0`,
  h2: String.raw`h(2u) = \cM{(2,\,2)} \;\neq\; \cS{(2,\,1)} = 2\,h(u)`,
};

export const VideoILA1: React.FC = () => {
  useTexFonts();
  const t = useT();
  const m = mapAt(t);
  const at = (p: P2) => px(W1, p);
  const tex = (s: string, p: P2, op: number, size = 38, dx = 0, dy = 0) =>
    op > 0.005 && <Tex tex={s} x={at(p)[0] + dx} y={at(p)[1] + dy} align={0.5} valign={0.5} size={size} opacity={op} />;
  const s1 = life(t, T.def, T.f, 0.6, 0.5);
  const s23 = life(t, T.f, T.shift, 0.6, 0.5);
  const s4 = life(t, T.shift, T.biege, 0.6, 0.5);
  const s5 = life(t, T.biege, T.bild, 0.6, 0.5);
  const pA = life(t, T.uv, T.gitter + 0.8, 0.6, 0.6);

  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1180, 560]} />
      <Canvas3D t={t} draw={drawScene} />

      {tex(String.raw`\cS{u}`, m(U), pA * (1 - prog(t, T.nach, 0.4)), 40, 0, 30)}
      {tex(String.raw`\cK{v}`, m([0, 2]), pA * (1 - prog(t, T.nach, 0.4)), 40, -30, 0)}
      {tex(String.raw`\cS{f(u)}`, m(U), pA * prog(t, T.nach + 2.0, 0.5), 38, 10, 34)}
      {tex(String.raw`\cK{f(v)}`, m([0, 2]), pA * prog(t, T.nach + 2.0, 0.5), 38, -50, -10)}
      {tex(String.raw`\cM{(4,\,2)}`, [4, 2], life(t, T.beide + 1.2, T.gitter + 0.8, 0.5, 0.5), 38, 60, -24)}
      {tex(String.raw`\cM{(2,\,2)}`, h([2, 0]), life(t, T.vorher + 1.0, T.bild + 0.6, 0.5, 0.5), 36, 64, 0)}
      {tex(String.raw`\cS{(2,\,1)}`, sc(h(U), 2), life(t, T.danach + 1.2, T.bild + 0.6, 0.5, 0.5), 36, 64, 10)}

      <Kicker x={X} y={110} p={s1}>Zwei Bedingungen</Kicker>
      <Kicker x={X} y={110} p={s23}>Eine lineare Abbildung</Kicker>
      <Kicker x={X} y={110} p={s4}>Eine Verschiebung</Kicker>
      <Kicker x={X} y={110} p={s5}>Eine Biegung</Kicker>

      <Tex tex={F.add} x={X} y={260} size={56} opacity={s1 * prog(t, T.add, 0.6)} />
      <Tex tex={F.hom} x={X} y={360} size={56} opacity={s1 * prog(t, T.strecken, 0.6)} />
      <Tex tex={F.f} x={X} y={250} size={54} opacity={s23 * prog(t, T.f, 0.6)} />
      <Tex tex={F.uv} x={X} y={340} size={50} opacity={s23 * prog(t, T.uv, 0.6) * (1 - prog(t, T.gitter, 0.5))} />
      <Tex tex={F.w1} x={X} y={450} size={44} opacity={s23 * prog(t, T.beide, 0.6) * (1 - prog(t, T.gitter, 0.5))} />
      <Tex tex={F.w2} x={X} y={530} size={42} opacity={s23 * prog(t, T.beide + 0.8, 0.6) * (1 - prog(t, T.gitter, 0.5))} />
      <Lead x={X} y={360} size={40} width={800} p={s23 * prog(t, T.linien, 0.6)}>
        Gitterlinien bleiben <Marker p={prog(t, T.linien + 0.8, 0.7)}>gerade, parallel und gleichmäßig.</Marker>
      </Lead>
      <Tex tex={F.f0} x={X} y={520} size={54} opacity={s23 * prog(t, T.ursprung, 0.6)} />
      <Tex tex={F.g} x={X} y={250} size={54} opacity={s4 * prog(t, T.shift, 0.6)} />
      <Tex tex={F.g0} x={X} y={350} size={54} opacity={s4 * prog(t, T.nichtLin, 0.6)} />
      <Lead x={X} y={430} size={38} width={800} p={s4 * prog(t, T.nichtLin + 0.8, 0.6)} color={TEXT.secondary}>
        Der Ursprung wandert: nicht linear.
      </Lead>
      <Tex tex={F.h} x={X} y={250} size={54} opacity={s5 * prog(t, T.spalte, 0.6)} />
      <Tex tex={F.h0} x={X} y={350} size={54} opacity={s5 * prog(t, T.krumm, 0.6)} />
      <Tex tex={F.h2} x={X} y={450} size={50} opacity={s5 * prog(t, T.danach + 0.8, 0.6)} />
      <Lead x={X} y={530} size={38} width={800} p={s5 * prog(t, T.reicht, 0.6)} color={TEXT.secondary}>
        f(0) = 0 reicht nicht: Linien werden krumm.
      </Lead>

      <Takeaway x={X} y={260} width={820} size={44} p={clamp((t - T.bild) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Linear heißt: Das Gitter bleibt <Marker p={prog(t, T.bild + 1.6, 0.7)}>gerade, parallel und gleichmäßig</Marker>, und der Ursprung bleibt fest.
      </Takeaway>

      <TitleLayer t={t} T={T} origin={[W1.ox, W1.oy]} step={W1.u} kicker="Lineare Abbildungen · Kapitel 1" title="Gerade bleibt gerade" lead={<>Woran man <Marker p={prog(t, T.mark, 0.7)}>lineare Abbildungen</Marker> erkennt.</>} />
      <OutroLayer t={t} at={OUTRO} origin={[W1.ox, W1.oy]} step={W1.u} title="Linearität nachweisen" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.beide + 1.3} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.linien + 0.8} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
