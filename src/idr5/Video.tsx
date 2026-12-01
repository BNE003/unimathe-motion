// DR-V5 „Die Tangente als Werkzeug“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
export const VideoIDR5: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.unter, T.zweite, 0.6, 0.5);
  const s2 = life(t, T.zweite, T.dritte, 0.6, 0.5);
  const s3 = life(t, T.dritte, T.gilt, 0.6, 0.5);
  const s4 = life(t, T.gilt, OUTRO, 0.6, 0.4);
  const f4 = 1 - prog(t, T.schluss - 0.4, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 540]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Werkzeug 1: Näherung</Kicker>
      <Kicker x={X} y={110} p={s2}>Werkzeug 2: Nullstellen</Kicker>
      <Kicker x={X} y={110} p={s3}>Werkzeug 3: Grenzwerte</Kicker>
      <Kicker x={X} y={110} p={s4}>Nur bei 0/0</Kicker>

      <Tex tex={String.raw`f(x) \approx f(x_0) + \cL{f'(x_0)}\,(x - x_0)`} x={X} y={250} size={36} opacity={s1 * prog(t, T.tang, 0.6)} />
      <Tex tex={String.raw`\sqrt{4{,}1} \approx 2 + \tfrac14 \cdot 0{,}1 = \cY{2{,}025}`} x={X} y={360} size={40} opacity={s1 * prog(t, T.geht, 0.6)} />
      <Lead x={X} y={470} size={32} width={600} p={s1 * prog(t, T.naeh, 0.6)} color={TEXT.secondary}>
        Wahr: 2,02485. Nur 0,00015 daneben.
      </Lead>

      <Tex tex={String.raw`x_{n+1} = x_n - \frac{f(x_n)}{\cL{f'(x_n)}}`} x={X} y={260} size={42} opacity={s2 * prog(t, T.newton, 0.6)} />
      <Lead x={X} y={380} size={34} width={600} p={s2 * prog(t, T.heron, 0.6)}>
        Für x² − 2 ist das <Marker p={prog(t, T.heron + 1.0, 0.6)}>das Heron-Verfahren.</Marker>
      </Lead>
      <Lead x={X} y={490} size={32} width={600} p={s2 * prog(t, T.zahl, 0.6)} color={TEXT.secondary}>
        Die richtigen Stellen verdoppeln sich ungefähr mit jedem Schritt.
      </Lead>

      <Lead x={X} y={240} size={32} width={600} p={s3 * prog(t, T.lupe2, 0.6)} color={TEXT.secondary}>
        Unter der Lupe: zwei Geraden durch denselben Punkt auf der Achse.
      </Lead>
      <Tex tex={String.raw`\lim \frac{f}{g} = \lim \frac{\cS{f'}}{\cL{g'}} \quad \text{bei } \tfrac00`} x={X} y={370} size={38} opacity={s3 * prog(t, T.regel, 0.6)} />
      <Tex tex={String.raw`\frac{\sin x}{x} \;\to\; \frac{\cos 0}{1} = \cY{1}`} x={X} y={480} size={40} opacity={s3 * prog(t, T.sinus, 0.6)} />

      <Tex tex={String.raw`\frac{x + 1}{x + 2}\Big|_{x = 0} = \cY{\tfrac12}`} x={X} y={250} size={42} opacity={s4 * prog(t, T.beiX, 0.6) * f4} />
      <Tex tex={String.raw`\frac{(x + 1)'}{(x + 2)'} = \cK{1}`} x={X} y={370} size={42} opacity={s4 * prog(t, T.trotz, 0.6) * f4} />
      <Lead x={X} y={480} size={34} width={600} p={s4 * prog(t, T.falsch, 0.6) * f4}>
        Falsch: <Marker p={prog(t, T.falsch + 1.0, 0.6)}>Erst prüfen, ob 0/0 dasteht.</Marker>
      </Lead>
      <Takeaway x={X} y={340} width={620} size={34} p={clamp((t - T.schluss) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Näherung, Nullstelle, Grenzwert: <Marker p={prog(t, T.schluss + 2.2, 0.7)}>Alle drei ersetzen die Kurve durch ihre Tangente.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Differentialrechnung · Kapitel 6" title="Die Tangente als Werkzeug" size={104} lead={<>Näherung, Newton <Marker p={prog(t, T.mark, 0.7)}>und L'Hospital.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Anwendungen" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.naeh} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.heron + 0.4} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.lupe2 + 0.3} src="sfx/whoosh.wav" vol={0.06} />
      <Sfx at={T.trotz + 1.4} src="sfx/buzz.wav" vol={0.05} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
