// KO-V1 „Jeder Tippfehler fällt auf“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C1, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIKO1: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.auf, T.zehn, 0.6, 0.5);
  const s2 = life(t, T.zehn, T.umgekehrt, 0.6, 0.5);
  const s3 = life(t, T.umgekehrt, T.zwei, 0.6, 0.5);
  const s4 = life(t, T.zwei, T.preis, 0.6, 0.5);
  const s5 = life(t, T.preis, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Die Prüfziffer</Kicker>
      <Kicker x={X} y={110} p={s2}>Zehn gegen elf Stunden</Kicker>
      <Kicker x={X} y={110} p={s3}>Die verschmierte Ziffer</Kicker>
      <Kicker x={X} y={110} p={s4}>Zwei Seiten</Kicker>
      <Kicker x={X} y={110} p={s5}>Das X</Kicker>

      <Lead x={X} y={210} size={40} width={560} p={s1 * prog(t, T.man, 0.6)}>
        Ziffer mal Stelle, alles addiert, <Marker p={prog(t, T.landet, 0.6)}>Rest modulo 11.</Marker>
      </Lead>
      <Lead x={X} y={400} size={32} width={540} p={s1 * prog(t, T.tipp, 0.6)} color={TEXT.secondary}>
        Ein Tippfehler ändert die Summe um Gewicht mal Fehler.
      </Lead>
      <Tex tex={String.raw`2 \cdot (3 - 8) = -10 \not\equiv 0`} x={X} y={540} size={36} opacity={s1 * prog(t, T.kleiner + 0.6, 0.6)} />

      <Lead x={X} y={210} size={40} width={560} p={s2 * prog(t, T.zehn, 0.6)}>
        Modulo 10 bleibt der Fehler <Marker p={prog(t, T.dort + 1.2, 0.6)} color={MATH.coral.base}>unbemerkt.</Marker>
      </Lead>
      <Lead x={X} y={360} size={32} width={540} p={s2 * prog(t, T.faltet, 0.6)} color={TEXT.secondary}>
        Mal 2 faltet die Uhr mit zehn Stunden: 2 ist ein Nullteiler.
      </Lead>
      <Lead x={X} y={490} size={32} width={540} p={s2 * prog(t, T.prim, 0.6)} color={TEXT.secondary}>
        11 ist prim, die Uhr mit elf Stunden ist ein Körper.
      </Lead>
      <Tex tex={String.raw`a \neq 0,\; b \neq 0 \;\Rightarrow\; \cY{ab \neq 0}`} x={X} y={630} size={38} opacity={s2 * prog(t, T.produkt, 0.6)} />

      <Lead x={X} y={210} size={40} width={560} p={s3 * prog(t, T.fleck, 0.6)}>
        Ein Fleck verdeckt die vierte Ziffer.
      </Lead>
      <Tex tex={String.raw`4 \cdot 3 = 12 \equiv 1 \;\Rightarrow\; 4^{-1} = 3`} x={X} y={380} size={36} opacity={s3 * prog(t, T.zurueck + 0.6, 0.6)} />
      <Tex tex={String.raw`x = 4^{-1} \cdot 6 = \cY{7}`} x={X} y={470} size={40} opacity={s3 * prog(t, T.x + 0.6, 0.6)} />
      <Lead x={X} y={560} size={32} width={540} p={s3 * prog(t, T.war, 0.6)} color={TEXT.secondary}>
        ax = b hat genau eine Lösung: x = a⁻¹ · b.
      </Lead>

      <Lead x={X} y={210} size={40} width={560} p={s4 * prog(t, T.zwei, 0.6)}>
        Für a ≠ 0 ist mal a <Marker p={prog(t, T.trifft + 1.0, 0.6)}>bijektiv.</Marker>
      </Lead>
      <Lead x={X} y={360} size={32} width={540} p={s4 * prog(t, T.nichts, 0.6)} color={TEXT.secondary}>
        Injektiv: Jeder Fehler fällt auf. Surjektiv: Jede Gleichung ist lösbar.
      </Lead>

      <Lead x={X} y={210} size={40} width={560} p={s5 * prog(t, T.preis, 0.6)}>
        Elf Reste, aber nur zehn Ziffern.
      </Lead>
      <Lead x={X} y={330} size={32} width={540} p={s5 * prog(t, T.rest10, 0.6)} color={MATH.yellow.base}>
        Der Rest 10 heißt X.
      </Lead>
      <Takeaway x={X} y={440} width={600} size={38} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        In einem Körper lässt sich jede Multiplikation außer mal 0 umkehren. Darum <Marker p={prog(t, T.schluss + 2.6, 0.7)}>fällt jeder Tippfehler auf.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Körper · Kapitel 2" title="Jeder Tippfehler fällt auf" size={112} lead={<>Prüfziffern und <Marker p={prog(t, T.mark, 0.7)}>die Uhr mit elf Stunden.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Körper" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.landet + 0.3} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.statt + 0.4} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.passt} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.faltet + 1.2} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.koerper} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.war} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
