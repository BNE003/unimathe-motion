// EW-V1 „Die Suche nach der Richtung“ – In-App-Lernvideo (Designsystem „Blaupause“, 16:9, ohne Musik)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Canvas3D} from '../ds/canvas3d/Canvas3D';
import {useTexFonts} from '../ds/fonts';
import {clamp, life, prog, useT} from '../ds/motion';
import {Stage} from '../ds/surfaces';
import {Tex} from '../ds/tex';
import {SAFE, TEXT} from '../ds/tokens';
import {Kicker, Lead, Marker, Takeaway} from '../ds/type';
import {de, mul, P2, px} from '../ima/kit2d';
import {OutroLayer, Sfx, TitleLayer, VoiceTrack} from '../ima/layers';
import {A, dirOf, turn} from './math';
import {drawScene, thA, thR, W1, worldA, worldR} from './scene';
import {CLIPS, OUTRO, T, VOICE, VOICE_READY} from './timeline';

const X = SAFE;
const R90M: [[number, number], [number, number]] = [
  [0, -1],
  [1, 0],
];
export const VideoIEW1: React.FC = () => {
  useTexFonts();
  const t = useT();
  const at = (p: P2) => px(W1, p);
  const tex = (s: string, p: P2, op: number, size = 38) => (op > 0.005 ? <Tex tex={s} x={at(p)[0]} y={at(p)[1]} align={0.5} valign={0.5} size={size} opacity={op} /> : null);
  const wa = worldA(t);
  const wr = worldR(t);
  const th = thA(t);
  const v = dirOf(th);
  const Av = mul(A, v);
  const off = (p: P2, k: number): P2 => {
    const L = Math.hypot(p[0], p[1]);
    return [p[0] * (1 + k / L), p[1] * (1 + k / L)];
  };
  const thr = thR(t);
  const vr = dirOf(thr);
  const Rv = mul(R90M, vr);
  const ang = Math.abs((turn(A, th) * 180) / Math.PI);
  const s1 = life(t, T.matrix, T.holt, 0.6, 0.5);
  const s2 = life(t, T.holt, T.formel, 0.6, 0.5);
  const s3 = life(t, T.formel, T.nicht, 0.6, 0.5);
  const s4 = life(t, T.nicht, T.fazit, 0.6, 0.5);
  const vecA = wa * prog(t, T.kreis, 0.8);
  return (
    <AbsoluteFill style={{background: '#0A1430'}}>
      <Stage grid={false} light={[1380, 560]} />
      <Canvas3D t={t} draw={drawScene} />
      {tex('v', off(v, 0.32), vecA, 40)}
      {tex(String.raw`\cY{Av}`, off(Av, 0.42), vecA, 40)}
      {tex('v', off(vr, 0.32), wr, 40)}
      {tex(String.raw`\cY{Rv}`, off(Rv, 0.42), wr, 40)}
      {tex(String.raw`\cS{\lambda = 3}`, [2.95, 1.55], wa * life(t, T.hier, Infinity, 0.6), 40)}
      {tex(String.raw`\cM{\lambda = 1}`, [-2.2, 2.75], wa * life(t, T.hier + 1.0, Infinity, 0.6), 40)}

      <Kicker x={X} y={110} p={s1}>Die Suche</Kicker>
      <Kicker x={X} y={110} p={s2}>Eingeholt</Kicker>
      <Kicker x={X} y={110} p={s3}>Eigenvektor und Eigenwert</Kicker>
      <Kicker x={X} y={110} p={s4}>Drehung um 90°</Kicker>

      <Tex tex={String.raw`A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}`} x={X} y={250} size={56} opacity={s1 * prog(t, T.matrix, 0.6)} />
      <Lead x={X} y={380} size={38} width={760} p={s1 * prog(t, T.kreis, 0.6)} color={TEXT.secondary}>
        Weiß: v läuft im Kreis. Gelb: das Bild A v.
      </Lead>
      <Lead x={X} y={460} size={38} width={760} p={s1 * prog(t, T.voraus, 0.6)} color={TEXT.secondary}>
        Mal läuft es voraus, mal hinterher.
      </Lead>
      <Lead x={X} y={560} size={40} width={760} p={s1 * prog(t, T.ellipse, 0.6)}>
        Die Spitzen von A v bilden eine <Marker p={prog(t, T.ellipse + 1.2, 0.7)}>Ellipse.</Marker>
      </Lead>
      <Tex tex={String.raw`\text{Winkel zwischen } v \text{ und } \cY{Av}: \ \cK{${de(ang)}^\circ}`} x={X} y={880} size={40} opacity={life(t, T.meistens, T.formel, 0.6, 0.5)} />

      <Tex tex={String.raw`A\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 3 \\ 3 \end{pmatrix} = \cS{3}\begin{pmatrix} 1 \\ 1 \end{pmatrix}`} x={X} y={270} size={50} opacity={s2 * prog(t, T.r11 + 1.0, 0.6)} />
      <Tex tex={String.raw`A\begin{pmatrix} -1 \\ 1 \end{pmatrix} = \begin{pmatrix} -1 \\ 1 \end{pmatrix} = \cM{1}\cdot\begin{pmatrix} -1 \\ 1 \end{pmatrix}`} x={X} y={460} size={50} opacity={s2 * prog(t, T.r_11 + 1.2, 0.6)} />
      <Lead x={X} y={620} size={38} width={760} p={s2 * prog(t, T.gegen + 0.6, 0.6)} color={TEXT.secondary}>
        −v liegt auf derselben Geraden wie v.
      </Lead>

      <Tex tex={String.raw`A\,v = \lambda\, v, \qquad v \neq 0`} x={X} y={260} size={68} opacity={s3 * prog(t, T.formel, 0.6)} />
      <Lead x={X} y={390} size={40} width={780} p={s3 * prog(t, T.namen, 0.6)}>
        v heißt <Marker p={prog(t, T.namen + 0.5, 0.6)}>Eigenvektor</Marker>, λ <Marker p={prog(t, T.namen + 1.6, 0.6)}>Eigenwert.</Marker>
      </Lead>
      <Lead x={X} y={480} size={38} width={780} p={s3 * prog(t, T.gerade, 0.6)} color={TEXT.secondary}>
        Auf der Geraden durch v wirkt A wie Multiplizieren mit λ.
      </Lead>
      <Tex tex={String.raw`\cS{\lambda = 3} \text{ auf } (1,\,1), \qquad \cM{\lambda = 1} \text{ auf } (-1,\,1)`} x={X} y={640} size={42} opacity={s3 * prog(t, T.hier, 0.6)} />
      <Lead x={X} y={740} size={40} width={780} p={s3 * prog(t, T.achsen, 0.6)}>
        Die Eigengeraden sind die <Marker p={prog(t, T.achsen + 1.0, 0.7)}>Achsen der Ellipse.</Marker>
      </Lead>

      <Tex tex={String.raw`R = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}`} x={X} y={250} size={56} opacity={s4 * prog(t, T.dreh, 0.6)} />
      <Lead x={X} y={390} size={38} width={760} p={s4 * prog(t, T.dreh + 1.4, 0.6)} color={TEXT.secondary}>
        Das Bild steht immer im rechten Winkel zu v.
      </Lead>
      <Tex tex={String.raw`\text{Winkel zwischen } v \text{ und } \cY{Rv}: \ \cK{90^\circ}`} x={X} y={540} size={40} opacity={s4 * prog(t, T.dreh + 2.0, 0.6)} />
      <Lead x={X} y={640} size={42} width={760} p={s4 * prog(t, T.nie + 1.6, 0.6)}>
        <Marker p={prog(t, T.nie + 2.2, 0.7)}>Kein reeller Eigenvektor.</Marker>
      </Lead>

      <Takeaway x={X} y={300} width={780} size={44} p={clamp((t - T.fazit) / 1.4) * (1 - prog(t, OUTRO, 0.4))}>
        Eigenvektoren sind die Richtungen, die A <Marker p={prog(t, T.fazit + 1.4, 0.7)}>nicht verdreht.</Marker> Der Eigenwert ist der Streckfaktor dort.
      </Takeaway>

      <TitleLayer t={t} T={T} origin={[W1.ox, W1.oy]} step={W1.u} kicker="Eigenwerte · Kapitel 1" title="Die Suche nach der Richtung" size={116} lead={<>Wo das Bild den Pfeil <Marker p={prog(t, T.mark, 0.7)}>einholt.</Marker></>} />
      <OutroLayer t={t} at={OUTRO} origin={[W1.ox, W1.oy]} step={W1.u} title="Die genaue Definition" />
      <VoiceTrack clips={CLIPS} src={VOICE} ready={VOICE_READY} />
      <Sfx at={T.reveal} src="sfx/whoosh.wav" vol={0.12} />
      <Sfx at={T.r11 + 0.6} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.r_11 + 1.4} src="sfx/accent_small.wav" vol={0.1} />
      <Sfx at={T.formel} src="sfx/lock.wav" vol={0.1} />
      <Sfx at={OUTRO} src="sfx/whoosh.wav" vol={0.1} />
    </AbsoluteFill>
  );
};
