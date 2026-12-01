// DR-V1 „Was eine Tangente wirklich ist“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C1, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIDR1: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.schule, T.was, 0.6, 0.5);
  const s2 = life(t, T.was, T.zweites, 0.6, 0.5);
  const s3 = life(t, T.zweites, T.betrag, 0.6, 0.5);
  const s4 = life(t, T.betrag, OUTRO, 0.6, 0.4);
  const f4 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Die Schulvorstellung</Kicker>
      <Kicker x={X} y={110} p={s2}>Grenzlage der Sekanten</Kicker>
      <Kicker x={X} y={110} p={s3}>Die Lupe</Kicker>
      <Kicker x={X} y={110} p={s4}>Ein Knick</Kicker>

      <Lead x={X} y={230} size={34} width={600} p={s1 * prog(t, T.schule + 0.4, 0.6)} color={TEXT.secondary}>
        „Eine Tangente berührt den Graphen in genau einem Punkt.“
      </Lead>
      <Lead x={X} y={360} size={38} width={600} p={s1 * prog(t, T.weder, 0.6)}>
        <Marker p={prog(t, T.weder + 0.8, 0.6)}>Weder nötig noch genug.</Marker>
      </Lead>
      <Lead x={X} y={460} size={32} width={600} p={s1 * prog(t, T.tan3, 0.6)}>
        Die Tangente an x³ bei 1 schneidet den Graphen bei −2.
      </Lead>
      <Lead x={X} y={580} size={32} width={600} p={s1 * prog(t, T.senk, 0.6)}>
        Die Senkrechte durch den Scheitel trifft die Parabel einmal und ist keine Tangente.
      </Lead>

      <Tex tex={String.raw`\frac{(1 + h)^2 - 1}{h} = \cM{2 + h}`} x={X} y={250} size={44} opacity={s2 * prog(t, T.sek, 0.6)} />
      <Tex tex={String.raw`h = 1\colon\; 3, \qquad h = 0{,}1\colon\; 2{,}1`} x={X} y={360} size={36} opacity={s2 * prog(t, T.fuerH, 0.6)} />
      <Tex tex={String.raw`h \to 0\colon\;\; 2 + h \to \cL{2}`} x={X} y={450} size={40} opacity={s2 * prog(t, T.laesst, 0.6)} />
      <Lead x={X} y={560} size={34} width={600} p={s2 * prog(t, T.grenz, 0.6)}>
        Die Grenzlage ist die <Marker p={prog(t, T.grenz + 1.2, 0.6)}>Tangente,</Marker> ihre Steigung die Ableitung.
      </Lead>

      <Lead x={X} y={240} size={34} width={600} p={s3 * prog(t, T.zehn, 0.6)} color={TEXT.secondary}>
        ×10: fast gerade. ×100: eine Gerade mit Steigung 2.
      </Lead>
      <Lead x={X} y={380} size={38} width={600} p={s3 * prog(t, T.diffb, 0.6)}>
        Differenzierbar heißt: Unter der Lupe wird der Graph <Marker p={prog(t, T.diffb + 1.6, 0.6)}>zur Geraden.</Marker>
      </Lead>

      <Tex tex={String.raw`f(x) = |x|`} x={X} y={240} size={46} opacity={s4 * prog(t, T.betrag, 0.6) * f4} />
      <Lead x={X} y={340} size={32} width={600} p={s4 * prog(t, T.rechts, 0.6) * f4} color={TEXT.secondary}>
        Von rechts Steigung 1, von links −1. Keine gemeinsame Grenzlage.
      </Lead>
      <Lead x={X} y={470} size={34} width={600} p={s4 * prog(t, T.stetig, 0.6) * f4}>
        Bei 0 stetig, aber <Marker p={prog(t, T.stetig + 1.4, 0.6)}>nicht differenzierbar.</Marker>
      </Lead>
      <Tex tex={String.raw`\text{differenzierbar} \;\Rightarrow\; \text{stetig}`} x={X} y={600} size={38} opacity={s4 * prog(t, T.umg, 0.6) * f4} />
      <Takeaway x={X} y={340} width={620} size={34} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Die Tangente ist die Grenzlage der Sekanten: <Marker p={prog(t, T.schluss + 3.0, 0.7)}>die Gerade, die unter der Lupe übrig bleibt.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Differentialrechnung · Kapitel 2" title="Was eine Tangente ist" size={110} lead={<>Mehr als eine <Marker p={prog(t, T.mark, 0.7)}>Berührgerade.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Tangente" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.weder + 0.2} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={T.tan3 + 3.2} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.grenz + 0.4} src="sfx/lock.wav" vol={0.08} />
      <Sfx at={T.vergr + 0.4} src="sfx/whoosh.wav" vol={0.06} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
