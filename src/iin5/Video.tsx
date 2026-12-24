// IN-V5 „Wo die Kette reißt“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import './math';
import {C5, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIIN5: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.beruehmt, T.pruefen, 0.6, 0.5);
  const s2 = life(t, T.pruefen, T.manchmal, 0.6, 0.5);
  const s3 = life(t, T.manchmal, T.fragen, 0.6, 0.5);
  const s4 = life(t, T.fragen, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1400, 580]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>A famous false proof</Kicker>
      <Kicker x={X} y={110} p={s2}>The smallest case</Kicker>
      <Kicker x={X} y={110} p={s3}>Strong induction</Kicker>
      <Kicker x={X} y={110} p={s4}>Check questions</Kicker>

      <Lead x={X} y={210} size={40} width={760} p={s1 * prog(t, T.beruehmt, 0.6)}>
        “All horses have the same colour.”
      </Lead>
      <Tex tex={String.raw`A(n)\colon \text{ any } n \text{ horses have the same colour}`} x={X} y={400} size={38} opacity={s1 * prog(t, T.genauer, 0.6)} />
      <Lead x={X} y={480} size={34} width={760} p={s1 * prog(t, T.anfang, 0.6)} color={TEXT.secondary}>
        Start: one horse, one colour.
      </Lead>
      <Lead x={X} y={540} size={34} width={760} p={s1 * prog(t, T.schritt, 0.6)} color={TEXT.secondary}>
        Step: two groups of n horses that overlap.
      </Lead>

      <Lead x={X} y={210} size={40} width={760} p={s2 * prog(t, T.pruefen, 0.6)}>
        Check the step for the <Marker p={prog(t, T.pruefen + 1.4, 0.6)}>smallest n</Marker>: from 1 to 2.
      </Lead>
      <Lead x={X} y={400} size={34} width={760} p={s2 * prog(t, T.leer, 0.6)} color={TEXT.secondary}>
        Each group has a single colour, but the middle is empty.
      </Lead>
      <Tex tex={String.raw`\cK{A(1) \Rightarrow A(2) \text{ is false}}`} x={X} y={540} size={42} opacity={s2 * prog(t, T.pfeil + 1.0, 0.6)} />
      <Lead x={X} y={620} size={34} width={760} p={s2 * prog(t, T.reisst, 0.6)} color={TEXT.secondary}>
        The step only holds from n = 2 on. The chain breaks right after the first card.
      </Lead>

      <Lead x={X} y={210} size={40} width={760} p={s3 * prog(t, T.manchmal, 0.6)}>
        Sometimes the direct predecessor doesn’t help.
      </Lead>
      <Lead x={X} y={380} size={34} width={760} p={s3 * prog(t, T.prod, 0.6)} color={TEXT.secondary}>
        Every number from 2 on is a product of primes.
      </Lead>
      <Tex tex={String.raw`12 = \cS{3} \cdot \cL{4}`} x={X} y={520} size={46} opacity={s3 * prog(t, T.zwoelf, 0.6)} />
      <Lead x={X} y={610} size={34} width={760} p={s3 * prog(t, T.stark, 0.6)}>
        The step may use <Marker p={prog(t, T.stark + 1.6, 0.6)}>all the earlier cards</Marker>.
      </Lead>

      <Lead x={X} y={210} size={40} width={760} p={s4 * prog(t, T.fragen, 0.6)}>
        Three questions for every induction proof.
      </Lead>
      <Takeaway x={X} y={400} width={760} size={40} p={clamp((t - T.q3 - 1.6) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Check the start. Check every arrow, <Marker p={prog(t, T.q3 + 3.0, 0.7)}>even the first one.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C5} step={60} kicker="Mathematical Induction · Chapter 6" title="Where the chain breaks" size={116} lead={<>Finding mistakes and <Marker p={prog(t, T.mark, 0.7)}>arguing more strongly.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C5} step={60} title="Mistakes and variants" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.ohneL + 0.6} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.ohneE + 0.6} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.natuerlich} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.leer + 0.6} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.pfeil + 1.2} src="sfx/accent_small.wav" vol={0.12} />
      <Sfx at={T.also} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.q1 + 1.0} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.q2 + 1.0} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.q3 + 1.0} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
