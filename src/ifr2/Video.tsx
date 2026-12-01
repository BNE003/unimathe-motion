// FR-V2 „Unendlich gegen unendlich“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIFR2: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.drei, T.imErsten, 0.6, 0.5);
  const s2 = life(t, T.imErsten, T.minus, 0.6, 0.5);
  const s3 = life(t, T.minus, T.dritte3, 0.6, 0.5);
  const s4 = life(t, T.dritte3, OUTRO, 0.6, 0.4);
  const f4 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1330, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Drei Wettkämpfe</Kicker>
      <Kicker x={X} y={110} p={s2}>Der stärkste Term gewinnt</Kicker>
      <Kicker x={X} y={110} p={s3}>Unendlich minus unendlich</Kicker>
      <Kicker x={X} y={110} p={s4}>Eins hoch unendlich</Kicker>

      <Lead x={X} y={220} size={34} width={560} p={s1 * prog(t, T.drei, 0.6)}>
        In jedem Bruch wachsen Zähler und Nenner über alle Grenzen.
      </Lead>
      <Lead x={X} y={400} size={36} width={560} p={s1 * prog(t, T.keine, 0.6)}>
        ∞/∞ ist keine Zahl, sondern ein <Marker p={prog(t, T.keine + 1.0, 0.6)}>Wettkampf.</Marker>
      </Lead>

      <Lead x={X} y={220} size={34} width={560} p={s2 * prog(t, T.stoeren, 0.6)} color={TEXT.secondary}>
        Für großes n werden 2n und 5 zu winzigen Splittern neben n².
      </Lead>
      <Tex tex={String.raw`\frac{3n^2 + 2n}{n^2 - 5} = \frac{3 + \cS{\frac{2}{n}}}{1 - \cS{\frac{5}{n^2}}} \;\to\; \cY{3}`} x={X} y={390} size={40} opacity={s2 * prog(t, T.darum, 0.6)} />
      <Lead x={X} y={520} size={34} width={560} p={s2 * prog(t, T.darum + 1.6, 0.6)}>
        Durch n² teilen heißt: in <Marker p={prog(t, T.darum + 2.6, 0.6)}>Einheiten von n²</Marker> messen.
      </Lead>

      <Tex tex={String.raw`\sqrt{n+1} - \sqrt{n}\;\; = \;\;?`} x={X} y={240} size={42} opacity={s3 * prog(t, T.wurzel, 0.6)} />
      <Lead x={X} y={340} size={34} width={560} p={s3 * prog(t, T.genau, 0.6)}>
        Die Differenz ist die <Marker p={prog(t, T.genau + 1.0, 0.6)}>Breite des Streifens</Marker> mit Fläche 1.
      </Lead>
      <Tex tex={String.raw`\sqrt{n+1} - \sqrt{n} = \frac{1}{\sqrt{n+1} + \sqrt{n}} \;\to\; \cY{0}`} x={X} y={500} size={38} opacity={s3 * prog(t, T.rech, 0.6)} />

      <Tex tex={String.raw`\left(1 + \tfrac{1}{n}\right)^{n}`} x={X} y={240} size={48} opacity={s4 * prog(t, T.dritte3, 0.6) * f4} />
      <Lead x={X} y={340} size={32} width={560} p={s4 * prog(t, T.euro, 0.6) * f4} color={TEXT.secondary}>
        1 Euro, 100 % Zinsen im Jahr, aufgeteilt auf n Zinstermine.
      </Lead>
      <Tex tex={String.raw`\left(1 + \tfrac{1}{n}\right)^{n} \;\to\; \cY{e} \approx 2{,}718`} x={X} y={470} size={42} opacity={s4 * prog(t, T.euler, 0.6) * f4} />
      <Takeaway x={X} y={360} width={600} size={36} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        ∞/∞, ∞ − ∞ und 1^∞ sind keine Zahlen, sondern Wettkämpfe. Wer gewinnt, <Marker p={prog(t, T.schluss + 4.2, 0.7)}>zeigt erst das Umformen.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C2} step={60} kicker="Folgen und Reihen · Kapitel 3" title="Unendlich gegen unendlich" size={104} lead={<>Wer gewinnt, wenn <Marker p={prog(t, T.mark, 0.7)}>beide wachsen?</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C2} step={60} title="Grenzwerte berechnen" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.erster} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.zweiter} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.dritter} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.bruch} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.laenge + 1.2} src="sfx/whoosh.wav" vol={0.06} />
      <Sfx at={T.euler} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
