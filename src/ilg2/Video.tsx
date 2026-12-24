// LG-V2 „Wer bricht das Versprechen?“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {useCanvasFonts} from '../img/useCanvasFonts';
import './math';
import {C2, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoILG2: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.satz, T.einzige, 0.6, 0.5);
  const s2 = life(t, T.einzige, T.menge, 0.6, 0.5);
  const s3 = life(t, T.menge, T.ablesen, 0.6, 0.5);
  const s4 = life(t, T.ablesen, T.vern, 0.6, 0.5);
  const s5 = life(t, T.vern, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 620]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>A true theorem</Kicker>
      <Kicker x={X} y={110} p={s2}>Who can break it?</Kicker>
      <Kicker x={X} y={110} p={s3}>Implication as a set picture</Kicker>
      <Kicker x={X} y={110} p={s4}>Everything from one picture</Kicker>
      <Kicker x={X} y={110} p={s5}>Negation</Kicker>

      <Tex tex={String.raw`\cS{A}\colon\ n \text{ divisible by } 4`} x={X} y={250} size={46} opacity={s1 * prog(t, T.satz, 0.6)} />
      <Tex tex={String.raw`\cL{B}\colon\ n \text{ even}`} x={X} y={330} size={46} opacity={s1 * prog(t, T.satz + 0.6, 0.6)} />
      <Tex tex={String.raw`A \Rightarrow B`} x={X} y={450} size={60} opacity={s1 * prog(t, T.wahr, 0.6)} />
      <Lead x={X} y={500} size={36} width={720} p={s1 * prog(t, T.wahr + 0.6, 0.6)} color={TEXT.secondary}>
        True for every integer.
      </Lead>
      <Lead x={X} y={640} size={38} width={720} p={s1 * prog(t, T.leer, 0.6)}>
        The row <Marker p={prog(t, T.leer + 0.6, 0.6)}>t f stays empty.</Marker>
      </Lead>

      <Lead x={X} y={210} size={40} width={720} p={s2 * prog(t, T.einzige, 0.6)}>
        Only the row <Marker p={prog(t, T.einzige + 1.0, 0.6)}>A true, B false</Marker> could break the theorem.
      </Lead>
      <Lead x={X} y={380} size={36} width={720} p={s2 * prog(t, T.verspricht, 0.6)} color={TEXT.secondary}>
        About numbers outside of A, the theorem promises nothing.
      </Lead>
      <Lead x={X} y={510} size={38} width={720} p={s2 * prog(t, T.wuerden, 0.6)} color={MATH.coral.base}>
        If 6 counted as “false”, the true theorem would be false.
      </Lead>
      <Tex tex={String.raw`A \Rightarrow B \text{ is false only for } \cS{A}\ \text{true},\ \cL{B}\ \text{false}`} x={X} y={720} size={36} opacity={s2 * prog(t, T.darum + 1.2, 0.6)} />

      <Lead x={X} y={210} size={40} width={720} p={s3 * prog(t, T.menge, 0.6)}>
        The region <Marker p={prog(t, T.menge + 1.4, 0.6)}>A without B</Marker> is empty.
      </Lead>
      <Tex tex={String.raw`A \Rightarrow B \quad\leftrightarrow\quad \cS{A} \subseteq \cL{B}`} x={X} y={420} size={54} opacity={s3 * prog(t, T.teil, 0.6)} />
      <Lead x={X} y={470} size={34} width={720} p={s3 * prog(t, T.teil + 0.8, 0.6)} color={TEXT.secondary}>
        for the truth sets
      </Lead>

      <Tex tex={String.raw`\cM{\neg B \Rightarrow \neg A}`} x={X} y={250} size={50} opacity={s4 * prog(t, T.kontra, 0.6)} />
      <Lead x={X + 290} y={226} size={32} width={430} p={s4 * prog(t, T.kontra + 0.6, 0.6)} color={TEXT.secondary}>
        Contrapositive: equivalent
      </Lead>
      <Tex tex={String.raw`\cK{B \not\Rightarrow A}`} x={X} y={350} size={50} opacity={s4 * prog(t, T.sechsW, 0.6)} />
      <Lead x={X + 290} y={326} size={32} width={430} p={s4 * prog(t, T.sechsW + 0.6, 0.6)} color={TEXT.secondary}>
        Converse: 6 disproves it
      </Lead>
      <Lead x={X} y={430} size={36} width={720} p={s4 * prog(t, T.hinr, 0.6)}>
        <Marker p={prog(t, T.hinr + 1.2, 0.6)}>A is sufficient</Marker> for B, <Marker p={prog(t, T.notw + 0.6, 0.6)}>B is necessary</Marker> for A.
      </Lead>
      <Tex tex={String.raw`A \Leftrightarrow B\colon\ \text{both directions}`} x={X} y={640} size={44} opacity={s4 * prog(t, T.liegen + 0.6, 0.6)} />
      <Lead x={X} y={690} size={34} width={720} p={s4 * prog(t, T.aequi, 0.6)} color={TEXT.secondary}>
        The two circles coincide.
      </Lead>

      <Tex tex={String.raw`\neg(A \Rightarrow B) \;\equiv\; \cK{A \land \neg B}`} x={X} y={250} size={52} opacity={s5 * prog(t, T.bewohner, 0.6)} />
      <Lead x={X} y={310} size={36} width={720} p={s5 * prog(t, T.bewohner + 1.8, 0.6)} color={TEXT.secondary}>
        “prime ⇒ odd” is false: 2 lives in the region A without B.
      </Lead>
      <Takeaway x={X} y={540} width={720} size={40} p={clamp((t - T.keine) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Implication means: <Marker p={prog(t, T.keine + 1.6, 0.7)}>the region A without B is empty.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C2} step={60} kicker="Logic · Chapter 3" title="Who breaks the promise?" size={104} lead={<>Why the table for implication <Marker p={prog(t, T.mark, 0.7)}>must look like this.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C2} step={60} title="Implication and equivalence" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.leer} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.wuerden + 0.5} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.darum + 1.0} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.kreis + 1.2} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.sechsW} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.bewohner + 2.4} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
