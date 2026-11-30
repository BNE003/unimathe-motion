// GR-V3 „Schritte auf der Uhr“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C3, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIGR3: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.wir, T.wieweit, 0.6, 0.5);
  const s2 = life(t, T.wieweit, T.jeder, 0.6, 0.5);
  const s3 = life(t, T.jeder, T.beim, 0.6, 0.5);
  const s4 = life(t, T.beim, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1300, 520]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Ordnung</Kicker>
      <Kicker x={X} y={110} p={s2}>Der größte gemeinsame Teiler</Kicker>
      <Kicker x={X} y={110} p={s3}>Untergruppen</Kicker>
      <Kicker x={X} y={110} p={s4}>Das Dreieck</Kicker>

      <Lead x={X} y={210} size={40} width={620} p={s1 * prog(t, T.wir, 0.6)}>
        Von 0 aus immer gleich große Schritte.
      </Lead>
      <Lead x={X} y={360} size={32} width={620} p={s1 * prog(t, T.zahl, 0.6)} color={TEXT.secondary}>
        Ordnung: die Zahl der Schritte bis zurück zum neutralen Element.
      </Lead>
      <Tex tex={String.raw`\operatorname{ord}(4) = 3`} x={X} y={490} size={42} opacity={s1 * prog(t, T.vier3, 0.6)} />
      <Tex tex={String.raw`\langle 5 \rangle = \mathbb{Z}/12`} x={X} y={580} size={42} opacity={s1 * prog(t, T.erzeugt, 0.6)} />

      <Lead x={X} y={210} size={40} width={620} p={s2 * prog(t, T.wieweit, 0.6)}>
        Die Schrittweite a erreicht genau die <Marker p={prog(t, T.vielf + 0.6, 0.6)}>Vielfachen des ggT.</Marker>
      </Lead>
      <Tex tex={String.raw`\operatorname{ord}(a) = \dfrac{12}{\operatorname{ggT}(a,\, 12)}`} x={X} y={450} size={44} opacity={s2 * prog(t, T.ordn, 0.6)} />
      <Lead x={X} y={560} size={32} width={620} p={s2 * prog(t, T.zykl, 0.6)} color={TEXT.secondary}>
        Zyklisch heißt: von einem einzigen Element erzeugt.
      </Lead>

      <Lead x={X} y={210} size={40} width={620} p={s3 * prog(t, T.jeder, 0.6)}>
        Jeder Weg ist selbst eine kleine Gruppe.
      </Lead>
      <Lead x={X} y={380} size={32} width={620} p={s3 * prog(t, T.lauter, 0.6)} color={TEXT.secondary}>
        Größen 1, 2, 3, 4, 6, 12: lauter Teiler von 12.
      </Lead>

      <Lead x={X} y={210} size={40} width={620} p={s4 * prog(t, T.beim, 0.6)}>
        In D₃ hat kein Element die Ordnung 6.
      </Lead>
      <Takeaway x={X} y={420} width={620} size={40} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Die Ordnung eines Elements ist die Länge seines Wegs <Marker p={prog(t, T.schluss + 2.2, 0.7)}>zurück zum Anfang.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C3} step={60} kicker="Gruppen · Kapitel 4" title="Schritte auf der Uhr" size={116} lead={<>Wie weit man mit <Marker p={prog(t, T.mark, 0.7)}>festen Schritten</Marker> kommt.</>} />
      <OutroLayer t={t} at={OUTRO} origin={C3} step={60} title="Ordnung und Erzeuger" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.nach3} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.stern + 0.2} src="sfx/rise.wav" vol={0.07} />
      <Sfx at={T.ordn} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.lauter} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.kein} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
