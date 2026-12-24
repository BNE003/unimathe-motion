// DE-V2 „Drei Regeln für eine Fläche“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {add, de, P2, px, sc} from '../ima/kit2d';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {det2} from './math';
import {colsAt, drawScene, W2} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIDE2: React.FC = () => {
  useTexFonts();
  const t = useT();
  const [a, b] = colsAt(t);
  const d = det2(a, b);
  const at = (p: P2) => px(W2, p);
  const c = at(sc(add(a, b), 0.5));
  const s13 = life(t, T.frage, T.rechnen, 0.6, 0.5);
  const s46 = life(t, T.rechnen, T.genuegen, 0.6, 0.5);
  const rule = (tex: string, y: number, cue: number) => <Tex tex={tex} x={X} y={y} size={46} opacity={s13 * prog(t, cue, 0.6)} />;
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1150, 560]} />
      <Canvas3D t={t} draw={drawScene} />
      {Math.abs(d) > 0.05 && <Tex tex={de(d, Math.abs(d - Math.round(d)) < 0.02 ? 0 : 1)} x={c[0]} y={c[1]} align={0.5} valign={0.5} size={46} opacity={prog(t, T.eins, 0.6)} />}

      <Kicker x={X} y={110} p={s13}>Three rules</Kicker>
      <Kicker x={X} y={110} p={s46}>Shearing into a rectangle</Kicker>
      {rule(String.raw`(1)\ \ \det(e_1,\, e_2) = 1`, 250, T.eins)}
      {rule(String.raw`(2)\ \ \det(2\cS{a},\, \cK{b}) = 2\det(\cS{a},\, \cK{b})`, 330, T.zwei)}
      {rule(String.raw`\phantom{(2)}\ \ \det(\cS{a},\, \cK{b} + \lambda \cS{a}) = \det(\cS{a},\, \cK{b})`, 410, T.schieb)}
      {rule(String.raw`(3)\ \ \det(\cS{a},\, \cS{a}) = 0`, 490, T.drittens)}
      {rule(String.raw`\phantom{(3)}\ \ \det(\cK{b},\, \cS{a}) = -\det(\cS{a},\, \cK{b})`, 570, T.vertausch)}

      <Tex tex={String.raw`\det\begin{pmatrix} \cS{3} & \cK{1} \\ \cS{1} & \cK{2} \end{pmatrix}`} x={X} y={260} size={54} opacity={s46 * prog(t, T.rechnen, 0.6)} />
      <Tex tex={String.raw`\cK{b} - \tfrac13 \cS{a} = (0,\ \tfrac53)`} x={X} y={390} size={48} opacity={s46 * prog(t, T.wird, 0.6)} />
      <Tex tex={String.raw`\cS{a} - \tfrac35 \cK{b'} = (3,\ 0)`} x={X} y={470} size={48} opacity={s46 * prog(t, T.erste + 1.6, 0.6)} />
      <Lead x={X} y={540} size={42} width={820} p={s46 * prog(t, T.flaeche, 0.6)}>
        <Marker p={prog(t, T.flaeche + 0.8, 0.7)}>det = 3 · 5/3 = 5</Marker>
      </Lead>
      <Lead x={X} y={630} size={38} width={800} p={s46 * prog(t, T.gauss, 0.6)} color={TEXT.secondary}>
        Gauss: shearing changes nothing; at the end, multiply along the diagonal.
      </Lead>

      <Takeaway x={X} y={280} width={820} size={44} p={clamp((t - T.genuegen) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Three rules are enough: <Marker p={prog(t, T.genuegen + 1.4, 0.7)}>normalised, multilinear, alternating.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={[W2.ox, W2.oy]} step={W2.u} kicker="Determinants · Chapter 2" title="Three rules for an area" size={118} lead={<>Shearing changes <Marker p={prog(t, T.mark, 0.7)}>nothing.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[W2.ox, W2.oy]} step={W2.u} title="The basic properties" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.flaeche + 0.8} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
