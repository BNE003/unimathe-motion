// DE-V3 „Ein Spat wird zum Quader“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {camAt, colsAt, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIDE3: React.FC = () => {
  useTexFonts();
  const t = useT();
  const cam = camAt(t);
  const c = colsAt(t);
  const P = (p: V3) => cam.p(p);
  const s12 = life(t, T.raum, T.zuerst, 0.6, 0.5);
  const s35 = life(t, T.zuerst, T.bild, 0.6, 0.5);
  const s6 = life(t, T.bild, OUTRO, 0.6, 0.4);
  const names = [String.raw`\cS{c_1}`, String.raw`\cK{c_2}`, String.raw`\cL{c_3}`];
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1390, 520]} />
      <Canvas3D t={t} draw={drawScene} />
      {c.map((v, i) => {
        const p = P([v[0] * 1.12, v[1] * 1.12, v[2] * 1.12]);
        const op = prog(t, T.matrix + 0.6 * i + 0.4, 0.6);
        return op > 0.005 ? <Tex key={i} tex={names[i]} x={p[0]} y={p[1]} align={0.5} valign={0.5} size={40} opacity={op} /> : null;
      })}
      <Kicker x={X} y={110} p={s12}>Volume of a parallelepiped</Kicker>
      <Kicker x={X} y={110} p={s35}>Shearing</Kicker>
      <Tex tex={String.raw`A = \begin{pmatrix} \cS{2} & \cK{1} & \cL{1} \\ \cS{1} & \cK{2} & \cL{1} \\ \cS{1} & \cK{1} & \cL{2} \end{pmatrix}`} x={X} y={300} size={52} opacity={s12 * prog(t, T.matrix, 0.6)} />
      <Lead x={X} y={440} size={38} width={800} p={s12 * prog(t, T.regel, 0.6)} color={TEXT.secondary}>
        A column plus a multiple of another: the volume stays.
      </Lead>
      <Tex tex={String.raw`\cK{c_2} - \tfrac12\cS{c_1} = (0,\ \tfrac32,\ \tfrac12)`} x={X} y={250} size={42} opacity={s35 * prog(t, T.zuerst, 0.6)} />
      <Tex tex={String.raw`\cL{c_3} - \tfrac12\cS{c_1} = (0,\ \tfrac12,\ \tfrac32)`} x={X} y={345} size={42} opacity={s35 * prog(t, T.zuerst + 1.2, 0.6)} />
      <Tex tex={String.raw`\cL{c_3'} - \tfrac13\cK{c_2'} = (0,\ 0,\ \tfrac43)`} x={X} y={440} size={42} opacity={s35 * prog(t, T.dann, 0.6)} />
      <Lead x={X} y={510} size={38} width={800} p={s35 * prog(t, T.weitere, 0.6)} color={TEXT.secondary}>
        Further shears onto the axes.
      </Lead>
      <Tex tex={String.raw`\cS{(2,0,0)},\ \ \cK{(0,\tfrac32,0)},\ \ \cL{(0,0,\tfrac43)}`} x={X} y={620} size={42} opacity={s35 * prog(t, T.quader, 0.6)} />
      <Lead x={X} y={700} size={42} width={820} p={s35 * prog(t, T.vol, 0.6)}>
        <Marker p={prog(t, T.det, 0.7)}>V = 2 · 3/2 · 4/3 = 4 = det A</Marker>
      </Lead>
      <Lead x={X} y={260} size={40} width={820} p={s6 * prog(t, T.bild, 0.6)}>
        Gauss as a picture: shearing does not change the volume.
      </Lead>
      <Lead x={X} y={370} size={38} width={820} p={s6 * prog(t, T.bild + 3, 0.6)} color={TEXT.secondary}>
        Triangular matrix: product of the diagonal. Swapping: sign.
      </Lead>
      <Takeaway x={X} y={500} width={820} size={40} p={clamp((t - T.vertausch) / 1.2) * (1 - prog(t, OUTRO, 0.4))}>
        |det A| is the volume of the box spanned by the columns.
      </Takeaway>
      <TitleLayer t={t} T={T} origin={[1390, 600]} step={128} kicker="Determinants · Chapter 3" title="Parallelepiped becomes cuboid" size={118} lead={<>Shearing does not change <Marker p={prog(t, T.mark, 0.7)}>the volume.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[1390, 600]} step={128} title="Gauss for determinants" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.quader + 0.4} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.det} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
