// LG-V3 „Wer wählt zuerst?“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C3, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoILG3: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.quant, T.hier, 0.6, 0.5);
  const s2 = life(t, T.hier, T.tausch, 0.6, 0.5);
  const s3 = life(t, T.tausch, T.general, 0.6, 0.5);
  const s4 = life(t, T.general, T.reell, 0.6, 0.5);
  const s5 = life(t, T.reell, T.vern, 0.6, 0.5);
  const s6 = life(t, T.vern, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 600]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Quantifiers as a game</Kicker>
      <Kicker x={X} y={110} p={s2}>For all, there exists</Kicker>
      <Kicker x={X} y={110} p={s3}>There exists, for all</Kicker>
      <Kicker x={X} y={110} p={s4}>The master key</Kicker>
      <Kicker x={X} y={110} p={s5}>Over the real numbers</Kicker>
      <Kicker x={X} y={110} p={s6}>Negating</Kicker>

      <Tex tex={String.raw`\forall \quad \text{for all}`} x={X} y={260} size={56} opacity={s1 * prog(t, T.quant + 1.2, 0.6)} />
      <Tex tex={String.raw`\exists \quad \text{there exists}`} x={X} y={360} size={56} opacity={s1 * prog(t, T.quant + 2.2, 0.6)} />
      <Lead x={X} y={460} size={38} width={720} p={s1 * prog(t, T.gegner, 0.6)}>
        For “for all”, <Marker p={prog(t, T.gegner + 0.8, 0.6)}>your opponent</Marker>chooses; for “there exists”, <Marker p={prog(t, T.gegner + 2.0, 0.6)}>you choose.</Marker>
      </Lead>
      <Lead x={X} y={600} size={36} width={720} p={s1 * prog(t, T.reihen, 0.6)} color={TEXT.secondary}>
        Moves are made in the order in which the quantifiers appear.
      </Lead>

      <Tex tex={String.raw`\forall\, \cS{x}\ \exists\, \cL{y}\colon\ y \text{ fits } x`} x={X} y={260} size={48} opacity={s2 * prog(t, T.zujedem, 0.6)} />
      <Lead x={X} y={330} size={36} width={720} p={s2 * prog(t, T.punkt, 0.6)} color={TEXT.secondary}>
        Point in the grid: the key fits the lock.
      </Lead>
      <Lead x={X} y={470} size={40} width={720} p={s2 * prog(t, T.zujedem + 0.6, 0.6)}>
        For every lock, a key that fits.
      </Lead>
      <Lead x={X} y={620} size={40} width={720} p={s2 * prog(t, T.gelingt, 0.6)}>
        <Marker p={prog(t, T.gelingt + 1.0, 0.6)}>Every column has a point.</Marker>
      </Lead>

      <Tex tex={String.raw`\exists\, \cL{y}\ \forall\, \cS{x}\colon\ y \text{ fits } x`} x={X} y={260} size={48} opacity={s3 * prog(t, T.tausch + 0.4, 0.6)} />
      <Lead x={X} y={330} size={36} width={720} p={s3 * prog(t, T.esgibt, 0.6)} color={TEXT.secondary}>
        One key for all the locks.
      </Lead>
      <Lead x={X} y={470} size={40} width={720} p={s3 * prog(t, T.zuerst, 0.6)}>
        You choose first: <Marker p={prog(t, T.zuerst + 1.4, 0.6)}>an entire row.</Marker>
      </Lead>
      <Lead x={X} y={600} size={40} width={720} p={s3 * prog(t, T.keine, 0.6)} color={MATH.coral.base}>
        No row is full.
      </Lead>
      <Lead x={X} y={700} size={36} width={720} p={s3 * prog(t, T.dieselben, 0.6)} color={TEXT.secondary}>
        Same symbols, different order, different statement.
      </Lead>

      <Lead x={X} y={210} size={40} width={720} p={s4 * prog(t, T.general, 0.6)}>
        Master key: <Marker p={prog(t, T.general + 1.4, 0.6)}>a full row.</Marker>
      </Lead>
      <Lead x={X} y={340} size={36} width={720} p={s4 * prog(t, T.mitihr, 0.6)} color={TEXT.secondary}>
        Then every column has a point, too.
      </Lead>
      <Tex tex={String.raw`\cM{\exists y\, \forall x \;\Longrightarrow\; \forall x\, \exists y}`} x={X} y={520} size={48} opacity={s4 * prog(t, T.aus, 0.6)} />
      <Tex tex={String.raw`\cK{\forall x\, \exists y \;\not\Longrightarrow\; \exists y\, \forall x}`} x={X} y={620} size={48} opacity={s4 * prog(t, T.umgekehrt, 0.5)} />

      <Tex tex={String.raw`\forall x\ \exists y\colon\ y > x`} x={X} y={300} size={50} opacity={s5 * prog(t, T.senk, 0.6)} />
      <Lead x={X + 420} y={276} size={36} width={300} p={s5 * prog(t, T.senk + 2.4, 0.6)} color={MATH.mint.base}>
        true
      </Lead>
      <Lead x={X} y={350} size={32} width={720} p={s5 * prog(t, T.senk + 1.0, 0.6)} color={TEXT.secondary}>
        Every vertical line hits the region.
      </Lead>
      <Tex tex={String.raw`\exists y\ \forall x\colon\ y > x`} x={X} y={540} size={50} opacity={s5 * prog(t, T.waag, 0.6)} />
      <Lead x={X + 420} y={516} size={36} width={300} p={s5 * prog(t, T.waag + 2.4, 0.6)} color={MATH.coral.base}>
        false
      </Lead>
      <Lead x={X} y={590} size={32} width={720} p={s5 * prog(t, T.waag + 1.0, 0.6)} color={TEXT.secondary}>
        No horizontal line lies entirely inside.
      </Lead>

      <Tex tex={String.raw`\neg\, \forall x\, \exists y\colon P \;\equiv\; \exists x\, \forall y\colon \neg P`} x={X} y={270} size={46} opacity={s6 * prog(t, T.tauscht, 0.6)} />
      <Lead x={X} y={330} size={38} width={720} p={s6 * prog(t, T.nichtjede, 0.6)}>
        Not every column has a point: <Marker p={prog(t, T.nichtjede + 1.6, 0.6)}>there is an empty column.</Marker>
      </Lead>
      <Takeaway x={X} y={560} width={720} size={40} p={clamp((t - T.ausfa - 1.0) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        The order of the quantifiers is <Marker p={prog(t, T.ausfa + 2.4, 0.7)}>the order of the moves.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C3} step={60} kicker="Logic · Chapter 5" title="Who chooses first?" size={120} lead={<>Quantifiers <Marker p={prog(t, T.mark, 0.7)}>as a game.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C3} step={60} title="The order of quantifiers" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.zeigt + 1.6} src="sfx/click.wav" vol={0.1} />
      <Sfx at={T.sucht + 0.6} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.general + 0.8} src="sfx/rise.wav" vol={0.07} />
      <Sfx at={T.waag + 2.2} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.nichtjede} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
