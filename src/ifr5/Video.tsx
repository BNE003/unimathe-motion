// FR-V5 „Vergleichen“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C5, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIFR5: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.eins, T.abK, 0.6, 0.5);
  const s2 = life(t, T.abK, T.major, 0.6, 0.5);
  const s3 = life(t, T.major, T.beste, 0.6, 0.5);
  const s4 = life(t, T.beste, T.beiK, 0.6, 0.5);
  const s5 = life(t, T.beiK, T.ganz, 0.6, 0.5);
  const s6 = life(t, T.ganz, OUTRO, 0.6, 0.4);
  const f6 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Zwei Reihen</Kicker>
      <Kicker x={X} y={110} p={s2}>Die Teleskop-Decke</Kicker>
      <Kicker x={X} y={110} p={s3}>Majorante und Minorante</Kicker>
      <Kicker x={X} y={110} p={s4}>Das Quotientenkriterium</Kicker>
      <Kicker x={X} y={110} p={s5}>Blind bei Quotient 1</Kicker>
      <Kicker x={X} y={110} p={s6}>Fakultäten</Kicker>

      <Tex tex={String.raw`\sum \tfrac{1}{k} = \cK{\infty}, \qquad \sum \tfrac{1}{k^2} = \;?`} x={X} y={240} size={42} opacity={s1 * prog(t, T.harmD, 0.6)} />
      <Lead x={X} y={340} size={36} width={560} p={s1 * prog(t, T.zumGl, 0.6)}>
        Den Wert muss man nicht kennen. <Marker p={prog(t, T.zumGl + 2.0, 0.6)}>Man vergleicht.</Marker>
      </Lead>

      <Tex tex={String.raw`\frac{1}{k^2} < \cL{\frac{1}{k(k-1)}} = \frac{1}{k-1} - \frac{1}{k}`} x={X} y={250} size={40} opacity={s2 * prog(t, T.abK, 0.6)} />
      <Tex tex={String.raw`s_n < 1 + \left(1 - \tfrac{1}{n}\right) < \cL{2}`} x={X} y={380} size={42} opacity={s2 * prog(t, T.unter, 0.6)} />
      <Lead x={X} y={470} size={34} width={560} p={s2 * prog(t, T.wachsen, 0.6)}>
        Wächst und stößt an eine Decke ⇒ <Marker p={prog(t, T.wachsen + 1.2, 0.6)}>konvergent.</Marker> Euler: π²/6.
      </Lead>

      <Lead x={X} y={220} size={34} width={560} p={s3 * prog(t, T.major, 0.6)}>
        Unter einer konvergenten Reihe ⇒ <Marker p={prog(t, T.major + 2.0, 0.6)}>konvergent.</Marker>
      </Lead>
      <Lead x={X} y={330} size={34} width={560} p={s3 * prog(t, T.umgek, 0.6)}>
        Über einer divergenten Reihe ⇒ divergent.
      </Lead>
      <Tex tex={String.raw`\tfrac{1}{\sqrt{k}} \ge \tfrac{1}{k} \;\Rightarrow\; \sum \tfrac{1}{\sqrt{k}} = \cK{\infty}`} x={X} y={460} size={40} opacity={s3 * prog(t, T.wurzel, 0.6)} />

      <Tex tex={String.raw`\frac{a_{k+1}}{a_k} = \frac{k+1}{2k} \;\to\; \tfrac{1}{2}`} x={X} y={250} size={42} opacity={s4 * prog(t, T.quot, 0.6)} />
      <Lead x={X} y={360} size={34} width={560} p={s4 * prog(t, T.abDritten, 0.6)}>
        Ab dem dritten Summanden höchstens Faktor ⅔: eine <Marker p={prog(t, T.liegt, 0.6)}>geometrische Majorante.</Marker>
      </Lead>
      <Lead x={X} y={500} size={30} width={560} p={s4 * prog(t, T.dasIstQ, 0.6)} color={TEXT.secondary}>
        Quotient gegen q &lt; 1: Vergleich mit einer geometrischen Reihe.
      </Lead>

      <Tex tex={String.raw`\tfrac{k}{k+1} \to 1, \qquad \left(\tfrac{k}{k+1}\right)^2 \to 1`} x={X} y={250} size={40} opacity={s5 * prog(t, T.beiK, 0.6)} />
      <Lead x={X} y={360} size={36} width={560} p={s5 * prog(t, T.blind, 0.6)}>
        Quotient → 1: <Marker p={prog(t, T.blind + 0.8, 0.6)}>keine Aussage.</Marker>
      </Lead>

      <Tex tex={String.raw`\frac{a_{k+1}}{a_k} = \frac{2}{k+1} \;\to\; 0`} x={X} y={250} size={42} opacity={s6 * prog(t, T.quot2, 0.6) * f6} />
      <Tex tex={String.raw`\sum_{k=0}^{\infty} \frac{2^k}{k!} = \cY{e^2} = \lim_{n\to\infty} \left(1 + \tfrac{2}{n}\right)^{n}`} x={X} y={400} size={36} opacity={s6 * prog(t, T.eQ, 0.6) * f6} />
      <Takeaway x={X} y={360} width={600} size={36} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Wer den Wert nicht kennt, vergleicht. Das Quotientenkriterium vergleicht <Marker p={prog(t, T.schluss + 3.4, 0.7)}>mit der geometrischen Reihe.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C5} step={60} kicker="Folgen und Reihen · Kapitel 6" title="Vergleichen" size={120} lead={<>Konvergenz ohne <Marker p={prog(t, T.mark, 0.7)}>den Wert zu kennen.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C5} step={60} title="Konvergenzkriterien" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.addiert + 1.6} src="sfx/collapse.wav" vol={0.06} />
      <Sfx at={T.wachsen} src="sfx/lock.wav" vol={0.08} />
      <Sfx at={T.abDritten} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.blind} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={T.eQ} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
