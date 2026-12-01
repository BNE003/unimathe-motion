// IR-V7 „Zerlegen, annähern, aufsummieren“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIIR7: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s0 = life(t, T.ein, T.kugel, 0.6, 0.5);
  const s1 = life(t, T.kugel, T.zwischen, 0.6, 0.5);
  const s2 = life(t, T.zwischen, T.feder, 0.6, 0.5);
  const s3 = life(t, T.feder, T.stein, 0.6, 0.5);
  const s4 = life(t, T.stein, OUTRO, 0.6, 0.4);
  const f4 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 560]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s0}>Das Muster</Kicker>
      <Kicker x={X} y={110} p={s1}>Kugel aus Scheiben</Kicker>
      <Kicker x={X} y={110} p={s2}>Fläche zwischen Kurven</Kicker>
      <Kicker x={X} y={110} p={s3}>Arbeit an einer Feder</Kicker>
      <Kicker x={X} y={110} p={s4}>Der Stein</Kicker>

      <Lead x={X} y={240} size={34} width={600} p={s0 * prog(t, T.ein, 0.6)} color={TEXT.secondary}>
        Die Streifen müssen keine Rechtecke unter einem Graphen sein.
      </Lead>
      <Tex tex={String.raw`\text{kleine Größe} \approx \text{Rate} \cdot \text{kleines Stück}`} x={X} y={400} size={36} opacity={s0 * prog(t, T.naehere, 0.6)} />

      <Tex tex={String.raw`dV = \pi\,(r^2 - x^2)\,dx`} x={X} y={250} size={42} opacity={s1 * prog(t, T.vol, 0.6)} />
      <Tex tex={String.raw`V = \pi \int_{-r}^{r} (r^2 - x^2)\,dx = \cY{\tfrac43\,\pi r^3}`} x={X} y={370} size={38} opacity={s1 * prog(t, T.alle, 0.6)} />
      <Lead x={X} y={500} size={34} width={600} p={s1 * prog(t, T.alle + 2.6, 0.6)}>
        Die Schulformel, <Marker p={prog(t, T.alle + 3.4, 0.6)}>in einer Zeile.</Marker>
      </Lead>

      <Tex tex={String.raw`A = \int_0^1 \big(\cS{x} - \cM{x^2}\big)\,dx = \cY{\tfrac16}`} x={X} y={250} size={42} opacity={s2 * prog(t, T.sechstel, 0.6)} />
      <Lead x={X} y={380} size={34} width={600} p={s2 * prog(t, T.jeder, 0.6)}>
        Höhe jedes Streifens: <Marker p={prog(t, T.jeder + 2.0, 0.6)}>oben minus unten,</Marker> egal wo die Achse liegt.
      </Lead>

      <Tex tex={String.raw`dW = F(x)\,dx = D\,x\,dx`} x={X} y={250} size={40} opacity={s3 * prog(t, T.stueck, 0.6)} />
      <Tex tex={String.raw`W = \int_0^s D\,x\,dx = \tfrac12\,D s^2`} x={X} y={370} size={40} opacity={s3 * prog(t, T.zus, 0.6)} />
      <Tex tex={String.raw`\tfrac12 \cdot 100 \cdot 0{,}1^2 = \cY{0{,}5\ \text{J}}`} x={X} y={490} size={40} opacity={s3 * prog(t, T.newton, 0.6)} />

      <Tex tex={String.raw`s(t) = s(0) + \int_0^t 10\,\tau\,d\tau = \cY{5t^2}`} x={X} y={250} size={38} opacity={s4 * prog(t, T.ort, 0.6) * f4} />
      <Lead x={X} y={370} size={34} width={600} p={s4 * prog(t, T.ort + 4.0, 0.6) * f4} color={TEXT.secondary}>
        Nach 2 Sekunden: 20 Meter.
      </Lead>
      <Lead x={X} y={480} size={36} width={600} p={s4 * prog(t, T.bestand, 0.6) * f4}>
        Bestand = Anfangsbestand + <Marker p={prog(t, T.bestand + 1.6, 0.6)}>Integral der Änderungsrate.</Marker>
      </Lead>
      <Takeaway x={X} y={340} width={620} size={34} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Fläche, Volumen, Arbeit, Strecke: <Marker p={prog(t, T.schluss + 2.4, 0.7)}>zerlegen, annähern, aufsummieren, Grenzwert.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Integralrechnung · Kapitel 7" title="Zerlegen, annähern, aufsummieren" size={92} lead={<>Ein Muster für <Marker p={prog(t, T.mark, 0.7)}>alle Anwendungen.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Anwenden" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.lass} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.alle + 0.4} src="sfx/lock.wav" vol={0.08} />
      <Sfx at={T.egal} src="sfx/whoosh.wav" vol={0.06} />
      <Sfx at={T.newton + 2.0} src="sfx/accent_small.wav" vol={0.08} />
      <Sfx at={T.bestand} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
