// MG-V5 „Streifen im Gitter“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {MATH, SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {useCanvasFonts} from '../img/useCanvasFonts';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import './math';
import {drawScene, OX, OY} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIMG5: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.rel, T.drei, 0.6, 0.5);
  const s2 = life(t, T.drei, T.spalte, 0.6, 0.5);
  const s3 = life(t, T.spalte, T.gegen, 0.6, 0.5);
  const s4 = life(t, T.gegen, T.wickeln, 0.6, 0.5);
  const s5 = life(t, T.wickeln, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[OX, OY]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Relationen</Kicker>
      <Kicker x={X} y={110} p={s2}>Kongruenz modulo 3</Kicker>
      <Kicker x={X} y={110} p={s3}>Äquivalenzklassen</Kicker>
      <Kicker x={X} y={110} p={s4}>Gegenbeispiel</Kicker>
      <Kicker x={X} y={110} p={s5}>Drei neue Objekte</Kicker>

      <Lead x={X} y={210} size={40} width={740} p={s1 * prog(t, T.rel, 0.6)}>
        Welche Elemente stehen <Marker p={prog(t, T.rel + 1.6, 0.6)}>in Beziehung?</Marker>
      </Lead>
      <Tex tex={String.raw`R \subseteq A \times A`} x={X} y={360} size={58} opacity={s1 * prog(t, T.punkte, 0.6)} />
      <Lead x={X} y={420} size={36} width={740} p={s1 * prog(t, T.punkte + 2.0, 0.6)} color={TEXT.secondary}>
        Eine Punktmenge im Gitter. Eine Spalte darf beliebig viele Punkte haben.
      </Lead>
      <Tex tex={String.raw`\cL{a = b}\text{: die Diagonale}`} x={X} y={600} size={44} opacity={s1 * prog(t, T.gleich, 0.6)} />
      <Tex tex={String.raw`\cL{a \le b}\text{: auf und über der Diagonalen}`} x={X} y={690} size={44} opacity={s1 * prog(t, T.kleiner, 0.6)} />

      <Tex tex={String.raw`a \sim b \iff 3 \mid a - b`} x={X} y={240} size={56} opacity={s2 * prog(t, T.drei, 0.6)} />
      <Lead x={X} y={300} size={36} width={740} p={s2 * prog(t, T.streifen, 0.6)} color={TEXT.secondary}>
        Streifen parallel zur Diagonalen, im Abstand 3.
      </Lead>
      <Lead x={X} y={420} size={36} width={760} p={s2 * prog(t, T.reflexiv, 0.6)}>
        <Marker p={prog(t, T.reflexiv + 0.6, 0.6)}>reflexiv:</Marker> die ganze Diagonale gehört dazu
      </Lead>
      <Lead x={X} y={500} size={36} width={760} p={s2 * prog(t, T.symm, 0.6)}>
        <Marker p={prog(t, T.symm + 0.6, 0.6)}>symmetrisch:</Marker> spiegelbildlich zur Diagonalen
      </Lead>
      <Lead x={X} y={580} size={36} width={760} p={s2 * prog(t, T.trans, 0.6)}>
        <Marker p={prog(t, T.trans + 0.6, 0.6)}>transitiv:</Marker> zwei Sprünge, auch direkt
      </Lead>
      <Tex tex={String.raw`\cM{-5 \sim -2},\ \ \cM{-2 \sim 4} \;\Rightarrow\; \cY{-5 \sim 4}`} x={X} y={690} size={40} opacity={s2 * prog(t, T.trans + 4.2, 0.6)} />
      <Lead x={X} y={780} size={40} width={760} p={s2 * prog(t, T.aequiv, 0.6)}>
        Alle drei: <Marker p={prog(t, T.aequiv + 1.0, 0.6)}>Äquivalenzrelation.</Marker>
      </Lead>

      <Tex tex={String.raw`\cS{[0] = \{\dots,\ -3,\ 0,\ 3,\ 6,\ \dots\}}`} x={X} y={250} size={46} opacity={s3 * prog(t, T.null, 0.6)} />
      <Tex tex={String.raw`\cS{[3] = [0]}`} x={X} y={340} size={46} opacity={s3 * prog(t, T.dreiS + 0.6, 0.6)} />
      <Tex tex={String.raw`\cM{[1] = \{\dots,\ -2,\ 1,\ 4,\ \dots\}}`} x={X} y={430} size={46} opacity={s3 * prog(t, T.nurdrei + 0.8, 0.6)} />
      <Tex tex={String.raw`\cL{[2] = \{\dots,\ -1,\ 2,\ 5,\ \dots\}}`} x={X} y={520} size={46} opacity={s3 * prog(t, T.nurdrei + 1.4, 0.6)} />
      <Lead x={X} y={610} size={40} width={760} p={s3 * prog(t, T.zerlegen, 0.6)}>
        Jede Zahl in genau einer Klasse: <Marker p={prog(t, T.zerlegen + 1.4, 0.6)}>ohne Lücke, ohne Überlappung.</Marker>
      </Lead>

      <Lead x={X} y={210} size={40} width={740} p={s4 * prog(t, T.gegen, 0.6)}>
        Wozu braucht man die <Marker p={prog(t, T.gegen + 1.4, 0.6)}>Transitivität?</Marker>
      </Lead>
      <Tex tex={String.raw`a \sim b \iff |a - b| \le 1`} x={X} y={360} size={52} opacity={s4 * prog(t, T.nachbar, 0.6)} />
      <Tex tex={String.raw`\cM{0 \sim 1},\ \ \cM{1 \sim 2},\ \ \text{aber}\ \ \cK{0 \not\sim 2}`} x={X} y={460} size={44} opacity={s4 * prog(t, T.nulleins + 3.0, 0.6)} />
      <Lead x={X} y={520} size={36} width={740} p={s4 * prog(t, T.nulleins + 4.0, 0.6)} color={TEXT.secondary}>
        Reflexiv und symmetrisch, aber nicht transitiv.
      </Lead>
      <Lead x={X} y={640} size={40} width={760} p={s4 * prog(t, T.ueber, 0.6)} color={MATH.coral.base}>
        Die Gruppen überlappen: keine Zerlegung.
      </Lead>

      <Lead x={X} y={210} size={38} width={740} p={s5 * prog(t, T.wickeln, 0.6)}>
        Die Zahlengerade auf einen Kreis mit Umfang 3 gewickelt.
      </Lead>
      <Tex tex={String.raw`\mathbb{Z}/3\mathbb{Z} = \{\cS{[0]},\ \cM{[1]},\ \cL{[2]}\}`} x={X} y={390} size={52} opacity={s5 * prog(t, T.objekte, 0.6)} />
      <Takeaway x={X} y={500} width={740} size={42} p={clamp((t - T.objekte - 1.4) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Eine Äquivalenzrelation <Marker p={prog(t, T.objekte + 2.6, 0.7)}>zerlegt</Marker> die Menge in Klassen.
      </Takeaway>

      <TitleLayer t={t} T={T} origin={[OX, OY]} step={58} kicker="Mengen und Abbildungen · Kapitel 8" title="Streifen im Gitter" size={120} lead={<>Äquivalenzrelationen <Marker p={prog(t, T.mark, 0.7)}>im Bild.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[OX, OY]} step={58} title="Klassen und Zerlegungen" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.drei + 1.0} src="sfx/rise.wav" vol={0.08} />
      <Sfx at={T.trans + 4.2} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.nurdrei + 0.4} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.nulleins + 3.4} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.punkt} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
