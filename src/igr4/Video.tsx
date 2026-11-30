// GR-V4 „Verschobene Kopien“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C4, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIGR4: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s0 = life(t, T.kann, T.nimm, 0.6, 0.5);
  const s1 = life(t, T.nimm, T.also, 0.6, 0.5);
  const s2 = life(t, T.also, T.beim, 0.6, 0.5);
  const s3 = life(t, T.beim, T.folgt, 0.6, 0.5);
  const s4 = life(t, T.folgt, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1300, 520]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s0}>Zwei Fragen</Kicker>
      <Kicker x={X} y={110} p={s1}>Verschobene Kopien</Kicker>
      <Kicker x={X} y={110} p={s2}>Der Satz von Lagrange</Kicker>
      <Kicker x={X} y={110} p={s3}>Das Dreieck</Kicker>
      <Kicker x={X} y={110} p={s4}>Folgerungen</Kicker>

      <Lead x={X} y={210} size={40} width={620} p={s0 * prog(t, T.kann, 0.6)}>
        Welche Größen kann eine Untergruppe haben?
      </Lead>

      <Lead x={X} y={210} size={40} width={620} p={s1 * prog(t, T.nimm, 0.6)}>
        Die Untergruppe {'{0, 4, 8}'}, verschoben um 1, 2 und 3.
      </Lead>
      <Lead x={X} y={400} size={32} width={620} p={s1 * prog(t, T.erstens, 0.6)} color={TEXT.secondary}>
        1. Jede Kopie ist so groß wie die Untergruppe.
      </Lead>
      <Lead x={X} y={480} size={32} width={620} p={s1 * prog(t, T.zweitens, 0.6)} color={TEXT.secondary}>
        2. Zwei Kopien sind gleich oder disjunkt.
      </Lead>

      <Lead x={X} y={210} size={40} width={620} p={s2 * prog(t, T.also, 0.6)}>
        Die Kopien zerlegen die Gruppe in <Marker p={prog(t, T.also + 2.0, 0.6)}>gleich große Stücke.</Marker>
      </Lead>
      <Tex tex={String.raw`H \le G \;\Rightarrow\; \cY{|H| \text{ teilt } |G|}`} x={X} y={420} size={44} opacity={s2 * prog(t, T.deshalb, 0.6)} />
      <Lead x={X} y={500} size={32} width={620} p={s2 * prog(t, T.neben, 0.6)} color={TEXT.secondary}>
        Die Kopien g + H heißen Nebenklassen.
      </Lead>

      <Lead x={X} y={210} size={40} width={620} p={s3 * prog(t, T.beim, 0.6)}>
        Auch D₃ zerfällt in gleich große Kopien.
      </Lead>
      <Tex tex={String.raw`\{\cS{e, r, r^2}\},\ \{\cL{s, sr, sr^2}\}`} x={X} y={400} size={36} opacity={s3 * prog(t, T.einzige, 0.6)} />
      <Tex tex={String.raw`\{e, s\},\ \{r, sr^2\},\ \{r^2, sr\}`} x={X} y={480} size={36} opacity={s3 * prog(t, T.nicht + 1.6, 0.6)} />

      <Tex tex={String.raw`\operatorname{ord}(a) = |\langle a \rangle| \text{ teilt } |G|`} x={X} y={230} size={42} opacity={s4 * prog(t, T.folgt, 0.6)} />
      <Lead x={X} y={320} size={32} width={620} p={s4 * prog(t, T.prim, 0.6)} color={TEXT.secondary}>
        Ist |G| eine Primzahl, erzeugt jedes Element außer e die ganze Gruppe.
      </Lead>
      <Takeaway x={X} y={520} width={620} size={40} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Untergruppen zerlegen die Gruppe in <Marker p={prog(t, T.schluss + 2.2, 0.7)}>gleich große Kopien.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C4} step={60} kicker="Gruppen · Kapitel 5" title="Verschobene Kopien" size={116} lead={<>Warum <Marker p={prog(t, T.mark, 0.7)}>|H| immer |G| teilt.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C4} step={60} title="Satz von Lagrange" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.daraus + 0.9} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.um2 + 1.1} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.um3 + 1.5} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.zwoelf} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.um5 + 2.2} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.lagr} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.vierE + 0.6} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
