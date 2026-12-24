// GR-V2 „Drehen und Wenden“ – In-App-Lernvideo mit 3D-Teil (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {useCanvasFonts} from '../img/useCanvasFonts';
import {C2, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIGR2: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.hier, T.damit, 0.6, 0.5);
  const s2 = life(t, T.damit, T.reihen, 0.6, 0.5);
  const s3 = life(t, T.reihen, T.seiten, 0.6, 0.5);
  const s4 = life(t, T.seiten, T.wie, 0.6, 0.5);
  const s5 = life(t, T.wie, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1370, 520]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>The plate</Kicker>
      <Kicker x={X} y={110} p={s2}>Six symmetries</Kicker>
      <Kicker x={X} y={110} p={s3}>The order</Kicker>
      <Kicker x={X} y={110} p={s4}>The side rule</Kicker>
      <Kicker x={X} y={110} p={s5}>Socks and shoes</Kicker>

      <Lead x={X} y={210} size={40} width={640} p={s1 * prog(t, T.sym, 0.6)}>
        A symmetry brings the plate back exactly into its outline.
      </Lead>
      <Lead x={X} y={400} size={34} width={640} p={s1 * prog(t, T.dreh, 0.6)} color={TEXT.secondary}>
        r: rotation by 120° counterclockwise.
      </Lead>
      <Lead x={X} y={510} size={34} width={640} p={s1 * prog(t, T.raum, 0.6)} color={TEXT.secondary}>
        s: reflection, in space a <Marker p={prog(t, T.wend + 1.0, 0.6)}>flip</Marker> around the vertical axis.
      </Lead>

      <Lead x={X} y={210} size={40} width={640} p={s2 * prog(t, T.damit, 0.6)}>
        Three rotations and three flips.
      </Lead>
      <Tex tex={String.raw`D_3 = \{\cS{e,\, r,\, r^2},\; \cL{s,\, s \circ r,\, s \circ r^2}\}`} x={X} y={400} size={38} opacity={s2 * prog(t, T.dreimal, 0.6)} />

      <Lead x={X} y={210} size={40} width={640} p={s3 * prog(t, T.reihen, 0.6)}>
        It is read <Marker p={prog(t, T.gel + 0.8, 0.6)}>from right to left</Marker>, as with mappings.
      </Lead>
      <Tex tex={String.raw`s \circ r \neq r \circ s`} x={X} y={440} size={44} opacity={s3 * prog(t, T.inDieser, 0.6)} />
      <Lead x={X} y={520} size={32} width={640} p={s3 * prog(t, T.hinten, 0.6)} color={TEXT.secondary}>
        From behind, every rotation runs the other way.
      </Lead>
      <Tex tex={String.raw`\cL{r \circ s = s \circ r^2}`} x={X} y={630} size={42} opacity={s3 * prog(t, T.deshalb, 0.6)} />
      <Tex tex={String.raw`s \circ r`} x={1060} y={245} size={46} opacity={s3 * prog(t, T.snr, 0.6)} />
      <Tex tex={String.raw`r \circ s`} x={1592} y={245} size={46} opacity={s3 * prog(t, T.erstw - 0.3, 0.6)} />

      <Lead x={X} y={210} size={40} width={640} p={s4 * prog(t, T.seiten, 0.6)}>
        One flip brings the back up, two cancel each other out.
      </Lead>
      <Lead x={X} y={420} size={32} width={640} p={s4 * prog(t, T.desh2, 0.6)} color={TEXT.secondary}>
        The flips alone don’t form a group.
      </Lead>

      <Lead x={X} y={210} size={40} width={640} p={s5 * prog(t, T.wie, 0.6)}>
        What came last is taken back first.
      </Lead>
      <Tex tex={String.raw`(a \circ b)^{-1} = \cY{b^{-1} \circ a^{-1}}`} x={X} y={400} size={44} opacity={s5 * prog(t, T.inv, 0.6)} />
      <Takeaway x={X} y={540} width={640} size={40} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        With movements, the order matters. <Marker p={prog(t, T.schluss + 2.2, 0.7)}>You undo them backwards.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C2} step={60} kicker="Groups · Chapter 3" title="Rotating and flipping" size={116} lead={<>Why for the triangle <Marker p={prog(t, T.mark, 0.7)}>the order matters.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C2} step={60} title="Not abelian" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.dreh + 1.4} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.wend + 0.5} src="sfx/whoosh.wav" vol={0.08} />
      <Sfx at={T.dreimal} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.zwei} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.zweiD} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.zweimalW} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.nur + 0.4} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.zuerst + 4.0} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.wer + 3.4} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
