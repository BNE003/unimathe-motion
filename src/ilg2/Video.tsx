// LG-V2 „Wer bricht das Versprechen?“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import './math';
import {C2, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoILG2: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.satz, T.einzige, 0.6, 0.5);
  const s2 = life(t, T.einzige, T.menge, 0.6, 0.5);
  const s3 = life(t, T.menge, T.ablesen, 0.6, 0.5);
  const s4 = life(t, T.ablesen, T.vern, 0.6, 0.5);
  const s5 = life(t, T.vern, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 620]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Ein wahrer Satz</Kicker>
      <Kicker x={X} y={110} p={s2}>Wer kann ihn brechen?</Kicker>
      <Kicker x={X} y={110} p={s3}>Implikation im Mengenbild</Kicker>
      <Kicker x={X} y={110} p={s4}>Alles am selben Bild</Kicker>
      <Kicker x={X} y={110} p={s5}>Verneinung</Kicker>

      <Tex tex={String.raw`\cS{A}\colon\ n \text{ durch } 4 \text{ teilbar}`} x={X} y={250} size={46} opacity={s1 * prog(t, T.satz, 0.6)} />
      <Tex tex={String.raw`\cL{B}\colon\ n \text{ gerade}`} x={X} y={330} size={46} opacity={s1 * prog(t, T.satz + 0.6, 0.6)} />
      <Tex tex={String.raw`A \Rightarrow B`} x={X} y={450} size={60} opacity={s1 * prog(t, T.wahr, 0.6)} />
      <Lead x={X} y={500} size={36} width={720} p={s1 * prog(t, T.wahr + 0.6, 0.6)} color={TEXT.secondary}>
        Wahr für jede ganze Zahl.
      </Lead>
      <Lead x={X} y={640} size={38} width={720} p={s1 * prog(t, T.leer, 0.6)}>
        Die Zeile <Marker p={prog(t, T.leer + 0.6, 0.6)}>w f bleibt leer.</Marker>
      </Lead>

      <Lead x={X} y={210} size={40} width={720} p={s2 * prog(t, T.einzige, 0.6)}>
        Nur die Zeile <Marker p={prog(t, T.einzige + 1.0, 0.6)}>A wahr, B falsch</Marker> könnte den Satz brechen.
      </Lead>
      <Lead x={X} y={380} size={36} width={720} p={s2 * prog(t, T.verspricht, 0.6)} color={TEXT.secondary}>
        Über Zahlen außerhalb von A verspricht der Satz nichts.
      </Lead>
      <Lead x={X} y={510} size={38} width={720} p={s2 * prog(t, T.wuerden, 0.6)} color={MATH.coral.base}>
        Wäre 6 ein Fall von „falsch“, wäre der wahre Satz falsch.
      </Lead>
      <Tex tex={String.raw`A \Rightarrow B \text{ ist falsch nur bei } \cS{A}\ \text{wahr},\ \cL{B}\ \text{falsch}`} x={X} y={720} size={36} opacity={s2 * prog(t, T.darum + 1.2, 0.6)} />

      <Lead x={X} y={210} size={40} width={720} p={s3 * prog(t, T.menge, 0.6)}>
        Das Feld <Marker p={prog(t, T.menge + 1.4, 0.6)}>A ohne B</Marker> ist leer.
      </Lead>
      <Tex tex={String.raw`A \Rightarrow B \quad\leftrightarrow\quad \cS{A} \subseteq \cL{B}`} x={X} y={420} size={54} opacity={s3 * prog(t, T.teil, 0.6)} />
      <Lead x={X} y={470} size={34} width={720} p={s3 * prog(t, T.teil + 0.8, 0.6)} color={TEXT.secondary}>
        für die Wahrheitsmengen
      </Lead>

      <Tex tex={String.raw`\cM{\neg B \Rightarrow \neg A}`} x={X} y={250} size={50} opacity={s4 * prog(t, T.kontra, 0.6)} />
      <Lead x={X + 290} y={226} size={32} width={430} p={s4 * prog(t, T.kontra + 0.6, 0.6)} color={TEXT.secondary}>
        Kontraposition: gleichwertig
      </Lead>
      <Tex tex={String.raw`\cK{B \not\Rightarrow A}`} x={X} y={350} size={50} opacity={s4 * prog(t, T.sechsW, 0.6)} />
      <Lead x={X + 290} y={326} size={32} width={430} p={s4 * prog(t, T.sechsW + 0.6, 0.6)} color={TEXT.secondary}>
        Umkehrung: 6 widerlegt sie
      </Lead>
      <Lead x={X} y={430} size={36} width={720} p={s4 * prog(t, T.hinr, 0.6)}>
        <Marker p={prog(t, T.hinr + 1.2, 0.6)}>A ist hinreichend</Marker> für B, <Marker p={prog(t, T.notw + 0.6, 0.6)}>B ist notwendig</Marker> für A.
      </Lead>
      <Tex tex={String.raw`A \Leftrightarrow B\colon\ \text{beide Richtungen}`} x={X} y={640} size={44} opacity={s4 * prog(t, T.liegen + 0.6, 0.6)} />
      <Lead x={X} y={690} size={34} width={720} p={s4 * prog(t, T.aequi, 0.6)} color={TEXT.secondary}>
        Beide Kreise decken sich.
      </Lead>

      <Tex tex={String.raw`\neg(A \Rightarrow B) \;\equiv\; \cK{A \land \neg B}`} x={X} y={250} size={52} opacity={s5 * prog(t, T.bewohner, 0.6)} />
      <Lead x={X} y={310} size={36} width={720} p={s5 * prog(t, T.bewohner + 1.8, 0.6)} color={TEXT.secondary}>
        „prim ⇒ ungerade“ ist falsch: Die 2 wohnt im Feld A ohne B.
      </Lead>
      <Takeaway x={X} y={540} width={720} size={40} p={clamp((t - T.keine) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Implikation heißt: <Marker p={prog(t, T.keine + 1.6, 0.7)}>Das Feld A ohne B ist leer.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C2} step={60} kicker="Logik · Kapitel 3" title="Wer bricht das Versprechen?" size={104} lead={<>Warum die Tafel der Implikation <Marker p={prog(t, T.mark, 0.7)}>so sein muss.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C2} step={60} title="Implikation und Äquivalenz" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.leer} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.wuerden + 0.5} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.darum + 1.0} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.kreis + 1.2} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.sechsW} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.bewohner + 2.4} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
