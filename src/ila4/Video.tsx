// LA-V4 „Eine Abbildung, zwei Brillen“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {mul, P2, px} from '../ima/kit2d';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {drawScene, Mt, W4} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const F = {
  A: String.raw`A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}`,
  B: String.raw`\cS{b_1} = (1,\,1), \quad \cK{b_2} = (1,\,-1)`,
  b1: String.raw`A\,\cS{b_1} = (3,\,3) = 3\,\cS{b_1}`,
  b2: String.raw`A\,\cK{b_2} = (1,\,-1) = 1\cdot\cK{b_2}`,
  D: String.raw`A' = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}`,
  sim: String.raw`A' = T^{-1} A\, T`,
  T: String.raw`T = \big(\cS{b_1} \,\big|\, \cK{b_2}\big) = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}`,
  ex: String.raw`\k{a}{(2,\,1)_B} \k{b}{\;\xrightarrow{\;T\;}\; (3,\,1)} \k{c}{\;\xrightarrow{\;A\;}\; (7,\,5)} \k{d}{\;\xrightarrow{\;T^{-1}\;}\; \cM{(6,\,1)_B}}`,
};

export const VideoILA4: React.FC = () => {
  useTexFonts();
  const t = useT();
  const M = Mt(t);
  const at = (p: P2) => px(W4, p);
  const tex = (s: string, p: P2, op: number, size = 38, dx = 0, dy = 0) =>
    op > 0.005 && <Tex tex={s} x={at(p)[0] + dx} y={at(p)[1] + dy} align={0.5} valign={0.5} size={size} opacity={op} />;
  const s12 = life(t, T.hier, T.umrechnen, 0.6, 0.5);
  const s4 = life(t, T.umrechnen, T.nicht, 0.6, 0.5);
  const s6 = life(t, T.nicht, T.gut, 0.6, 0.5);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1180, 560]} />
      <Canvas3D t={t} draw={drawScene} />
      {tex(String.raw`\cS{3\,b_1}`, mul(M, [1, 1]), life(t, T.lb1 + 1.0, T.bsp, 0.5, 0.5), 38, 40, -10)}
      {tex(String.raw`\cK{b_2}`, mul(M, [1, -1]), life(t, T.lb2 + 1.0, T.bsp, 0.5, 0.5), 38, 34, 16)}
      {tex(String.raw`(3,\,1)`, [3, 1], life(t, T.liegt, T.schickt + 0.4, 0.5, 0.4), 34, 50, 10)}
      {tex(String.raw`\cM{(7,\,5)}`, [7, 5], life(t, T.schickt + 2.0, Infinity, 0.5), 36, 50, -10)}

      <Kicker x={X} y={110} p={s12}>Zwei Brillen</Kicker>
      <Kicker x={X} y={110} p={s4}>Umrechnen</Kicker>
      <Kicker x={X} y={110} p={s6}>Ähnliche Matrizen</Kicker>

      <Tex tex={F.A} x={X} y={250} size={56} opacity={s12 * prog(t, T.hier, 0.6)} />
      <Tex tex={F.B} x={X} y={380} size={48} opacity={s12 * prog(t, T.brille, 0.6)} />
      <Tex tex={F.b1} x={X} y={460} size={48} opacity={s12 * prog(t, T.lb1, 0.6)} />
      <Tex tex={F.b2} x={X} y={540} size={48} opacity={s12 * prog(t, T.lb2, 0.6)} />
      <Tex tex={F.D} x={X} y={670} size={56} opacity={s12 * prog(t, T.diag, 0.6)} marks={{}} />
      <Lead x={X + 380} y={640} size={34} width={440} p={s12 * prog(t, T.koord, 0.6)} color={TEXT.secondary}>
        in B-Koordinaten: <Marker p={prog(t, T.koord + 1.2, 0.7)}>reine Streckung</Marker>
      </Lead>

      <Tex tex={F.sim} x={X} y={260} size={64} opacity={s4 * prog(t, T.umrechnen, 0.6)} />
      <Lead x={X} y={350} size={36} width={820} p={s4 * prog(t, T.tm, 0.6)} color={TEXT.secondary}>
        T: B-Koordinaten → gewöhnliche Koordinaten
      </Lead>
      <Lead x={X} y={405} size={36} width={820} p={s4 * prog(t, T.wirkt, 0.6)} color={TEXT.secondary}>
        A: die Abbildung
      </Lead>
      <Lead x={X} y={460} size={36} width={820} p={s4 * prog(t, T.zurueck, 0.6)} color={TEXT.secondary}>
        T⁻¹: zurück in B-Koordinaten
      </Lead>
      <Tex tex={F.T} x={X} y={580} size={46} opacity={s4 * prog(t, T.tm, 0.6)} />
      <Tex
        tex={F.ex}
        x={X}
        y={720}
        size={42}
        opacity={s4 * prog(t, T.bsp, 0.6)}
        keys={{a: {opacity: prog(t, T.bsp, 0.6)}, b: {opacity: prog(t, T.liegt, 0.6)}, c: {opacity: prog(t, T.schickt + 1.6, 0.6)}, d: {opacity: prog(t, T.inB, 0.6)}}}
      />

      <Lead x={X} y={260} size={40} width={820} p={s6 * prog(t, T.nicht, 0.6)}>
        Dieselbe Abbildung, nur eine andere Beschreibung.
      </Lead>
      <Lead x={X} y={400} size={36} width={820} p={s6 * prog(t, T.aehnlich, 0.6)} color={TEXT.secondary}>
        A und A′ = T⁻¹AT heißen ähnlich.
      </Lead>
      <Lead x={X} y={460} size={36} width={820} p={s6 * prog(t, T.eigen, 0.6)} color={TEXT.secondary}>
        Nur gestreckte Richtungen: Eigenvektoren.
      </Lead>

      <Takeaway x={X} y={300} width={820} size={44} p={clamp((t - T.gut) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Eine gut gewählte Basis macht eine Abbildung <Marker p={prog(t, T.gut + 1.2, 0.7)}>einfach.</Marker>
      </Takeaway>

      <TitleLayer t={t} T={T} origin={[W4.ox, W4.oy]} step={W4.u} kicker="Lineare Abbildungen · Kapitel 7" title="Eine Abbildung, zwei Brillen" size={118} lead={<>Basiswechsel: <Marker p={prog(t, T.mark, 0.7)}>A′ = T⁻¹AT.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[W4.ox, W4.oy]} step={W4.u} title="Der Basiswechsel im Detail" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.koord + 1.2} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={T.inB} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
