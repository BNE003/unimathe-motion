// RI-V5 „Rechnen im Kleinen“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C5, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIRI5: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.stimmt, T.aber, 0.6, 0.5);
  const s2 = life(t, T.aber, T.haette, 0.6, 0.5);
  const s3 = life(t, T.haette, T.hier, 0.6, 0.5);
  const s4 = life(t, T.hier, T.daher, 0.6, 0.5);
  const s5 = life(t, T.daher, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 520]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Die Neunerprobe</Kicker>
      <Kicker x={X} y={110} p={s2}>Warum die Quersumme</Kicker>
      <Kicker x={X} y={110} p={s3}>Was die Probe kann</Kicker>
      <Kicker x={X} y={110} p={s4}>Die Elferprobe</Kicker>
      <Kicker x={X} y={110} p={s5}>Teilbarkeitsregeln</Kicker>

      <Lead x={X} y={210} size={40} width={560} p={s1 * prog(t, T.stimmt, 0.6)}>
        Stimmt die Rechnung? Rechne <Marker p={prog(t, T.schneller, 0.6)}>im Kleinen</Marker> nach.
      </Lead>
      <Tex tex={String.raw`\varphi(a + b) = \varphi(a) + \varphi(b)`} x={X} y={390} size={34} opacity={s1 * prog(t, T.rest9 + 0.6, 0.6)} />
      <Tex tex={String.raw`\varphi(ab) = \varphi(a)\,\varphi(b)`} x={X} y={450} size={34} opacity={s1 * prog(t, T.rest9 + 1.6, 0.6)} />
      <Tex tex={String.raw`\varphi(1) = 1`} x={X} y={510} size={34} opacity={s1 * prog(t, T.rest9 + 3.2, 0.6)} />
      <Lead x={X} y={590} size={30} width={540} p={s1 * prog(t, T.so, 0.6)} color={TEXT.secondary}>
        Rest mod 9 ist ein Ringhomomorphismus.
      </Lead>

      <Lead x={X} y={210} size={40} width={560} p={s2 * prog(t, T.ausd, 0.6)}>
        Modulo 9 wird jede 10 zur <Marker p={prog(t, T.auf9 + 0.6, 0.6)} color={MATH.mint.base}>1.</Marker>
      </Lead>
      <Lead x={X} y={360} size={32} width={540} p={s2 * prog(t, T.derR, 0.6)} color={TEXT.secondary}>
        Übrig bleibt die Quersumme.
      </Lead>

      <Lead x={X} y={210} size={40} width={560} p={s3 * prog(t, T.haette, 0.6)}>
        Durchgefallen heißt: sicher falsch.
      </Lead>
      <Lead x={X} y={360} size={32} width={540} p={s3 * prog(t, T.vorsicht, 0.6)} color={MATH.coral.base}>
        Bestanden heißt nicht: richtig.
      </Lead>

      <Lead x={X} y={210} size={40} width={560} p={s4 * prog(t, T.hier, 0.6)}>
        Modulo 11 wird jede 10 zur <Marker p={prog(t, T.dort + 0.6, 0.6)} color={MATH.sky.base}>−1.</Marker>
      </Lead>
      <Lead x={X} y={360} size={32} width={540} p={s4 * prog(t, T.aus, 0.6)} color={TEXT.secondary}>
        Alternierende Quersumme, von rechts abwechselnd plus und minus.
      </Lead>

      <Lead x={X} y={210} size={40} width={560} p={s5 * prog(t, T.daher, 0.6)}>
        Jede Teilbarkeitsregel ist ein Ringhomomorphismus.
      </Lead>
      <Takeaway x={X} y={420} width={600} size={38} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Ein Ringhomomorphismus rechnet im Kleinen mit. Was im Kleinen falsch ist, <Marker p={prog(t, T.schluss + 2.6, 0.7)}>ist auch im Großen falsch.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C5} step={60} kicker="Ringe · Kapitel 6" title="Rechnen im Kleinen" size={116} lead={<>Neunerprobe und <Marker p={prog(t, T.mark, 0.7)}>Teilbarkeitsregeln.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C5} step={60} title="Ringhomomorphismen" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.beide + 0.4} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.jede + 0.3} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.sieben} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.dreher + 0.8} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.faellt + 0.8} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
