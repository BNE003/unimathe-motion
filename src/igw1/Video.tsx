// GW-V1 „Nur die Nähe zählt“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIGW1: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.nimm, T.stopfen, 0.6, 0.5);
  const s2 = life(t, T.stopfen, T.naehe, 0.6, 0.5);
  const s3 = life(t, T.naehe, T.warum, 0.6, 0.5);
  const s4 = life(t, T.warum, OUTRO, 0.6, 0.4);
  const f4 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1370, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Ein Loch im Graphen</Kicker>
      <Kicker x={X} y={110} p={s2}>Das Loch stopfen</Kicker>
      <Kicker x={X} y={110} p={s3}>Die Definition über Folgen</Kicker>
      <Kicker x={X} y={110} p={s4}>Die Taschenrechner-Falle</Kicker>

      <Tex tex={String.raw`f(x) = \frac{x^2 - 1}{x - 1}`} x={X} y={240} size={46} opacity={s1 * prog(t, T.nimm + 0.3, 0.6)} />
      <Lead x={X} y={360} size={34} width={600} p={s1 * prog(t, T.beiEins, 0.6)} color={TEXT.secondary}>
        Bei x = 1 steht 0/0 da. Dort ist f nicht definiert.
      </Lead>
      <Tex tex={String.raw`\lim_{x \to 1} f(x) = \cY{2}`} x={X} y={490} size={46} opacity={s1 * prog(t, T.beide, 0.6)} />
      <Lead x={X} y={600} size={34} width={600} p={s1 * prog(t, T.graph, 0.6)}>
        Der Graph ist die Gerade x + 1, <Marker p={prog(t, T.graph + 1.4, 0.6)}>mit einem Loch.</Marker>
      </Lead>

      <Lead x={X} y={230} size={36} width={600} p={s2 * prog(t, T.drei, 0.6)}>
        Drei Funktionen, nur bei x = 1 verschieden.
      </Lead>
      <Tex tex={String.raw`\lim_{x \to 1} = \cY{2} \;\;\text{bei allen dreien}`} x={X} y={380} size={40} opacity={s2 * prog(t, T.ihr, 0.6)} />
      <Lead x={X} y={480} size={36} width={600} p={s2 * prog(t, T.denn, 0.6)}>
        Der Grenzwert schaut nicht auf die Stelle, nur auf ihre <Marker p={prog(t, T.denn + 1.8, 0.6)}>Nähe.</Marker>
      </Lead>

      <Tex tex={String.raw`x_n \to 1,\;\; x_n \neq 1`} x={X} y={240} size={42} opacity={s3 * prog(t, T.lauf, 0.6)} />
      <Tex tex={String.raw`\Longrightarrow\;\; f(x_n) \to \cY{2}`} x={X} y={340} size={42} opacity={s3 * prog(t, T.wenn, 0.6)} />
      <Lead x={X} y={460} size={36} width={600} p={s3 * prog(t, T.jedes, 0.6)}>
        Das muss für <Marker p={prog(t, T.jedes + 0.8, 0.6)}>jede</Marker> solche Folge gelten.
      </Lead>

      <Tex tex={String.raw`f(x) = \sin\frac{\pi}{x}`} x={X} y={240} size={46} opacity={s4 * prog(t, T.warum + 0.4, 0.6) * f4} />
      <Tex tex={String.raw`x = 0{,}1;\; 0{,}01;\; 0{,}001\colon\;\; f(x) = \cY{0}`} x={X} y={360} size={34} opacity={s4 * prog(t, T.rechner + 0.6, 0.6) * f4} />
      <Tex tex={String.raw`x = \tfrac25;\; \tfrac29;\; \tfrac2{13}\colon\;\; f(x) = \cK{1}`} x={X} y={450} size={34} opacity={s4 * prog(t, T.stellen + 0.6, 0.6) * f4} />
      <Lead x={X} y={560} size={36} width={600} p={s4 * prog(t, T.zweiWege, 0.6) * f4}>
        Zwei Wege, zwei Ziele: <Marker p={prog(t, T.zweiWege + 1.6, 0.6)}>kein Grenzwert.</Marker>
      </Lead>
      <Lead x={X} y={680} size={32} width={600} p={s4 * prog(t, T.paar, 0.6) * f4} color={TEXT.secondary}>
        Ein paar Werte beweisen nichts. Zwei Folgen mit verschiedenen Zielen widerlegen alles.
      </Lead>
      <Takeaway x={X} y={360} width={620} size={36} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Der Grenzwert bei a beschreibt, was in der Nähe von a passiert, auf jedem Weg dorthin. <Marker p={prog(t, T.schluss + 4.0, 0.7)}>Die Stelle selbst zählt nicht.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Grenzwerte · Kapitel 2" title="Nur die Nähe zählt" size={116} lead={<>Was ein Grenzwert anschaut, <Marker p={prog(t, T.mark, 0.7)}>und was nicht.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Grenzwert" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.beiEins + 0.6} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.stopfen + 2.8} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={T.zu + 0.3} src="sfx/whoosh.wav" vol={0.06} />
      <Sfx at={T.auch + 0.8} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
