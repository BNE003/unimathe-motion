// LA-V3 „Was verschwindet, was ankommt“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {V3} from '../ds/canvas3d/camera';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {camAt, src, Z0} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const F = {
  f: String.raw`f(x,\,y,\,z) = (x + 2y,\ y - z)`,
  dims: String.raw`f\colon\ \mathbb{R}^3 \to \mathbb{R}^2`,
  ker: String.raw`f(\cL{-2,\,1,\,1}) = (-2 + 2,\ 1 - 1) = (0,\,0)`,
  kerDef: String.raw`\ker f = \operatorname{span}\big(\cL{(-2,\,1,\,1)}\big)`,
  fib: String.raw`f(u) = f(w) \iff u - w \in \ker f`,
  img: String.raw`\cS{f(e_1) = (1,\,0)},\ \ \cK{f(e_2) = (2,\,1)},\ \ \cW{f(e_3) = (0,\,-1)}`,
  imDef: String.raw`\operatorname{im} f = \cM{\mathbb{R}^2}`,
  dim: String.raw`\dim \mathbb{R}^3 = \cL{\dim \ker f} + \cM{\dim \operatorname{im} f}`,
  dimN: String.raw`3 = \cL{1} + \cM{2}`,
};

export const VideoILA3: React.FC = () => {
  useTexFonts();
  const t = useT();
  const cam = camAt(t);
  const P = (p: V3) => cam.p(p);
  const tex = (s: string, p: [number, number], op: number, size = 38, dx = 0, dy = 0) =>
    op > 0.005 && <Tex tex={s} x={p[0] + dx} y={p[1] + dy} align={0.5} valign={0.5} size={size} opacity={op} />;
  const s12 = life(t, T.abb, T.kern, 0.6, 0.5);
  const s34 = life(t, T.kern, T.ankommt, 0.6, 0.5);
  const s5 = life(t, T.ankommt, T.zaehlen, 0.6, 0.5);
  const s67 = life(t, T.zaehlen, T.injektiv + 1.5, 0.6, 0.5);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 520]} />
      <Canvas3D t={t} draw={drawSceneWrap} />
      {tex(String.raw`\mathbb{R}^3`, P(src([1.3, -1.2, 1.3])), life(t, T.drei, T.alle + 2, 0.6, 0.6), 46)}
      {tex(String.raw`\mathbb{R}^2`, P([2.2, -3.3, Z0]), prog(t, T.boden, 0.6), 46)}
      {tex(String.raw`\cL{\ker f}`, P(src([1.3, -0.7, -0.7])), life(t, T.istKern, T.ankommt, 0.6, 0.6), 42, 40, 0)}
      {tex('(0,\\,0)', P([0, 0, Z0]), life(t, T.null + 2.0, T.parallele, 0.5, 0.5), 34, 40, 26)}
      {tex('(1,\\,0)', P([1, 0, Z0]), life(t, T.parallele + 3.0, T.ankommt, 0.5, 0.5), 34, 40, 26)}

      <Kicker x={X} y={110} p={s12}>From space to the plane</Kicker>
      <Kicker x={X} y={110} p={s34}>The kernel</Kicker>
      <Kicker x={X} y={110} p={s5}>The image</Kicker>
      <Kicker x={X} y={110} p={s67}>Rank–nullity theorem</Kicker>

      <Tex tex={F.f} x={X} y={250} size={50} opacity={s12 * prog(t, T.abb, 0.6)} />
      <Tex tex={F.dims} x={X} y={340} size={50} opacity={s12 * prog(t, T.drei, 0.6)} />
      <Lead x={X} y={420} size={38} width={800} p={s12 * prog(t, T.schrumpfen, 0.6)} color={TEXT.secondary}>
        Entire lines shrink to a point.
      </Lead>
      <Tex tex={F.ker} x={X} y={250} size={46} opacity={s34 * prog(t, T.rechne, 0.6)} />
      <Tex tex={F.kerDef} x={X} y={350} size={50} opacity={s34 * prog(t, T.istKern, 0.6)} />
      <Lead x={X} y={430} size={40} width={800} p={s34 * prog(t, T.istKern + 0.6, 0.6)}>
        Kernel = <Marker p={prog(t, T.istKern + 1.0, 0.7)}>everything that disappears.</Marker>
      </Lead>
      <Tex tex={F.fib} x={X} y={560} size={48} opacity={s34 * prog(t, T.differenz, 0.6)} />
      <Tex tex={F.img} x={X} y={250} size={38} opacity={s5 * prog(t, T.bilder, 0.6)} />
      <Tex tex={F.imDef} x={X} y={350} size={54} opacity={s5 * prog(t, T.ganze, 0.6)} />
      <Lead x={X} y={430} size={38} width={800} p={s5 * prog(t, T.spannen, 0.6)} color={TEXT.secondary}>
        f(e₁) and f(e₃) span the whole floor.
      </Lead>
      <Tex tex={F.dim} x={X} y={250} size={46} opacity={s67 * prog(t, T.satz, 0.6)} />
      <Tex tex={F.dimN} x={X} y={350} size={60} opacity={s67 * prog(t, T.summe, 0.6)} />
      <Lead x={X} y={450} size={38} width={800} p={s67 * prog(t, T.darum, 0.6)} color={TEXT.secondary}>
        From space to the plane: never injective.
      </Lead>

      <Takeaway x={X} y={560} width={820} size={40} p={clamp((t - T.injektiv) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Injective means: <Marker p={prog(t, T.injektiv + 1.4, 0.7)}>only the zero vector disappears.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={[1380, 560]} step={86} kicker="Linear Maps · Chapter 4" title="What disappears, what arrives" size={112} lead={<>Kernel, image and <Marker p={prog(t, T.mark, 0.7)}>the rank–nullity theorem.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[1380, 560]} step={86} title="Calculating kernel and image" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.null + 2.0} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.istKern + 1.0} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};

import {drawScene} from './scene';
const drawSceneWrap = drawScene;
