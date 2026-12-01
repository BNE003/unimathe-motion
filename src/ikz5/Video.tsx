// KZ-V5 „Wurzeln im Kreis“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIKZ5: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.multi, T.rueck, 0.6, 0.5);
  const s2 = life(t, T.rueck, T.soGeht, 0.6, 0.5);
  const s3 = life(t, T.soGeht, T.auch, 0.6, 0.5);
  const s4 = life(t, T.auch, T.damit, 0.6, 0.5);
  const s5 = life(t, T.damit, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Immer wieder mal 1 + i</Kicker>
      <Kicker x={X} y={110} p={s2}>Rückwärts</Kicker>
      <Kicker x={X} y={110} p={s3}>Einheitswurzeln</Kicker>
      <Kicker x={X} y={110} p={s4}>Jede Zahl hat n Wurzeln</Kicker>
      <Kicker x={X} y={110} p={s5}>Bombelli zu Ende</Kicker>

      <Lead x={X} y={210} size={34} width={560} p={s1 * prog(t, T.jede, 0.6)}>
        Jeder Schritt dreht um 45° und streckt um √2.
      </Lead>
      <Tex tex={String.raw`(1 + i)^8 = \cY{16}`} x={X} y={360} size={44} opacity={s1 * prog(t, T.hoch8, 0.6)} />
      <Tex tex={String.raw`z^n = r^n\,(\cos n\varphi + i \sin n\varphi)`} x={X} y={460} size={38} opacity={s1 * prog(t, T.allg, 0.6)} />
      <Lead x={X} y={530} size={30} width={560} p={s1 * prog(t, T.moivre, 0.6)} color={TEXT.secondary}>
        Formel von de Moivre: Länge hoch n, Winkel mal n.
      </Lead>

      <Tex tex={String.raw`z^3 = 1`} x={X} y={230} size={46} opacity={s2 * prog(t, T.welche, 0.6)} />
      <Lead x={X} y={300} size={32} width={560} p={s2 * prog(t, T.laenge, 0.6)} color={TEXT.secondary}>
        Länge 1. Dreimal der Winkel ergibt ganze Umdrehungen.
      </Lead>
      <Tex tex={String.raw`\varphi = 0^\circ,\; 120^\circ,\; 240^\circ`} x={X} y={450} size={40} opacity={s2 * prog(t, T.h240, 0.6)} />
      <Lead x={X} y={520} size={34} width={560} p={s2 * prog(t, T.drei, 0.6)}>
        Drei Lösungen, ein <Marker p={prog(t, T.drei + 1.0, 0.6)}>gleichseitiges Dreieck.</Marker>
      </Lead>

      <Tex tex={String.raw`z^n = 1 \iff z = e^{2\pi i k / n}`} x={X} y={240} size={40} opacity={s3 * prog(t, T.heissen, 0.6)} />
      <Lead x={X} y={320} size={34} width={560} p={s3 * prog(t, T.genauN, 0.6)}>
        Genau n Lösungen, die Ecken eines <Marker p={prog(t, T.genauN + 1.4, 0.6)}>regelmäßigen n-Ecks.</Marker>
      </Lead>

      <Tex tex={String.raw`z^3 = 8i`} x={X} y={230} size={46} opacity={s4 * prog(t, T.z38, 0.6)} />
      <Tex tex={String.raw`|z| = 2, \quad \arg z = 30^\circ + k \cdot 120^\circ`} x={X} y={330} size={36} opacity={s4 * prog(t, T.schritte, 0.6)} />
      <Tex tex={String.raw`(-2i)^3 = -8\,i^3 = \cY{8i}`} x={X} y={430} size={40} opacity={s4 * prog(t, T.tats, 0.6)} />

      <Lead x={X} y={210} size={34} width={560} p={s5 * prog(t, T.kubik, 0.6) * (1 - prog(t, T.schluss - 0.4, 0.4))}>
        2 + 11i hat drei Kubikwurzeln, um 120° versetzt.
      </Lead>
      <Tex tex={String.raw`u + \bar u = 2\,\mathrm{Re}\,u`} x={X} y={360} size={42} opacity={s5 * prog(t, T.addiert, 0.6) * (1 - prog(t, T.schluss - 0.4, 0.4))} />
      <Tex tex={String.raw`x = \cY{4},\; \cY{-2 \pm \sqrt{3}}`} x={X} y={450} size={40} opacity={s5 * prog(t, T.heraus + 1.0, 0.6) * (1 - prog(t, T.schluss - 0.4, 0.4))} />
      <Takeaway x={X} y={360} width={600} size={36} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Potenzieren heißt den Winkel vervielfachen. Darum hat zⁿ = w genau n Lösungen, <Marker p={prog(t, T.schluss + 3.6, 0.7)}>die Ecken eines n-Ecks.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C5} step={60} kicker="Komplexe Zahlen · Kapitel 5" title="Wurzeln im Kreis" size={116} lead={<>Potenzen, Wurzeln, <Marker p={prog(t, T.mark, 0.7)}>Einheitswurzeln.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C5} step={60} title="Potenzen und Wurzeln" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.hoch8} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.h120 + 3.4} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.drei} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.tats} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.genau + 0.4} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
