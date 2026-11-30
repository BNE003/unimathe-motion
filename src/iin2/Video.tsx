// IN-V2 „Ein Schritt für jedes n“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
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
const B = String.raw`\cS{\boxed{n}}`;
export const VideoIIN2: React.FC = () => {
  useTexFonts();
  const fonts = useCanvasFonts();
  const draw = React.useCallback((ctx: CanvasRenderingContext2D, tt: number) => (fonts ? drawScene(ctx, tt) : undefined), [fonts]);
  const t = useT();
  const s1 = life(t, T.annahme, T.gauss, 0.6, 0.5);
  const s2 = life(t, T.gauss, T.ziel, 0.6, 0.5);
  const s3 = life(t, T.ziel, T.jetzt, 0.6, 0.5);
  const s4 = life(t, T.jetzt, T.wort, 0.6, 0.5);
  const s5 = life(t, T.wort, T.bewiesen, 0.6, 0.5);
  // Instanzen der Schablone
  const inst = (from: number, to: number) => s2 * life(t, from, to, 0.4, 0.3);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1400, 560]} />
      <Canvas3D t={t} draw={draw} />

      <Kicker x={X} y={110} p={s1}>Der Verdacht</Kicker>
      <Kicker x={X} y={110} p={s2}>Eine Schablone</Kicker>
      <Kicker x={X} y={110} p={s3}>Das Ziel zuerst</Kicker>
      <Kicker x={X} y={110} p={s4}>Der Schritt</Kicker>
      <Kicker x={X} y={110} p={s5}>Jedes Wort an seinem Platz</Kicker>

      <Lead x={X} y={210} size={40} width={760} p={s1 * prog(t, T.annahme, 0.6)}>
        Im Schritt setzen wir A(n) voraus und zeigen A(n + 1).
      </Lead>
      <Lead x={X} y={380} size={36} width={760} p={s1 * prog(t, T.setzen, 0.6)} color={TEXT.secondary}>
        Ist das nicht ein Zirkelschluss?
      </Lead>
      <Lead x={X} y={480} size={38} width={760} p={s1 * prog(t, T.nein, 0.6)}>
        Nein. Es kommt auf <Marker p={prog(t, T.nein + 1.4, 0.6)}>ein kleines Wort</Marker> an.
      </Lead>

      <Tex tex={String.raw`1 + 2 + \dots + n = \frac{n(n+1)}{2}`} x={X} y={250} size={44} opacity={s2 * prog(t, T.gauss, 0.6)} />
      <Lead x={X} y={360} size={36} width={760} p={s2 * prog(t, T.platzh, 0.6)}>
        Ein Beweis mit Platzhalter n liefert <Marker p={prog(t, T.platzh + 1.4, 0.6)}>alle Pfeile.</Marker>
      </Lead>
      <Tex tex={String.raw`\text{Voraussetzung: } A(n) \text{ für } \cM{\text{ein}} \text{ festes } n`} x={X} y={560} size={38} opacity={s2 * prog(t, T.fuerein, 0.6)} />
      <Tex tex={String.raw`\cK{\text{nicht für alle } n}`} x={X} y={630} size={38} opacity={s2 * prog(t, T.nichtalle, 0.6)} />
      <Lead x={X} y={700} size={36} width={760} p={s2 * prog(t, T.wenn, 0.6)} color={TEXT.secondary}>
        Sie ist das Wenn des Versprechens.
      </Lead>
      {/* Schablone und Instanzen */}
      <Tex tex={String.raw`\text{Wenn}\;\; 1 + 2 + \dots + ${B} = \frac{${B}\,(${B}+1)}{2}`} x={1000} y={292} size={32} opacity={s2 * prog(t, T.behauptet, 0.6)} />
      <Tex tex={String.raw`\text{dann}\;\; 1 + \dots + (${B}+1) = \frac{(${B}+1)(${B}+2)}{2}`} x={1000} y={370} size={32} opacity={s2 * prog(t, T.behauptet + 1.0, 0.6)} />
      <Tex tex={String.raw`\cY{n = 3}`} x={1000} y={505} size={28} opacity={inst(T.wenn3, T.vier)} />
      <Tex tex={String.raw`\text{Wenn}\; 1+2+3 = \cY{6},\;\; \text{dann}\; 1+2+3+4 = \cY{10}`} x={1000} y={575} size={34} opacity={inst(T.wenn3, T.vier)} />
      <Tex tex={String.raw`\cY{n = 4}`} x={1000} y={505} size={28} opacity={inst(T.vier, T.platzh)} />
      <Tex tex={String.raw`\text{Wenn}\; 1+\dots+4 = \cY{10},\;\; \text{dann}\; 1+\dots+5 = \cY{15}`} x={1000} y={575} size={34} opacity={inst(T.vier, T.platzh)} />
      <Tex tex={String.raw`\cY{n = 1,\ 2,\ 3,\ \dots}`} x={1000} y={505} size={28} opacity={inst(T.platzh, T.ziel + 1)} />
      <Tex tex={String.raw`\text{jede Zahl passt in die Schablone}`} x={1000} y={575} size={34} opacity={inst(T.platzh + 0.4, T.ziel + 1)} />

      <Lead x={X} y={210} size={40} width={760} p={s3 * prog(t, T.ziel, 0.6)}>
        Erst das Ziel hinschreiben: die <Marker p={prog(t, T.ziel + 2.0, 0.6)}>Induktionsbehauptung.</Marker>
      </Lead>
      <Lead x={X} y={420} size={36} width={760} p={s3 * prog(t, T.ersetzt, 0.6)} color={TEXT.secondary}>
        Jedes n durch (n + 1) ersetzen, mit Klammern.
      </Lead>
      <Tex tex={String.raw`A(n)\colon\; 1 + \dots + n = \frac{n\,(n+1)}{2}`} x={1000} y={290} size={42} opacity={s3 * prog(t, T.ziel + 1.0, 0.6)} />
      <Tex tex={String.raw`n \;\longrightarrow\; \cY{(n+1)}`} x={1000} y={395} size={38} opacity={s3 * prog(t, T.ersetzt, 0.6)} />
      <Tex tex={String.raw`A(n+1)\colon\; 1 + \dots + \cY{(n+1)} = \frac{\cY{(n+1)}\big(\cY{(n+1)}+1\big)}{2}`} x={1000} y={500} size={36} opacity={s3 * prog(t, T.ersetzt + 1.6, 0.6)} />
      <Tex tex={String.raw`= \frac{(n+1)(n+2)}{2}`} x={1440} y={610} size={40} opacity={s3 * prog(t, T.aus + 2.0, 0.6)} />
      <Tex tex={String.raw`n^2 \;\longrightarrow\; \cM{(n+1)^2}`} x={1000} y={760} size={40} opacity={s3 * prog(t, T.quadrat, 0.6)} />
      <Tex tex={String.raw`\cK{n + 1^2} \;\;\text{wäre falsch}`} x={1000} y={850} size={40} opacity={s3 * prog(t, T.quadrat + 2.0, 0.6)} />

      <Lead x={X} y={210} size={40} width={760} p={s4 * prog(t, T.jetzt, 0.6)}>
        Summe bis n + 1 = <span style={{color: MATH.sky.base}}>Treppe bis n</span> + <span style={{color: MATH.lavender.base}}>neue Spalte</span>
      </Lead>
      <Lead x={X} y={400} size={36} width={760} p={s4 * prog(t, T.steckt, 0.6)} color={TEXT.secondary}>
        In der alten Treppe steckt der alte Fall. Dort wird die Voraussetzung eingesetzt.
      </Lead>
      <Lead x={X} y={560} size={36} width={760} p={s4 * prog(t, T.klammert, 0.6)} color={TEXT.secondary}>
        Den Faktor n + 1 ausklammern, bis das Ziel dasteht.
      </Lead>
      <Tex tex={String.raw`\sum_{k=1}^{n+1} k = \cS{\sum_{k=1}^{n} k} + \cL{(n+1)}`} x={1340} y={330} size={36} opacity={s4 * prog(t, T.jetzt + 1.2, 0.6)} />
      <Tex tex={String.raw`\overset{\text{IV}}{=}\; \cS{\frac{n(n+1)}{2}} + \cL{(n+1)}`} x={1340} y={460} size={36} opacity={s4 * prog(t, T.ausS, 0.6)} />
      <Tex tex={String.raw`= (n+1)\left(\frac{n}{2} + 1\right)`} x={1340} y={580} size={36} opacity={s4 * prog(t, T.klammert, 0.6)} />
      <Tex tex={String.raw`= \cY{\frac{(n+1)(n+2)}{2}}\;\; \cM{\checkmark}`} x={1340} y={700} size={36} opacity={s4 * prog(t, T.klammert + 2.4, 0.6)} />
      <Lead x={1340} y={790} size={34} width={480} p={s4 * prog(t, T.istziel, 0.6)} color={MATH.mint.base}>
        Das ist das Ziel.
      </Lead>

      <Lead x={X} y={210} size={40} width={760} p={s5 * prog(t, T.wort, 0.6)}>
        Jeder Begriff gehört an eine Stelle der Kette.
      </Lead>
      <Lead x={X} y={380} size={34} width={760} p={s5 * prog(t, T.ia, 0.5)} color={TEXT.secondary}>
        Induktionsanfang: die erste Karte
      </Lead>
      <Lead x={X} y={440} size={34} width={760} p={s5 * prog(t, T.iv, 0.5)} color={TEXT.secondary}>
        Voraussetzung: der Fuß eines Pfeils
      </Lead>
      <Lead x={X} y={500} size={34} width={760} p={s5 * prog(t, T.ib, 0.5)} color={TEXT.secondary}>
        Behauptung: seine Spitze
      </Lead>
      <Lead x={X} y={560} size={34} width={760} p={s5 * prog(t, T.is, 0.5)} color={TEXT.secondary}>
        Induktionsschritt: beweist den Pfeil
      </Lead>

      <Takeaway x={X} y={420} width={760} size={42} p={clamp((t - T.bewiesen) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Bewiesen wird <Marker p={prog(t, T.bewiesen + 1.4, 0.7)}>der Pfeil, nicht die Karte.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={C2} step={60} kicker="Vollständige Induktion · Kapitel 2" title="Ein Schritt für jedes n" size={110} lead={<>Warum die Voraussetzung <Marker p={prog(t, T.mark, 0.7)}>kein Zirkelschluss ist.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={C2} step={60} title="Der Aufbau" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.wenn3 + 1.6} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.vier + 1.2} src="sfx/tick.wav" vol={0.1} />
      <Sfx at={T.platzh + 0.6} src="sfx/rise.wav" vol={0.07} />
      <Sfx at={T.ersetzt + 1.6} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.jetzt + 2.2} src="sfx/tick.wav" vol={0.08} />
      <Sfx at={T.klammert + 2.4} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.bewiesen} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
