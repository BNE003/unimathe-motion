// LA-V2 „Zwei Pfeile genügen“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {mul, P2, px} from '../ima/kit2d';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {B1, B2, FB1, FB2} from './math';
import {drawScene, Mt, W2} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const F = {
  b1: String.raw`\cS{b_1} = (1,\,1) \;\mapsto\; (2,\,0)`,
  b2: String.raw`\cK{b_2} = (1,\,-1) \;\mapsto\; (0,\,2)`,
  v: String.raw`\cM{v} = (3,\,1) = 2\,\cS{b_1} + 1\,\cK{b_2}`,
  fv: String.raw`f(\cM{v}) = 2\,f(\cS{b_1}) + 1\,f(\cK{b_2}) = \cM{(4,\,2)}`,
  e1: String.raw`e_1 = \tfrac12\,\cS{b_1} + \tfrac12\,\cK{b_2} \;\mapsto\; (1,\,1)`,
  e2: String.raw`e_2 = \tfrac12\,\cS{b_1} - \tfrac12\,\cK{b_2} \;\mapsto\; (1,\,-1)`,
  mat: String.raw`A = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}`,
};

export const VideoILA2: React.FC = () => {
  useTexFonts();
  const t = useT();
  const M = Mt(t);
  const at = (p: P2) => px(W2, p);
  const tex = (s: string, p: P2, op: number, size = 38, dx = 0, dy = 0) =>
    op > 0.005 && <Tex tex={s} x={at(p)[0] + dx} y={at(p)[1] + dy} align={0.5} valign={0.5} size={size} opacity={op} />;
  const s13 = life(t, T.gegeben, T.matrix, 0.6, 0.5);
  const s5 = life(t, T.matrix, T.merkt, 0.6, 0.5);
  const k = prog(t, T.linear + 0.2, 2.6);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1250, 560]} />
      <Canvas3D t={t} draw={drawScene} />

      {tex(String.raw`\cS{b_1}`, mul(M, B1), prog(t, T.b1 + 0.5, 0.5) * (1 - k), 40, 30, -10)}
      {tex(String.raw`\cK{b_2}`, mul(M, B2), prog(t, T.b2 + 0.5, 0.5) * (1 - k), 40, 30, 14)}
      {tex(String.raw`\cS{f(b_1)}`, FB1, k * life(t, T.linear, T.matrix, 0.4, 0.5), 38, 10, 36)}
      {tex(String.raw`\cK{f(b_2)}`, FB2, k * life(t, T.linear, T.matrix, 0.4, 0.5), 38, -64, 0)}
      {tex(String.raw`\cM{v}`, mul(M, [3, 1]), life(t, T.v, T.landet, 0.5, 0.4), 40, 30, -26)}
      {tex(String.raw`\cM{f(v) = (4,\,2)}`, [4, 2], life(t, T.landet + 0.8, T.matrix, 0.5, 0.5), 38, 20, -40)}
      {tex(String.raw`(1,\,1)`, [1, 1], life(t, T.e1 + 2.2, T.frei + 0.5, 0.5, 0.5), 36, 46, -16)}
      {tex(String.raw`(1,\,-1)`, [1, -1], life(t, T.e2 + 2.2, T.frei + 0.5, 0.5, 0.5), 36, 56, 16)}

      <Kicker x={X} y={110} p={s13}>Nur zwei Bilder bekannt</Kicker>
      <Kicker x={X} y={110} p={s5}>Die Matrix</Kicker>

      <Tex tex={F.b1} x={X} y={250} size={50} opacity={s13 * prog(t, T.b1, 0.6)} />
      <Tex tex={F.b2} x={X} y={330} size={50} opacity={s13 * prog(t, T.b2, 0.6)} />
      <Tex tex={F.v} x={X} y={440} size={50} opacity={s13 * prog(t, T.bauen, 0.6)} />
      <Tex tex={F.fv} x={X} y={530} size={46} opacity={s13 * prog(t, T.zweimal, 0.6)} />
      <Lead x={X} y={610} size={38} width={800} p={s13 * prog(t, T.wandert, 0.6)} color={TEXT.secondary}>
        Jeder Punkt behält seine Gitterkoordinaten.
      </Lead>
      <Lead x={X} y={680} size={42} width={800} p={s13 * prog(t, T.zwei, 0.6)}>
        <Marker p={prog(t, T.zwei + 0.4, 0.7)}>Zwei Pfeile</Marker> legen die ganze Abbildung fest.
      </Lead>
      <Tex tex={F.e1} x={X} y={250} size={46} opacity={s5 * prog(t, T.e1, 0.6)} />
      <Tex tex={F.e2} x={X} y={340} size={46} opacity={s5 * prog(t, T.e2, 0.6)} />
      <Tex tex={F.mat} x={X} y={470} size={56} opacity={s5 * prog(t, T.spalten, 0.6)} />
      <Lead x={X} y={580} size={38} width={800} p={s5 * prog(t, T.frei, 0.6)} color={TEXT.secondary}>
        Basisbilder frei wählbar, die Abbildung ist dann eindeutig.
      </Lead>

      <Takeaway x={X} y={260} width={820} size={44} p={clamp((t - T.merkt) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Eine lineare Abbildung ist durch die <Marker p={prog(t, T.merkt + 1.4, 0.7)}>Bilder einer Basis</Marker> festgelegt.
      </Takeaway>

      <TitleLayer t={t} T={T} origin={[W2.ox, W2.oy]} step={W2.u} kicker="Lineare Abbildungen · Kapitel 2" title="Zwei Pfeile genügen" lead={<>Basisbilder legen <Marker p={prog(t, T.mark, 0.7)}>alles</Marker> fest.</>} />
      <OutroLayer t={t} at={OUTRO} origin={[W2.ox, W2.oy]} step={W2.u} title="Der Satz dazu" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.landet + 1.0} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.zwei + 0.4} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
