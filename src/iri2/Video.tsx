// RI-V2 „Wenn die Uhr sich faltet“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C2, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIRI2: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.auf, T.schauen, 0.6, 0.5);
  const s2 = life(t, T.schauen, T.folgen, 0.6, 0.5);
  const s3 = life(t, T.folgen, T.woher, 0.6, 0.5);
  const s4 = life(t, T.woher, T.sieben, 0.6, 0.5);
  const s5 = life(t, T.sieben, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1150, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Multiplizieren auf der Uhr</Kicker>
      <Kicker x={X} y={110} p={s2}>Nullteiler</Kicker>
      <Kicker x={X} y={110} p={s3}>Kürzen</Kicker>
      <Kicker x={X} y={110} p={s4}>Woher die Nullteiler kommen</Kicker>
      <Kicker x={X} y={110} p={s5}>Integritätsringe</Kicker>

      <Lead x={X} y={210} size={40} width={600} p={s1 * prog(t, T.was, 0.6)}>
        Mal 2: Jede Stunde springt auf ihr Doppeltes.
      </Lead>
      <Lead x={X} y={370} size={32} width={580} p={s1 * prog(t, T.band, 0.6)} color={TEXT.secondary}>
        Strecken heißt auf der Uhr: das Band wickelt sich herum.
      </Lead>
      <Lead x={X} y={520} size={32} width={580} p={s1 * prog(t, T.spiegelt, 0.6)} color={TEXT.secondary}>
        Mal 5 faltet nicht, es spiegelt: 5 = −1.
      </Lead>

      <Lead x={X} y={210} size={40} width={600} p={s2 * prog(t, T.schauen, 0.6)}>
        Was landet auf der <Marker p={prog(t, T.schauen + 1.4, 0.6)} color={MATH.mint.base}>Null?</Marker>
      </Lead>
      <Tex tex={String.raw`\cY{2 \cdot 3 = 0}, \quad 2 \neq 0,\; 3 \neq 0`} x={X} y={360} size={40} opacity={s2 * prog(t, T.zm3, 0.6)} />
      <Lead x={X} y={460} size={30} width={580} p={s2 * prog(t, T.solche, 0.6)} color={TEXT.secondary}>
        Nullteiler: a ≠ 0, und es gibt b ≠ 0 mit ab = 0.
      </Lead>
      <Tex tex={String.raw`\ker(x \mapsto 2x) = \cM{\{0, 3\}} \neq \{0\}`} x={X} y={600} size={36} opacity={s2 * prog(t, T.kern, 0.6)} />

      <Lead x={X} y={210} size={40} width={600} p={s3 * prog(t, T.folgen, 0.6)}>
        Wo etwas aufeinanderfällt, darf man nicht kürzen.
      </Lead>
      <Tex tex={String.raw`2 \cdot 1 = 2 \cdot 4, \quad \cK{1 \neq 4}`} x={X} y={390} size={40} opacity={s3 * prog(t, T.zm1, 0.6)} />
      <Tex tex={String.raw`ax = ay \iff a(x - y) = 0`} x={X} y={490} size={36} opacity={s3 * prog(t, T.darf, 0.6)} />
      <Lead x={X} y={580} size={30} width={580} p={s3 * prog(t, T.darf + 3.0, 0.6)} color={TEXT.secondary}>
        Kürzen durch a erlaubt ⇔ Kern von mal a ist {'{0}'}.
      </Lead>

      <Lead x={X} y={210} size={40} width={600} p={s4 * prog(t, T.woher, 0.6)}>
        Drei Schritte der Länge 2 sind eine volle Runde.
      </Lead>
      <Tex tex={String.raw`6 = 2 \cdot 3 \;\Rightarrow\; 2 \cdot 3 \equiv 0`} x={X} y={390} size={40} opacity={s4 * prog(t, T.schritte + 1.6, 0.6)} />
      <Lead x={X} y={490} size={30} width={580} p={s4 * prog(t, T.kehrt, 0.6)} color={TEXT.secondary}>
        Kehrt der Weg von a vor der vollen Runde zur 0 zurück, ist a ein Nullteiler.
      </Lead>

      <Lead x={X} y={210} size={40} width={600} p={s5 * prog(t, T.sieben, 0.6)}>
        Bei 7 Stunden faltet keine Multiplikation.
      </Lead>
      <Lead x={X} y={360} size={30} width={580} p={s5 * prog(t, T.integ, 0.6)} color={TEXT.secondary}>
        Integritätsring: keine Nullteiler, kürzen erlaubt.
      </Lead>
      <Takeaway x={X} y={480} width={620} size={38} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Ein Nullteiler faltet die Uhr. Wo nichts gefaltet wird, <Marker p={prog(t, T.schluss + 2.2, 0.7)}>darf man kürzen.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C2} step={60} kicker="Ringe · Kapitel 3" title="Wenn die Uhr sich faltet" size={116} lead={<>Nullteiler und <Marker p={prog(t, T.mark, 0.7)}>das Kürzen.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C2} step={60} title="Nullteiler" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.band + 1.0} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.fallen} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.zm3} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.kuerzen} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.integ} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
