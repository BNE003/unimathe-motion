// IN-V4 „Wer schneller wächst“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C4, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIIN4: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.bei, T.wie, 0.6, 0.5);
  const s2 = life(t, T.wie, T.kette, 0.6, 0.5);
  const s3 = life(t, T.kette, T.bern, 0.6, 0.5);
  const s4 = life(t, T.bern, T.ketteA, 0.6, 0.5);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1400, 580]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Ausprobieren</Kicker>
      <Kicker x={X} y={110} p={s2}>Was dazukommt</Kicker>
      <Kicker x={X} y={110} p={s3}>Die Kette</Kicker>
      <Kicker x={X} y={110} p={s4}>Bernoulli</Kicker>

      <Lead x={X} y={210} size={40} width={760} p={s1 * prog(t, T.bei, 0.6)}>
        Bei Ungleichungen ist der Schritt eine Abschätzung.
      </Lead>
      <Tex tex={String.raw`2^n > n^2\ ?`} x={X} y={420} size={52} opacity={s1 * prog(t, T.beh, 0.6)} />
      <Lead x={X} y={500} size={36} width={760} p={s1 * prog(t, T.drei, 0.6)} color={TEXT.secondary}>
        Bei 2 und 4 Gleichstand, bei 3 liegt n² vorn.
      </Lead>
      <Lead x={X} y={600} size={38} width={760} p={s1 * prog(t, T.gilt, 0.6)}>
        Die Aussage gilt erst <Marker p={prog(t, T.gilt + 1.0, 0.6)}>ab n = 5.</Marker>
      </Lead>

      <Lead x={X} y={210} size={40} width={760} p={s2 * prog(t, T.wie, 0.6)}>
        Wer vorn liegt und mindestens so viel dazugewinnt, <Marker p={prog(t, T.wer + 1.6, 0.6)}>bleibt vorn.</Marker>
      </Lead>
      <Tex tex={String.raw`\text{links: } 2^n \to 2^{n+1},\ \ \text{Zuwachs } \cS{2^n}`} x={X} y={420} size={38} opacity={s2 * prog(t, T.links, 0.6)} />
      <Tex tex={String.raw`\text{rechts: } n^2 \to (n+1)^2,\ \ \text{Zuwachs } \cM{2n + 1}`} x={X} y={500} size={38} opacity={s2 * prog(t, T.rechts, 0.6)} />
      <Tex tex={String.raw`\cS{2^n} \overset{\text{IV}}{>} n^2 \overset{?}{\ge} \cM{2n+1}`} x={X} y={620} size={44} opacity={s2 * prog(t, T.linksK, 0.6)} />
      <Lead x={X} y={700} size={36} width={760} p={s2 * prog(t, T.stimmt, 0.6)} color={TEXT.secondary}>
        n² ≥ 2n + 1 gilt für n ≥ 3.
      </Lead>

      <Lead x={X} y={210} size={40} width={760} p={s3 * prog(t, T.kette, 0.6)}>
        Der Schritt als Kette von Abschätzungen:
      </Lead>
      <Lead x={X} y={420} size={34} width={760} p={s3 * prog(t, T.nachV, 0.6)} color={TEXT.secondary}>
        IV: 2ⁿ &gt; n², mal 2.
      </Lead>
      <Lead x={X} y={480} size={34} width={760} p={s3 * prog(t, T.mind, 0.6)} color={TEXT.secondary}>
        (*): n² ≥ 2n + 1, gilt ab n = 3.
      </Lead>
      <Lead x={X} y={600} size={38} width={760} p={s3 * prog(t, T.uebr, 0.6)}>
        Schritt ab 3, aber <Marker p={prog(t, T.uebr + 2.0, 0.6)}>Anfang erst bei 5.</Marker>
      </Lead>
      <Tex tex={String.raw`2^{n+1} = 2 \cdot 2^n \;\overset{\text{IV}}{>}\; 2n^2`} x={1000} y={320} size={42} opacity={s3 * prog(t, T.kette + 0.6, 0.6)} />
      <Tex tex={String.raw`= n^2 + n^2 \;\overset{(*)}{\ge}\; n^2 + 2n + 1 = \cY{(n+1)^2}`} x={1000} y={430} size={42} opacity={s3 * prog(t, T.mind, 0.6)} />

      <Tex tex={String.raw`(1 + x)^n \ge 1 + nx \quad \text{für } x \ge -1`} x={X} y={230} size={40} opacity={s4 * prog(t, T.bern, 0.6)} />
      <Tex tex={String.raw`(1+x)^{n+1} = (1+x)^n \cdot \cY{(1+x)}`} x={X} y={360} size={36} opacity={s4 * prog(t, T.mult, 0.6)} />
      <Tex tex={String.raw`\overset{\text{IV}}{\ge}\; (1 + nx)\cdot\cY{(1+x)} \quad \text{nur wenn } \cY{1 + x \ge 0}`} x={X} y={440} size={36} opacity={s4 * prog(t, T.erlaubt, 0.6)} />
      <Tex tex={String.raw`= 1 + (n+1)x + \cS{nx^2}`} x={X} y={530} size={36} opacity={s4 * prog(t, T.ausm, 0.6)} />
      <Tex tex={String.raw`\ge 1 + (n+1)x \qquad \cS{nx^2 \ge 0}`} x={X} y={610} size={36} opacity={s4 * prog(t, T.letzte, 0.6)} />
      <Tex tex={String.raw`\cK{n = 3,\ x = -4\colon\ -27 < -11}`} x={X} y={720} size={38} opacity={s4 * prog(t, T.fuer3, 0.6)} />

      <Takeaway x={X} y={360} width={760} size={42} p={clamp((t - T.ketteA) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Eine Kette von Abschätzungen. <Marker p={prog(t, T.ketteA + 2.0, 0.7)}>Jede braucht ihren Grund.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C4} step={60} kicker="Vollständige Induktion · Kapitel 4" title="Wer schneller wächst" size={110} lead={<>Ungleichungen <Marker p={prog(t, T.mark, 0.7)}>Schritt für Schritt abschätzen.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C4} step={60} title="Ungleichungen" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.drei} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.gilt + 0.6} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.links + 0.4} src="sfx/rise.wav" vol={0.07} />
      <Sfx at={T.rechts + 1.0} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.quad + 1.2} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.uebr + 2.0} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.fuer3 + 1.6} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
