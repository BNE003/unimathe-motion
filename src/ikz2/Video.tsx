// KZ-V2 „Die Vierteldrehung“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C2, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIKZ2: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.mal2, T.soWird, 0.6, 0.5);
  const s2 = life(t, T.soWird, T.malI, 0.6, 0.5);
  const s3 = life(t, T.malI, T.dreht, 0.6, 0.5);
  const s4 = life(t, T.dreht, T.allg, 0.6, 0.5);
  const s5 = life(t, T.allg, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Drei Bewegungen</Kicker>
      <Kicker x={X} y={110} p={s2}>Die Zahlenebene</Kicker>
      <Kicker x={X} y={110} p={s3}>Mal i</Kicker>
      <Kicker x={X} y={110} p={s4}>Potenzen von i</Kicker>
      <Kicker x={X} y={110} p={s5}>Ein allgemeines Produkt</Kicker>

      <Lead x={X} y={210} size={36} width={560} p={s1 * prog(t, T.mal2, 0.6)}>
        Mal 2 streckt, mal (−1) dreht halb herum.
      </Lead>
      <Tex tex={String.raw`\cL{i} \cdot \cL{i} = -1`} x={X} y={360} size={46} opacity={s1 * prog(t, T.zweimal, 0.6)} />
      <Lead x={X} y={440} size={34} width={560} p={s1 * prog(t, T.vierteld, 0.6)}>
        Zweimal mal i ist eine halbe Drehung, also ist mal i eine <Marker p={prog(t, T.vierteld + 1.0, 0.6)}>Vierteldrehung.</Marker>
      </Lead>

      <Tex tex={String.raw`a + b\,i \;\longleftrightarrow\; (a, b)`} x={X} y={240} size={42} opacity={s2 * prog(t, T.punkt, 0.6)} />
      <Lead x={X} y={320} size={32} width={560} p={s2 * prog(t, T.waag, 0.6)} color={TEXT.secondary}>
        Waagerecht die reellen Zahlen, senkrecht die Vielfachen von i.
      </Lead>
      <Lead x={X} y={480} size={36} width={560} p={s2 * prog(t, T.addieren, 0.6)}>
        Addieren heißt <Marker p={prog(t, T.addieren + 0.8, 0.6)}>verschieben.</Marker>
      </Lead>

      <Tex tex={String.raw`i\,(2 + i) = -1 + 2i`} x={X} y={240} size={42} opacity={s3 * prog(t, T.aus, 0.6)} />
      <Tex tex={String.raw`(a, b) \;\mapsto\; (-b, a)`} x={X} y={340} size={42} opacity={s3 * prog(t, T.punkt21, 0.6)} />
      <Lead x={X} y={420} size={34} width={560} p={s3 * prog(t, T.jeder, 0.6)}>
        Mal i dreht die <Marker p={prog(t, T.jeder + 0.8, 0.6)}>ganze Ebene</Marker> um 90°.
      </Lead>

      <Tex tex={String.raw`i,\; i^2 = -1,\; i^3 = -i,\; i^4 = 1`} x={X} y={240} size={38} opacity={s4 * prog(t, T.dreht + 1.0, 0.6)} />
      <Tex tex={String.raw`i^{2026} = i^{4 \cdot 506 + 2} = \cY{-1}`} x={X} y={350} size={40} opacity={s4 * prog(t, T.rest, 0.6)} />
      <Tex tex={String.raw`\frac{1}{i} = \cM{-i}`} x={X} y={470} size={42} opacity={s4 * prog(t, T.durch, 0.6)} />

      <Tex tex={String.raw`z \cdot (1 - i) = z - \cL{i z}`} x={X} y={240} size={42} opacity={s5 * prog(t, T.ausm, 0.6) * (1 - prog(t, T.schluss - 0.4, 0.4))} />
      <Lead x={X} y={330} size={34} width={560} p={s5 * prog(t, T.jedes, 0.6) * (1 - prog(t, T.schluss - 0.4, 0.4))}>
        Jedes Produkt mischt einen Pfeil mit seiner <Marker p={prog(t, T.jedes + 1.4, 0.6)}>Vierteldrehung.</Marker>
      </Lead>
      <Takeaway x={X} y={360} width={600} size={36} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Mal i ist eine Vierteldrehung. Darum ist i² = −1: <Marker p={prog(t, T.schluss + 2.8, 0.7)}>zwei Vierteldrehungen sind eine halbe.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C2} step={60} kicker="Komplexe Zahlen · Kapitel 2" title="Die Vierteldrehung" size={116} lead={<>Was i <Marker p={prog(t, T.mark, 0.7)}>eigentlich ist.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C2} step={60} title="Rechnen mit a + bi" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.vierteld + 0.3} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.haengt + 1.0} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.malI + 0.6} src="sfx/whoosh.wav" vol={0.06} />
      <Sfx at={T.rest + 0.8} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.zusammen + 1.0} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
