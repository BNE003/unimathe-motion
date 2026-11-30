// IN-V3 „Der alte Fall im neuen“ – In-App-Lernvideo mit 3D-Teil (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C3, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIIN3: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s0 = life(t, T.frage, T.ungerade, 0.6, 0.5);
  const s1 = life(t, T.ungerade, T.pyr, 0.6, 0.5);
  const s2 = life(t, T.pyr, T.teil, 0.6, 0.5);
  const s3 = life(t, T.teil, T.rezept, 0.6, 0.5);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1400, 580]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s0}>Ein Rezept</Kicker>
      <Kicker x={X} y={110} p={s1}>Ungerade Zahlen</Kicker>
      <Kicker x={X} y={110} p={s2}>Quadratzahlen</Kicker>
      <Kicker x={X} y={110} p={s3}>Teilbarkeit</Kicker>

      <Lead x={X} y={210} size={42} width={760} p={s0 * prog(t, T.frage, 0.6)}>
        Wo steckt der <Marker p={prog(t, T.frage + 2.0, 0.6)}>alte Fall im neuen?</Marker>
      </Lead>
      <Lead x={X} y={400} size={36} width={760} p={s0 * prog(t, T.findest, 0.6)} color={TEXT.secondary}>
        Dort die Voraussetzung einsetzen.
      </Lead>
      <Lead x={X} y={470} size={36} width={760} p={s0 * prog(t, T.rest, 0.6)} color={TEXT.secondary}>
        Um den Rest extra kümmern.
      </Lead>

      <Tex tex={String.raw`1 + 3 + \dots + (2n+1) = (n+1)^2\ ?`} x={X} y={240} size={42} opacity={s1 * prog(t, T.ungerade, 0.6)} />
      <Lead x={X} y={330} size={36} width={760} p={s1 * prog(t, T.steckt, 0.6)} color={TEXT.secondary}>
        Im Quadrat 5 × 5 steckt das alte, 4 × 4.
      </Lead>
      <Tex tex={String.raw`\cS{1 + 3 + \dots + (2n-1)} \;\overset{\text{IV}}{=}\; \cS{n^2}`} x={X} y={480} size={40} opacity={s1 * prog(t, T.nachV, 0.6)} />
      <Tex tex={String.raw`\cS{n^2} + \cL{(2n+1)} = (n+1)^2`} x={X} y={590} size={44} opacity={s1 * prog(t, T.binom, 0.6)} />
      <Lead x={X} y={660} size={34} width={760} p={s1 * prog(t, T.binom + 2.0, 0.6)} color={TEXT.secondary}>
        Die binomische Formel.
      </Lead>

      <Tex tex={String.raw`1^2 + 2^2 + \dots + n^2 = \frac{n(n+1)(2n+1)}{6}`} x={X} y={240} size={40} opacity={s2 * prog(t, T.pyr, 0.6)} />
      <Tex tex={String.raw`n = 4\colon\; \frac{4 \cdot 5 \cdot 9}{6} = 30`} x={X} y={340} size={38} opacity={s2 * life(t, T.formel + 1.0, T.rechnung, 0.6, 0.4)} />
      <Tex tex={String.raw`\cS{\frac{n(n+1)(2n+1)}{6}} + \cL{(n+1)^2}`} x={X} y={370} size={40} opacity={s2 * prog(t, T.rechnung, 0.6)} />
      <Tex tex={String.raw`= \frac{(n+1)\,(2n^2 + 7n + 6)}{6}`} x={X} y={480} size={40} opacity={s2 * prog(t, T.uebrig, 0.6)} />
      <Lead x={X} y={570} size={34} width={760} p={s2 * prog(t, T.statt, 0.6)} color={TEXT.secondary}>
        Nicht zerlegen, sondern das Ziel ausmultiplizieren:
      </Lead>
      <Tex tex={String.raw`\cY{(n+2)(2n+3)} = 2n^2 + 7n + 6\;\; \cM{\checkmark}`} x={X} y={690} size={40} opacity={s2 * prog(t, T.statt + 2.4, 0.6)} />

      <Tex tex={String.raw`7^n - 1 \text{ ist durch } 6 \text{ teilbar}`} x={X} y={240} size={42} opacity={s3 * prog(t, T.beh, 0.6)} />
      <Tex tex={String.raw`7^2 - 1 = 7 \cdot \cS{(7 - 1)} + \cL{6} = 48`} x={X} y={380} size={40} opacity={s3 * prog(t, T.sechs, 0.6)} />
      <Lead x={X} y={450} size={34} width={760} p={s3 * prog(t, T.jede, 0.6)} color={TEXT.secondary}>
        Sieben Reihen, jede ohne ihren letzten Punkt: siebenmal der alte Fall.
      </Lead>
      <Tex tex={String.raw`7^{n+1} - 1 = 7 \cdot \cS{(7^n - 1)} + \cL{6}`} x={X} y={640} size={44} opacity={s3 * prog(t, T.allg, 0.6)} />

      <Takeaway x={X} y={360} width={760} size={42} p={clamp((t - T.rezept) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Alten Fall finden. Voraussetzung einsetzen. <Marker p={prog(t, T.rezept + 2.6, 0.7)}>Rest erledigen.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C3} step={60} kicker="Vollständige Induktion · Kapitel 3" title="Der alte Fall im neuen" size={110} lead={<>Ein Rezept für <Marker p={prog(t, T.mark, 0.7)}>jeden Induktionsschritt.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C3} step={60} title="Summen und Teilbarkeit" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.winkel} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.binom} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.oben + 0.2} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.naechste + 0.6} src="sfx/swell.wav" vol={0.07} />
      <Sfx at={T.schicht + 1.2} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.statt + 2.4} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.weg + 0.4} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.sechs + 1.2} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
