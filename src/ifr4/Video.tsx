// FR-V4 „Unendlich viele Summanden“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIFR4: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.was, T.geo, 0.6, 0.5);
  const s2 = life(t, T.geo, T.mach, 0.6, 0.5);
  const s3 = life(t, T.mach, T.auch, 0.6, 0.5);
  const s4 = life(t, T.auch, T.reicht, 0.6, 0.5);
  const s5 = life(t, T.reicht, T.warum, 0.6, 0.5);
  const s6 = life(t, T.warum, OUTRO, 0.6, 0.4);
  const f6 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Partialsummen</Kicker>
      <Kicker x={X} y={110} p={s2}>Die geometrische Reihe</Kicker>
      <Kicker x={X} y={110} p={s3}>Die Falle</Kicker>
      <Kicker x={X} y={110} p={s4}>Null Komma neun Periode</Kicker>
      <Kicker x={X} y={110} p={s5}>Die harmonische Reihe</Kicker>
      <Kicker x={X} y={110} p={s6}>Oresmes Gruppen</Kicker>

      <Tex tex={String.raw`s_n = a_1 + a_2 + \dots + a_n`} x={X} y={240} size={40} opacity={s1 * prog(t, T.diese, 0.6)} />
      <Lead x={X} y={330} size={34} width={560} p={s1 * prog(t, T.diese + 1.2, 0.6)}>
        Die Partialsummen bilden eine <Marker p={prog(t, T.diese + 2.4, 0.6)}>neue Folge.</Marker>
      </Lead>
      <Tex tex={String.raw`\tfrac12 + \tfrac14 + \tfrac18 + \dots = \cY{1}`} x={X} y={470} size={42} opacity={s1 * prog(t, T.part, 0.6)} />

      <Tex tex={String.raw`S = 1 + q + q^2 + \dots`} x={X} y={240} size={42} opacity={s2 * prog(t, T.sIst, 0.6)} />
      <Tex tex={String.raw`S = 1 + \cL{q\,S} \;\Rightarrow\; S = \frac{1}{1 - q}`} x={X} y={350} size={42} opacity={s2 * prog(t, T.aus, 0.6)} />
      <Tex tex={String.raw`q = \tfrac12\colon\;\; S = \cY{2}`} x={X} y={470} size={42} opacity={s2 * prog(t, T.fuerQ, 0.6)} />

      <Tex tex={String.raw`q = 2\colon\;\; \cK{S = 1 + 2S \;\Rightarrow\; S = -1\,?}`} x={X} y={240} size={40} opacity={s3 * prog(t, T.mach, 0.6)} />
      <Lead x={X} y={340} size={34} width={560} p={s3 * prog(t, T.kurz, 0.6)}>
        Der kurze Weg setzt voraus, <Marker p={prog(t, T.kurz + 1.0, 0.6)}>dass S existiert.</Marker>
      </Lead>
      <Lead x={X} y={470} size={32} width={560} p={s3 * prog(t, T.zwischen, 0.6)} color={TEXT.secondary}>
        Für |q| &lt; 1 sichert das die Summenformel aus „Induktion“.
      </Lead>

      <Tex tex={String.raw`0{,}\overline{9} = \tfrac{9}{10} + \tfrac{9}{100} + \tfrac{9}{1000} + \dots`} x={X} y={240} size={38} opacity={s4 * prog(t, T.auch, 0.6)} />
      <Tex tex={String.raw`1 - 0{,}\underbrace{9\ldots9}_{n} = \cM{10^{-n}}`} x={X} y={350} size={40} opacity={s4 * prog(t, T.nachN, 0.6)} />
      <Lead x={X} y={460} size={34} width={560} p={s4 * prog(t, T.also, 0.6)}>
        0,999… ist eine andere <Marker p={prog(t, T.also + 1.4, 0.6)}>Schreibweise für 1.</Marker>
      </Lead>

      <Tex tex={String.raw`\text{Überhang} = \tfrac12\left(1 + \tfrac12 + \tfrac13 + \dots + \tfrac1n\right)`} x={X} y={240} size={34} opacity={s5 * prog(t, T.ganze, 0.6)} />
      <Lead x={X} y={340} size={32} width={560} p={s5 * prog(t, T.schon, 0.6)} color={TEXT.secondary}>
        4 Klötze: 25/24 &gt; 1. 31 Klötze: über 2. 227 Klötze: über 3.
      </Lead>
      <Lead x={X} y={460} size={36} width={560} p={s5 * prog(t, T.genug, 0.6)}>
        Mit genug Klötzen kommst du <Marker p={prog(t, T.genug + 0.8, 0.6)}>beliebig weit.</Marker>
      </Lead>

      <Tex tex={String.raw`\tfrac13 + \tfrac14 > \tfrac12,\qquad \tfrac15 + \dots + \tfrac18 > \tfrac12`} x={X} y={240} size={38} opacity={s6 * prog(t, T.drittel, 0.6) * f6} />
      <Lead x={X} y={350} size={34} width={560} p={s6 * prog(t, T.harm, 0.6) * f6}>
        Die harmonische Reihe <Marker p={prog(t, T.harm + 0.8, 0.6)}>divergiert,</Marker> obwohl 1/k → 0.
      </Lead>
      <Takeaway x={X} y={360} width={600} size={36} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Eine unendliche Summe ist der Grenzwert ihrer Partialsummen. Summanden gegen 0 ist <Marker p={prog(t, T.schluss + 4.0, 0.7)}>nötig, aber nicht genug.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C4} step={60} kicker="Folgen und Reihen · Kapitel 5" title="Unendlich viele Summanden" size={104} lead={<>Was eine unendliche Summe <Marker p={prog(t, T.mark, 0.7)}>bedeutet.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C4} step={60} title="Reihen" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.part} src="sfx/lock.wav" vol={0.08} />
      <Sfx at={T.unsinn} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={T.also} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.oberste + 0.6} src="sfx/click.wav" vol={0.08} />
      <Sfx at={T.viertel + 0.5} src="sfx/click.wav" vol={0.08} />
      <Sfx at={T.sechstel + 0.5} src="sfx/click.wav" vol={0.08} />
      <Sfx at={T.schon + 0.4} src="sfx/rise.wav" vol={0.07} />
      <Sfx at={T.mit31 - 0.3} src="sfx/whoosh.wav" vol={0.06} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
