// LG-V4 „Der ε-Schlauch“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, glide, lerp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {useCanvasFonts} from '../img/useCanvasFonts';
import './math';
import {C4, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const hi = (on: boolean, s: string) => (on ? String.raw`\cY{${s}}` : s);
export const VideoILG4: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.analysis, T.einsn, 0.6, 0.5);
  const s2 = life(t, T.einsn, T.andere, 0.6, 0.5);
  const s3 = life(t, T.andere, T.rollen, 0.6, 0.5);
  const s4 = life(t, T.rollen, OUTRO, 0.6, 0.4);
  // Formel: erst groß in der Mitte, dann oben links; Teile leuchten beim Vorlesen
  const k = prog(t, T.drei, 1.2, glide);
  const fx = lerp(200, X, k);
  const fy = lerp(540, 215, k);
  const fs = lerp(64, 44, k);
  const inR = (a: number, b: number) => t > a && t < b;
  const F = [
    hi(inR(T.qEps, T.qN), String.raw`\forall \varepsilon > 0`),
    hi(inR(T.qN, T.qn), String.raw`\exists N \in \mathbb{N}`),
    hi(inR(T.qn, T.qBetrag), String.raw`\forall n \ge N`),
    hi(inR(T.qBetrag, T.drei), String.raw`|a_n| < \varepsilon`),
  ];
  const tex1 = String.raw`${F[0]}\ \ ${F[1]}\ \ ${F[2]}\colon\ \ ${F[3]}`;
  const tex2 = String.raw`\cY{\exists} \varepsilon > 0\ \ \cY{\forall} N \in \mathbb{N}\ \ \cY{\exists} n \ge N\colon\ \ |a_n| \cY{\ge} \varepsilon`;
  const fA = prog(t, T.analysis + 0.6, 0.8) * (1 - prog(t, OUTRO, 0.4));
  const neg = prog(t, T.nab + 1.2, 0.8);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1420, 640]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Konvergenz gegen null</Kicker>
      <Kicker x={X} y={110} p={s2}>Das Spiel mit 1/n</Kicker>
      <Kicker x={X} y={110} p={s3}>Verneinen, von außen nach innen</Kicker>
      <Kicker x={X} y={110} p={s4}>Die Rollen getauscht</Kicker>

      <Tex tex={tex1} x={fx} y={fy} size={fs} opacity={fA * (1 - neg)} />
      <Tex tex={tex2} x={X} y={215} size={44} opacity={fA * neg} />
      <Lead x={X} y={430} size={38} width={760} p={s1 * prog(t, T.drei + 0.6, 0.6)}>
        Drei Quantoren, <Marker p={prog(t, T.spielen, 0.6)}>drei Züge.</Marker>
      </Lead>

      <Tex tex={String.raw`a_n = \tfrac{1}{n}`} x={X} y={470} size={52} opacity={s2 * prog(t, T.einsn, 0.6)} />
      <Tex tex={String.raw`\cK{\varepsilon = 0{,}3} \;\to\; \cM{N = 4}`} x={X} y={590} size={44} opacity={s2 * prog(t, T.mitN4, 0.6)} />
      <Tex tex={String.raw`\cK{\varepsilon = 0{,}1} \;\to\; \cM{N = 11}`} x={X} y={680} size={44} opacity={s2 * prog(t, T.elf, 0.6)} />
      <Tex tex={String.raw`\text{allgemein: } N > \tfrac{1}{\varepsilon}`} x={X} y={780} size={40} opacity={s2 * prog(t, T.egal, 0.6)} />
      <Lead x={X} y={830} size={36} width={760} p={s2 * prog(t, T.konv, 0.6)} color={MATH.mint.base}>
        Du hast immer eine Antwort: Die Folge konvergiert gegen 0.
      </Lead>

      <Tex tex={String.raw`b_n = 0,\ 1,\ 0,\ 1,\ \dots`} x={X} y={450} size={48} opacity={s3 * prog(t, T.andere, 0.6)} />
      <Tex tex={String.raw`\forall \varepsilon \;\to\; \cY{\exists \varepsilon}`} x={X} y={570} size={42} opacity={s3 * prog(t, T.fuerjedes, 0.6)} />
      <Tex tex={String.raw`\exists N \;\to\; \cY{\forall N}`} x={X + 380} y={570} size={42} opacity={s3 * prog(t, T.esgibtN, 0.6)} />
      <Tex tex={String.raw`\forall n \;\to\; \cY{\exists n}`} x={X} y={650} size={42} opacity={s3 * prog(t, T.fueralle, 0.6)} />
      <Tex tex={String.raw`< \;\to\; \cY{\ge}`} x={X + 380} y={650} size={42} opacity={s3 * prog(t, T.innen, 0.6)} />
      <Lead x={X} y={720} size={36} width={760} p={s3 * prog(t, T.nicht, 0.6)}>
        Bereiche bleiben: <Marker p={prog(t, T.eps, 0.6)}>ε &gt; 0</Marker> und <Marker p={prog(t, T.nab, 0.6)}>n ≥ N.</Marker>
      </Lead>
      <Lead x={X} y={800} size={34} width={760} p={s3 * prog(t, T.eps + 1.2, 0.6)} color={MATH.coral.base}>
        Falsch wäre: ε ≤ 0.
      </Lead>

      <Lead x={X} y={420} size={38} width={760} p={s4 * prog(t, T.wer, 0.6)}>
        Wer widerlegen will, <Marker p={prog(t, T.wer + 1.2, 0.6)}>wählt den Schlauch:</Marker> ε = ½.
      </Lead>
      <Tex tex={String.raw`N = 5 \;\to\; n = 6\colon\ \ b_6 = 1 \ge \tfrac12`} x={X} y={580} size={42} opacity={s4 * prog(t, T.dahinter, 0.6)} />
      <Tex tex={String.raw`N = 12 \;\to\; n = 12\colon\ \ b_{12} = 1 \ge \tfrac12`} x={X} y={665} size={42} opacity={s4 * prog(t, T.welches + 3.6, 0.6)} />
      <Lead x={X} y={700} size={36} width={760} p={s4 * prog(t, T.nichtkonv, 0.6)} color={MATH.coral.base}>
        Die Folge konvergiert nicht gegen 0.
      </Lead>
      <Takeaway x={X} y={790} width={760} size={36} p={clamp((t - T.spiel2) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Rollen tauschen, Bereiche behalten, <Marker p={prog(t, T.spiel2 + 2.4, 0.7)}>innen verneinen.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C4} step={60} kicker="Logik · Kapitel 5" title="Der ε-Schlauch" size={120} lead={<>Drei Quantoren <Marker p={prog(t, T.mark, 0.7)}>als Spiel.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C4} step={60} title="Verschachtelt verneinen" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.viertel} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.elf + 1.6} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.andere + 0.4} src="sfx/swell.wav" vol={0.08} />
      <Sfx at={T.rollen} src="sfx/click.wav" vol={0.1} />
      <Sfx at={T.dahinter} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.welches + 3.4} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
