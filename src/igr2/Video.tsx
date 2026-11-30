// GR-V2 „Drehen und Wenden“ – In-App-Lernvideo mit 3D-Teil (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIGR2: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.hier, T.damit, 0.6, 0.5);
  const s2 = life(t, T.damit, T.reihen, 0.6, 0.5);
  const s3 = life(t, T.reihen, T.seiten, 0.6, 0.5);
  const s4 = life(t, T.seiten, T.wie, 0.6, 0.5);
  const s5 = life(t, T.wie, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1370, 520]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Die Platte</Kicker>
      <Kicker x={X} y={110} p={s2}>Sechs Symmetrien</Kicker>
      <Kicker x={X} y={110} p={s3}>Die Reihenfolge</Kicker>
      <Kicker x={X} y={110} p={s4}>Die Seitenregel</Kicker>
      <Kicker x={X} y={110} p={s5}>Socken und Schuhe</Kicker>

      <Lead x={X} y={210} size={40} width={640} p={s1 * prog(t, T.sym, 0.6)}>
        Eine Symmetrie bringt die Platte wieder genau in ihren Umriss.
      </Lead>
      <Lead x={X} y={400} size={34} width={640} p={s1 * prog(t, T.dreh, 0.6)} color={TEXT.secondary}>
        r: Drehung um 120° gegen den Uhrzeigersinn.
      </Lead>
      <Lead x={X} y={510} size={34} width={640} p={s1 * prog(t, T.raum, 0.6)} color={TEXT.secondary}>
        s: Spiegelung, im Raum ein <Marker p={prog(t, T.wend + 1.0, 0.6)}>Wenden</Marker> um die senkrechte Achse.
      </Lead>

      <Lead x={X} y={210} size={40} width={640} p={s2 * prog(t, T.damit, 0.6)}>
        Drei Drehungen und drei Wendungen.
      </Lead>
      <Tex tex={String.raw`D_3 = \{\cS{e,\, r,\, r^2},\; \cL{s,\, s \circ r,\, s \circ r^2}\}`} x={X} y={400} size={38} opacity={s2 * prog(t, T.dreimal, 0.6)} />

      <Lead x={X} y={210} size={40} width={640} p={s3 * prog(t, T.reihen, 0.6)}>
        Gelesen wird <Marker p={prog(t, T.gel + 0.8, 0.6)}>von rechts nach links</Marker>, wie bei Abbildungen.
      </Lead>
      <Tex tex={String.raw`s \circ r \neq r \circ s`} x={X} y={440} size={44} opacity={s3 * prog(t, T.inDieser, 0.6)} />
      <Lead x={X} y={520} size={32} width={640} p={s3 * prog(t, T.hinten, 0.6)} color={TEXT.secondary}>
        Von hinten läuft jede Drehung andersherum.
      </Lead>
      <Tex tex={String.raw`\cL{r \circ s = s \circ r^2}`} x={X} y={630} size={42} opacity={s3 * prog(t, T.deshalb, 0.6)} />
      <Tex tex={String.raw`s \circ r`} x={1060} y={245} size={46} opacity={s3 * prog(t, T.snr, 0.6)} />
      <Tex tex={String.raw`r \circ s`} x={1592} y={245} size={46} opacity={s3 * prog(t, T.erstw - 0.3, 0.6)} />

      <Lead x={X} y={210} size={40} width={640} p={s4 * prog(t, T.seiten, 0.6)}>
        Ein Wenden bringt die Rückseite nach oben, zwei heben sich auf.
      </Lead>
      <Lead x={X} y={420} size={32} width={640} p={s4 * prog(t, T.desh2, 0.6)} color={TEXT.secondary}>
        Die Wendungen allein bilden keine Gruppe.
      </Lead>

      <Lead x={X} y={210} size={40} width={640} p={s5 * prog(t, T.wie, 0.6)}>
        Zuerst wird zurückgenommen, was zuletzt kam.
      </Lead>
      <Tex tex={String.raw`(a \circ b)^{-1} = \cY{b^{-1} \circ a^{-1}}`} x={X} y={400} size={44} opacity={s5 * prog(t, T.inv, 0.6)} />
      <Takeaway x={X} y={540} width={640} size={40} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Bei Bewegungen zählt die Reihenfolge. <Marker p={prog(t, T.schluss + 2.2, 0.7)}>Rückgängig macht man rückwärts.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C2} step={60} kicker="Gruppen · Kapitel 3" title="Drehen und Wenden" size={116} lead={<>Warum beim Dreieck <Marker p={prog(t, T.mark, 0.7)}>die Reihenfolge zählt.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C2} step={60} title="Nicht abelsch" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.dreh + 1.4} src="sfx/rise.wav" vol={0.06} />
      <Sfx at={T.wend + 0.5} src="sfx/whoosh.wav" vol={0.08} />
      <Sfx at={T.dreimal} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.zwei} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.zweiD} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.zweimalW} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.nur + 0.4} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.zuerst + 4.0} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.wer + 3.4} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
