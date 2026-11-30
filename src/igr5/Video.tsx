// GR-V5 „Abbildungen, die mitrechnen“ – In-App-Lernvideo mit 3D-Teil (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import './math';
import {C5, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIGR5: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.wick, T.diese, 0.6, 0.5);
  const s2 = life(t, T.diese, T.was, 0.6, 0.5);
  const s3 = life(t, T.was, T.zweitB, 0.6, 0.5);
  const s4 = life(t, T.zweitB, T.ist, 0.6, 0.5);
  const s5 = life(t, T.ist, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Aufwickeln</Kicker>
      <Kicker x={X} y={110} p={s2}>Homomorphismus</Kicker>
      <Kicker x={X} y={110} p={s3}>Der Kern</Kicker>
      <Kicker x={X} y={110} p={s4}>Das Vorzeichen</Kicker>
      <Kicker x={X} y={110} p={s5}>Isomorphismus</Kicker>

      <Lead x={X} y={210} size={40} width={600} p={s1 * prog(t, T.jede, 0.6)}>
        Jede Zahl steht über ihrem Rest beim Teilen durch 12.
      </Lead>
      <Tex tex={String.raw`\varphi\colon \mathbb{Z} \to \mathbb{Z}/12`} x={X} y={420} size={44} opacity={s1 * prog(t, T.vonoben, 0.6)} />

      <Lead x={X} y={210} size={40} width={600} p={s2 * prog(t, T.diese, 0.6)}>
        Erst rechnen, dann abbilden ergibt <Marker p={prog(t, T.erst + 1.4, 0.6)}>dasselbe</Marker> wie umgekehrt.
      </Lead>
      <Tex tex={String.raw`\varphi(a + b) = \varphi(a) + \varphi(b)`} x={X} y={440} size={42} opacity={s2 * prog(t, T.erst, 0.6)} />

      <Lead x={X} y={210} size={40} width={600} p={s3 * prog(t, T.was, 0.6)}>
        Der Kern: alles, was auf das neutrale Element fällt.
      </Lead>
      <Tex tex={String.raw`\cY{\ker \varphi = 12\mathbb{Z}}`} x={X} y={410} size={42} opacity={s3 * prog(t, T.saeule, 0.6)} />
      <Lead x={X} y={480} size={32} width={600} p={s3 * prog(t, T.neben, 0.6)} color={TEXT.secondary}>
        Die anderen Säulen sind seine Nebenklassen.
      </Lead>
      <Tex tex={String.raw`\varphi \text{ injektiv} \iff \ker \varphi = \{e\}`} x={X} y={620} size={40} opacity={s3 * prog(t, T.darum, 0.6)} />

      <Lead x={X} y={210} size={40} width={600} p={s4 * prog(t, T.jedeS, 0.6)}>
        Vorderseite oben: +1. Rückseite oben: −1.
      </Lead>
      <Tex tex={String.raw`\operatorname{sgn}(a \circ b) = \operatorname{sgn}(a) \cdot \operatorname{sgn}(b)`} x={X} y={420} size={38} opacity={s4 * prog(t, T.regel, 0.6)} />

      <Lead x={X} y={210} size={40} width={600} p={s5 * prog(t, T.ist, 0.6)}>
        Bijektiver Homomorphismus: <Marker p={prog(t, T.dann + 0.8, 0.6)}>gleich bis auf die Namen.</Marker>
      </Lead>
      <Tex tex={String.raw`\mathbb{Z}/2 \cong \{+1, -1\}`} x={X} y={420} size={42} opacity={s5 * prog(t, T.tafel + 2.0, 0.6)} />
      <Takeaway x={X} y={540} width={600} size={40} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Ein Homomorphismus nimmt die Verknüpfung mit. <Marker p={prog(t, T.schluss + 2.4, 0.7)}>Sein Kern zeigt, was verloren geht.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C5} step={60} kicker="Gruppen · Kapitel 6" title="Abbildungen, die mitrechnen" size={108} lead={<>Homomorphismen, <Marker p={prog(t, T.mark, 0.7)}>Kern und Isomorphie.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C5} step={60} title="Homomorphismen" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.wick + 0.8} src="sfx/rise.wav" vol={0.07} />
      <Sfx at={T.vonoben} src="sfx/whoosh.wav" vol={0.08} />
      <Sfx at={T.erst + 0.3} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.saeule} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.saeule2} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.mm} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.tafel + 2.0} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
