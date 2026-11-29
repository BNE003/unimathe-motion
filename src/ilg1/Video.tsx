// LG-V1 „Vier Felder“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C1, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoILG1: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.aussage, T.zweite, 0.6, 0.5);
  const s2 = life(t, T.zweite, T.faerben, 0.6, 0.5);
  const s2a = life(t, T.zweite, T.zeilen, 0.6, 0.5);
  const s3 = life(t, T.faerben, T.morgan, 0.6, 0.5);
  const s4 = life(t, T.morgan, T.drei, 0.6, 0.5);
  const s5 = life(t, T.drei, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 600]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Aussageform</Kicker>
      <Kicker x={X} y={110} p={s2}>Vier Felder, vier Zeilen</Kicker>
      <Kicker x={X} y={110} p={s3}>Logik ist Färben</Kicker>
      <Kicker x={X} y={110} p={s4}>De Morgan</Kicker>
      <Kicker x={X} y={110} p={s5}>Drei Aussagen</Kicker>

      <Lead x={X} y={210} size={40} width={720} p={s1 * prog(t, T.aussage, 0.6)}>
        Eine Aussage ist <Marker p={prog(t, T.aussage + 1.0, 0.6)}>wahr oder falsch.</Marker>
      </Lead>
      <Tex tex={String.raw`\cS{A(n)}\colon\ n \text{ ist gerade}`} x={X} y={380} size={52} opacity={s1 * prog(t, T.satz, 0.6)} />
      <Lead x={X} y={440} size={36} width={720} p={s1 * prog(t, T.form, 0.6)} color={TEXT.secondary}>
        Hängt von n ab: eine Aussageform.
      </Lead>
      <Tex tex={String.raw`\{\, n \mid A(n) \,\} = \cS{\{2,\ 4,\ 6,\ 8,\ 10,\ 12\}}`} x={X} y={640} size={42} opacity={s1 * prog(t, T.erste, 0.6)} />
      <Lead x={X} y={700} size={36} width={720} p={s1 * prog(t, T.erste + 0.8, 0.6)}>
        Die <Marker p={prog(t, T.erste + 1.4, 0.6)}>Wahrheitsmenge.</Marker>
      </Lead>

      <Tex tex={String.raw`\cL{B(n)}\colon\ n \text{ ist durch } 3 \text{ teilbar}`} x={X} y={260} size={46} opacity={s2a * prog(t, T.zweite, 0.6)} />
      <Lead x={X} y={330} size={40} width={720} p={s2a * prog(t, T.vier, 0.6)}>
        Zwei Aussageformen: <Marker p={prog(t, T.vier + 0.8, 0.6)}>vier Felder.</Marker>
      </Lead>
      <Lead x={X} y={660} size={38} width={720} p={s2 * prog(t, T.zeilen + 0.6, 0.6)}>
        Jedes Feld ist <Marker p={prog(t, T.zeilen + 1.6, 0.6)}>eine Zeile der Tafel.</Marker>
      </Lead>

      <Tex tex={String.raw`\neg A \;\leftrightarrow\; \text{außerhalb von } A`} x={X} y={680} size={40} opacity={s3 * prog(t, T.nicht + 0.4, 0.6)} />
      <Tex tex={String.raw`A \land B \;\leftrightarrow\; A \cap B`} x={X} y={760} size={40} opacity={s3 * prog(t, T.und + 0.4, 0.6)} />
      <Tex tex={String.raw`A \lor B \;\leftrightarrow\; A \cup B`} x={X} y={840} size={40} opacity={s3 * prog(t, T.oder + 0.4, 0.6)} />
      <Lead x={X} y={880} size={34} width={720} p={s3 * prog(t, T.schliesst, 0.6)} color={TEXT.secondary}>
        Das Oder schließt „beide“ ein.
      </Lead>

      <Tex tex={String.raw`\neg(A \land B) \;\equiv\; \neg A \lor \neg B`} x={X} y={700} size={48} opacity={s4 * prog(t, T.gleich, 0.6)} />
      <Lead x={X} y={760} size={36} width={720} p={s4 * prog(t, T.gleich + 0.8, 0.6)} color={TEXT.secondary}>
        Gleiches Bild, <Marker p={prog(t, T.gleich + 1.4, 0.6)}>gleiche Aussage.</Marker>
      </Lead>

      <Tex tex={String.raw`2 \cdot 2 \cdot 2 = \cY{8} \text{ Zeilen}`} x={X} y={250} size={50} opacity={s5 * prog(t, T.drei + 1.0, 0.6)} />
      <Tex tex={String.raw`(\mathrm{w},\, \mathrm{f},\, \mathrm{w}) \;\leftrightarrow\; \cM{(1,\, 0,\, 1)}`} x={X} y={350} size={44} opacity={s5 * prog(t, T.wfw, 0.6)} />
      <Tex tex={String.raw`\cY{A \land (B \lor C)}\colon\ 3 \text{ Ecken}`} x={X} y={450} size={44} opacity={s5 * prog(t, T.formel + 0.4, 0.6)} />
      <Takeaway x={X} y={560} width={720} size={40} p={clamp((t - T.hochn) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Logik ist Färben von Feldern. <Marker p={prog(t, T.hochn + 1.4, 0.7)}>n Aussagen, 2ⁿ Zeilen.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C1} step={60} kicker="Logik · Kapitel 2" title="Vier Felder" size={130} lead={<>Die Wahrheitstafel <Marker p={prog(t, T.mark, 0.7)}>als Mengenbild.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C1} step={60} title="Nicht, und, oder" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.erste} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.vier + 0.2} src="sfx/rise.wav" vol={0.07} />
      <Sfx at={T.sechsB} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.gleich} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.ecke} src="sfx/swell.wav" vol={0.08} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
