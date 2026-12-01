// DR-V2 „Rechteck und Zahnräder“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIDR2: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.warum, T.stell, 0.6, 0.5);
  const s2 = life(t, T.stell, T.ketten, 0.6, 0.5);
  const s3 = life(t, T.ketten, T.sinus, 0.6, 0.5);
  const s4 = life(t, T.sinus, OUTRO, 0.6, 0.4);
  const f4 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Eine Probe</Kicker>
      <Kicker x={X} y={110} p={s2}>Das Rechteck</Kicker>
      <Kicker x={X} y={110} p={s3}>Verkettungen</Kicker>
      <Kicker x={X} y={110} p={s4}>Zwei Beispiele</Kicker>

      <Lead x={X} y={240} size={36} width={600} p={s1 * prog(t, T.warum + 0.3, 0.6)}>
        Ist die Ableitung eines Produkts das Produkt der Ableitungen?
      </Lead>
      <Lead x={X} y={420} size={38} width={600} p={s1 * prog(t, T.falsch, 0.6)}>
        <Marker p={prog(t, T.falsch + 0.6, 0.6)}>Nein.</Marker> Schon bei x · x geht es schief.
      </Lead>

      <Tex tex={String.raw`\Delta(uv) = \cM{v\,\Delta u} + \cL{u\,\Delta v} + \cK{\Delta u\,\Delta v}`} x={X} y={250} size={38} opacity={s2 * prog(t, T.ecke, 0.6)} />
      <Tex tex={String.raw`(uv)' = \cM{u'v} + \cL{uv'}`} x={X} y={370} size={44} opacity={s2 * prog(t, T.ustrich, 0.6)} />
      <Lead x={X} y={480} size={34} width={600} p={s2 * prog(t, T.eck, 0.6)} color={TEXT.secondary}>
        Das Eckstück ist klein mal klein und verschwindet.
      </Lead>
      <Lead x={X} y={590} size={36} width={600} p={s2 * prog(t, T.genau, 0.6)}>
        u′v′ ist <Marker p={prog(t, T.genau + 1.6, 0.6)}>genau das Eckstück.</Marker>
      </Lead>

      <Lead x={X} y={240} size={34} width={600} p={s3 * prog(t, T.ketten + 0.4, 0.6)}>
        Unter der Lupe streckt g um g′(x), danach f um f′(g(x)).
      </Lead>
      <Lead x={X} y={390} size={36} width={600} p={s3 * prog(t, T.zwei, 0.6)}>
        Streckungen <Marker p={prog(t, T.zwei + 1.2, 0.6)}>multiplizieren sich.</Marker>
      </Lead>
      <Tex tex={String.raw`\big(f(g(x))\big)' = f'(g(x)) \cdot \cM{g'(x)}`} x={X} y={520} size={38} opacity={s3 * prog(t, T.regel, 0.6)} />

      <Tex tex={String.raw`(\sin 2x)' = \cY{2}\cos 2x`} x={X} y={250} size={42} opacity={s4 * prog(t, T.abl, 0.6) * f4} />
      <Tex tex={String.raw`\big(e^{x^2}\big)' = e^{x^2} \cdot \cY{2x}`} x={X} y={370} size={42} opacity={s4 * prog(t, T.aeussere, 0.6) * f4} />
      <Tex tex={String.raw`x = 1\colon\;\; 2e \approx 5{,}4, \text{ nicht } e`} x={X} y={480} size={38} opacity={s4 * prog(t, T.beiX, 0.6) * f4} />
      <Takeaway x={X} y={340} width={620} size={34} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Beim Produkt zählen beide Streifen. Bei der Verkettung <Marker p={prog(t, T.schluss + 2.6, 0.7)}>multiplizieren sich die Streckungen.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Differentialrechnung · Kapitel 3" title="Rechteck und Zahnräder" size={110} lead={<>Warum Produkte und Verkettungen <Marker p={prog(t, T.mark, 0.7)}>eigene Regeln brauchen.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Ableitungsregeln" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.falsch} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={T.eck + 0.6} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.zwei + 0.2} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
