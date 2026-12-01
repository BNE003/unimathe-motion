// GW-V2 „Der ε-δ-Kasten“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIGW2: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.folgen, T.gerade, 0.6, 0.5);
  const s2 = life(t, T.gerade, T.kurve, 0.6, 0.5);
  const s3 = life(t, T.kurve, T.sprung, 0.6, 0.5);
  const s4 = life(t, T.sprung, OUTRO, 0.6, 0.4);
  const f4 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Vom Schlauch zum Kasten</Kicker>
      <Kicker x={X} y={110} p={s2}>Eine Gerade</Kicker>
      <Kicker x={X} y={110} p={s3}>Eine Kurve</Kicker>
      <Kicker x={X} y={110} p={s4}>Wenn es keinen Grenzwert gibt</Kicker>

      <Lead x={X} y={220} size={34} width={600} p={s1 * prog(t, T.funk, 0.6) * (1 - prog(t, T.gegner, 0.5))} color={TEXT.secondary}>
        Bei Funktionen gibt es kein N. x läuft auf eine Stelle a zu.
      </Lead>
      <Tex tex={String.raw`|f(x) - L| < \cM{\varepsilon}`} x={X} y={240} size={44} opacity={s1 * prog(t, T.gegner, 0.6)} />
      <Tex tex={String.raw`\text{für } 0 < |x - a| < \cL{\delta}`} x={X} y={330} size={40} opacity={s1 * prog(t, T.du, 0.6)} />
      <Lead x={X} y={440} size={32} width={600} p={s1 * prog(t, T.stelle, 0.6)} color={TEXT.secondary}>
        Die Stelle a selbst zählt nicht.
      </Lead>
      <Lead x={X} y={540} size={36} width={600} p={s1 * prog(t, T.kasten, 0.6)}>
        Der Graph verlässt den Kasten nur durch die <Marker p={prog(t, T.kasten + 3.2, 0.6)}>Seitenwände.</Marker>
      </Lead>

      <Tex tex={String.raw`|(3x - 1) - 5| = 3\,|x - 2|`} x={X} y={240} size={42} opacity={s2 * prog(t, T.abst5, 0.6)} />
      <Tex tex={String.raw`\cL{\delta} = \frac{\cM{\varepsilon}}{3}`} x={X} y={350} size={46} opacity={s2 * prog(t, T.waehlst, 0.6)} />
      <Tex tex={String.raw`\varepsilon = 0{,}3\colon\;\; \delta = 0{,}1`} x={X} y={460} size={40} opacity={s2 * prog(t, T.eps03, 0.6)} />
      <Lead x={X} y={570} size={36} width={600} p={s2 * prog(t, T.steil, 0.6)}>
        Je steiler der Graph, desto <Marker p={prog(t, T.steil + 1.2, 0.6)}>schmaler der Kasten.</Marker>
      </Lead>

      <Tex tex={String.raw`|x^2 - 9| = |x - 3| \cdot \cK{|x + 3|}`} x={X} y={240} size={40} opacity={s3 * prog(t, T.abst9, 0.6)} />
      <Tex tex={String.raw`\cL{\delta \le 1} \;\Rightarrow\; 2 < x < 4 \;\Rightarrow\; |x + 3| < 7`} x={X} y={335} size={32} opacity={s3 * prog(t, T.liegt, 0.6)} />
      <Tex tex={String.raw`\delta = \min\!\left(1,\, \tfrac{\varepsilon}{7}\right)`} x={X} y={440} size={42} opacity={s3 * prog(t, T.reicht, 0.6)} />
      <Tex tex={String.raw`\varepsilon = 1\colon\;\; \delta = \tfrac17 \approx 0{,}143`} x={X} y={540} size={38} opacity={s3 * prog(t, T.eps1, 0.6)} />
      <Lead x={X} y={640} size={34} width={600} p={s3 * prog(t, T.siebtel, 0.6)}>
        Etwas vorsichtig, <Marker p={prog(t, T.siebtel + 1.0, 0.6)}>aber es funktioniert.</Marker>
      </Lead>

      <Tex tex={String.raw`f(x) = \frac{|x|}{x}`} x={X} y={240} size={46} opacity={s4 * prog(t, T.betrag, 0.6) * f4} />
      <Lead x={X} y={360} size={34} width={600} p={s4 * prog(t, T.behaupt, 0.6) * f4}>
        Behauptung: L = 1. Der Gegner wählt ε = 0,5.
      </Lead>
      <Lead x={X} y={480} size={36} width={600} p={s4 * prog(t, T.links, 0.6) * f4}>
        Links von 0 bricht der Graph <Marker p={prog(t, T.links + 1.0, 0.6)}>durch den Boden.</Marker>
      </Lead>
      <Lead x={X} y={600} size={32} width={600} p={s4 * prog(t, T.anderes, 0.6) * f4} color={TEXT.secondary}>
        Jedes andere L scheitert genauso.
      </Lead>
      <Takeaway x={X} y={360} width={620} size={36} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Zu jedem ε gibt es ein δ: Wer nah genug an a startet, <Marker p={prog(t, T.schluss + 3.0, 0.7)}>landet beliebig nah an L.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Grenzwerte · Kapitel 2" title="Der ε-δ-Kasten" size={116} lead={<>Wie man nah <Marker p={prog(t, T.mark, 0.7)}>genau macht.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="ε und δ" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.kasten + 3.4} src="sfx/lock.wav" vol={0.08} />
      <Sfx at={T.eps03 + 2.0} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.reicht} src="sfx/whoosh.wav" vol={0.06} />
      <Sfx at={T.links + 0.5} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
