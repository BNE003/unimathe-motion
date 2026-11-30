// IN-V5 „Wo die Kette reißt“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
import {C5, drawScene} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
export const VideoIIN5: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.beruehmt, T.pruefen, 0.6, 0.5);
  const s2 = life(t, T.pruefen, T.manchmal, 0.6, 0.5);
  const s3 = life(t, T.manchmal, T.fragen, 0.6, 0.5);
  const s4 = life(t, T.fragen, OUTRO, 0.6, 0.4);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1400, 580]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Ein berühmter Fehlbeweis</Kicker>
      <Kicker x={X} y={110} p={s2}>Der kleinste Fall</Kicker>
      <Kicker x={X} y={110} p={s3}>Starke Induktion</Kicker>
      <Kicker x={X} y={110} p={s4}>Kontrollfragen</Kicker>

      <Lead x={X} y={210} size={40} width={760} p={s1 * prog(t, T.beruehmt, 0.6)}>
        „Alle Pferde haben dieselbe Farbe.“
      </Lead>
      <Tex tex={String.raw`A(n)\colon \text{ je } n \text{ Pferde sind gleichfarbig}`} x={X} y={400} size={38} opacity={s1 * prog(t, T.genauer, 0.6)} />
      <Lead x={X} y={480} size={34} width={760} p={s1 * prog(t, T.anfang, 0.6)} color={TEXT.secondary}>
        Anfang: ein Pferd, eine Farbe.
      </Lead>
      <Lead x={X} y={540} size={34} width={760} p={s1 * prog(t, T.schritt, 0.6)} color={TEXT.secondary}>
        Schritt: zwei Gruppen aus n Pferden, die sich überlappen.
      </Lead>

      <Lead x={X} y={210} size={40} width={760} p={s2 * prog(t, T.pruefen, 0.6)}>
        Den Schritt beim <Marker p={prog(t, T.pruefen + 1.4, 0.6)}>kleinsten n</Marker> prüfen: von 1 zu 2.
      </Lead>
      <Lead x={X} y={400} size={34} width={760} p={s2 * prog(t, T.leer, 0.6)} color={TEXT.secondary}>
        Jede Gruppe ist einfarbig, aber die Mitte ist leer.
      </Lead>
      <Tex tex={String.raw`\cK{A(1) \Rightarrow A(2) \text{ ist falsch}}`} x={X} y={540} size={42} opacity={s2 * prog(t, T.pfeil + 1.0, 0.6)} />
      <Lead x={X} y={620} size={34} width={760} p={s2 * prog(t, T.reisst, 0.6)} color={TEXT.secondary}>
        Der Schritt gilt erst ab n = 2. Die Kette reißt direkt nach der ersten Karte.
      </Lead>

      <Lead x={X} y={210} size={40} width={760} p={s3 * prog(t, T.manchmal, 0.6)}>
        Manchmal hilft der direkte Vorgänger nicht.
      </Lead>
      <Lead x={X} y={380} size={34} width={760} p={s3 * prog(t, T.prod, 0.6)} color={TEXT.secondary}>
        Jede Zahl ab 2 ist ein Produkt von Primzahlen.
      </Lead>
      <Tex tex={String.raw`12 = \cS{3} \cdot \cL{4}`} x={X} y={520} size={46} opacity={s3 * prog(t, T.zwoelf, 0.6)} />
      <Lead x={X} y={610} size={34} width={760} p={s3 * prog(t, T.stark, 0.6)}>
        Der Schritt darf auf <Marker p={prog(t, T.stark + 1.6, 0.6)}>alle früheren Karten</Marker> zurückgreifen.
      </Lead>

      <Lead x={X} y={210} size={40} width={760} p={s4 * prog(t, T.fragen, 0.6)}>
        Drei Fragen an jeden Induktionsbeweis.
      </Lead>
      <Takeaway x={X} y={400} width={760} size={40} p={clamp((t - T.q3 - 1.6) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Anfang prüfen. Jeden Pfeil prüfen, <Marker p={prog(t, T.q3 + 3.0, 0.7)}>auch den ersten.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C5} step={60} kicker="Vollständige Induktion · Kapitel 6" title="Wo die Kette reißt" size={116} lead={<>Fehler finden und <Marker p={prog(t, T.mark, 0.7)}>stärker schließen.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C5} step={60} title="Fehler und Varianten" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.ohneL + 0.6} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.ohneE + 0.6} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.natuerlich} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.leer + 0.6} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.pfeil + 1.2} src="sfx/accent_small.wav" vol={0.12} />
      <Sfx at={T.also} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.q1 + 1.0} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.q2 + 1.0} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.q3 + 1.0} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
