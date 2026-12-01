// GW-V5 „Kleine Winkel, große Zahlen“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIGW5: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.rechner, T.kreis, 0.6, 0.5);
  const s2 = life(t, T.kreis, T.bedeutet, 0.6, 0.5);
  const s3 = life(t, T.bedeutet, T.weit, 0.6, 0.5);
  const s4 = life(t, T.weit, OUTRO, 0.6, 0.4);
  const f4 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Ein Taschenrechner</Kicker>
      <Kicker x={X} y={110} p={s2}>Am Einheitskreis</Kicker>
      <Kicker x={X} y={110} p={s3}>Die Lupe</Kicker>
      <Kicker x={X} y={110} p={s4}>Ganz weit draußen</Kicker>

      <Tex tex={String.raw`\lim_{x \to 0} \frac{\sin x}{x} = \;?`} x={X} y={250} size={46} opacity={s1 * prog(t, T.rechner + 0.4, 0.6)} />
      <Lead x={X} y={380} size={34} width={600} p={s1 * prog(t, T.sieht, 0.6)} color={TEXT.secondary}>
        Es sieht nach 1 aus. Warum?
      </Lead>

      <Tex tex={String.raw`\cS{\tfrac{\sin x}{2}} \le \cM{\tfrac{x}{2}} \le \cL{\tfrac{\tan x}{2}}`} x={X} y={240} size={42} opacity={s2 * prog(t, T.teilt - 0.6, 0.6)} />
      <Tex tex={String.raw`\cos x \le \frac{\sin x}{x} \le 1`} x={X} y={350} size={44} opacity={s2 * prog(t, T.teilt + 2.4, 0.6)} />
      <Tex tex={String.raw`\Longrightarrow\;\; \frac{\sin x}{x} \to \cY{1}`} x={X} y={460} size={42} opacity={s2 * prog(t, T.klemmt, 0.6)} />
      <Lead x={X} y={570} size={32} width={600} p={s2 * prog(t, T.gilt, 0.6)}>
        Nur weil x eine <Marker p={prog(t, T.gilt + 1.4, 0.6)}>Bogenlänge</Marker> ist. In Grad käme π/180 heraus.
      </Lead>

      <Tex tex={String.raw`\sin x \approx x`} x={X} y={250} size={46} opacity={s3 * prog(t, T.klein, 0.6)} />
      <Tex tex={String.raw`\cos x \approx 1 - \frac{x^2}{2}`} x={X} y={370} size={44} opacity={s3 * prog(t, T.schmiegt, 0.6)} />
      <Tex tex={String.raw`\frac{1 - \cos x}{x^2} \to \cY{\tfrac12}`} x={X} y={500} size={44} opacity={s3 * prog(t, T.daraus, 0.6)} />
      <Lead x={X} y={610} size={32} width={600} p={s3 * prog(t, T.weiter, 0.6)} color={TEXT.secondary}>
        In der Lupe wird der Graph immer gerader.
      </Lead>

      <Tex tex={String.raw`x = 10\colon\;\; \cS{x^{10}} = 10^{10},\;\; \cY{e^{10}} \approx 22\,026`} x={X} y={250} size={34} opacity={s4 * prog(t, T.zehn, 0.6) * f4} />
      <Tex tex={String.raw`\frac{x^{10}}{e^x} \to \cY{0}`} x={X} y={360} size={44} opacity={s4 * prog(t, T.quot, 0.6) * f4} />
      <Tex tex={String.raw`\ln x \;\ll\; x^a \;\ll\; e^x`} x={X} y={470} size={42} opacity={s4 * prog(t, T.log, 0.6) * f4} />
      <Lead x={X} y={580} size={36} width={600} p={s4 * prog(t, T.frueh, 0.6) * f4}>
        Wer früh führt, gewinnt nicht. <Marker p={prog(t, T.frueh + 2.0, 0.6)}>Es zählt nur das Ende.</Marker>
      </Lead>
      <Takeaway x={X} y={340} width={620} size={34} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Nahe 0 vergleicht man mit Geraden und Parabeln, im Unendlichen mit der <Marker p={prog(t, T.schluss + 3.6, 0.7)}>Hierarchie: ln, Potenz, eˣ.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Grenzwerte · Kapitel 5" title="Kleine Winkel, große Zahlen" size={104} lead={<>Zwei Grenzwerte, <Marker p={prog(t, T.mark, 0.7)}>die man immer braucht.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Wichtige Grenzwerte" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.klemmt + 0.4} src="sfx/lock.wav" vol={0.08} />
      <Sfx at={T.vergr + 0.4} src="sfx/whoosh.wav" vol={0.06} />
      <Sfx at={T.ueberholt + 1.2} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
