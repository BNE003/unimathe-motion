// Rahmen des Videos, aus src/zm/shell.tsx (Branch video/zuhaltemethode): App-Pille, CTA im alten Design, Raster, Untertitel.
// Alle Texte kommen aus text.ts, damit die englische Fassung nur diese Datei ändert.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, H, W} from '../theme';
import {F} from '../fonts';
import {clamp, easeOutExpo, lerp, prog, springOS} from '../math';
import {useSec} from '../ui';
import {SUBTITLES, T} from './timeline';
import {TX} from './text';
import {hide, shadow} from './kit';

const WH = C.txt;
const GN = '#7BEA9C';

/* ---------- App-Einblendung und CTA (altes Design, wie src/tp) ---------- */

const PILL_Y = 1452;
export const AppPill: React.FC = () => {
  const t = useSec();
  const a0 = hide(t, T.cta - 0.4, 0.3);
  if (a0 <= 0.005) return null;
  return (
    <div style={{position: 'absolute', left: 540, top: PILL_Y, transform: 'translate(-50%, -50%)', opacity: a0}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '11px 26px 11px 12px', borderRadius: 999, background: 'rgba(16,18,46,.62)', border: '1.5px solid rgba(255,255,255,.16)', boxShadow: '0 10px 40px rgba(0,0,0,.35)', whiteSpace: 'nowrap'}}>
        <Img src={staticFile('unimathe-logo.webp')} style={{width: 52, height: 52, borderRadius: 12, display: 'block', opacity: t >= T.cta - 0.4 ? 0 : 1}} />
        <span style={{fontFamily: F.display, fontWeight: 800, fontSize: 34, letterSpacing: '-.02em', color: WH}}>{TX.app}</span>
        <span style={{fontFamily: F.body, fontWeight: 500, fontSize: 27, color: 'rgba(243,244,251,.62)'}}>· App Store &amp; Google Play</span>
      </div>
    </div>
  );
};

const PILL_LOGO_X = 540 - TX.pillHalf + 12 + 26; // halbe Pillenbreite (gemessen), Innenabstand 12, Logo 52
const LOGO_AT = T.cta - 0.4;
export const LogoCta: React.FC = () => {
  const t = useSec();
  if (t < LOGO_AT) return null;
  const k = prog(t, LOGO_AT, 0.75);
  const size = lerp(52, 240, k);
  const cx = lerp(PILL_LOGO_X, 540, k);
  const cy0 = lerp(PILL_Y, 680, k);
  return (
    <div style={{position: 'absolute', left: cx - size / 2, top: cy0 - size / 2, width: size, height: size}}>
      <Img src={staticFile('unimathe-logo.webp')} style={{width: size, height: size, borderRadius: size * 0.223, boxShadow: `0 ${10 + 20 * k}px ${30 + 60 * k}px rgba(30,139,219,${0.25 + 0.2 * k})`, display: 'block'}} />
    </div>
  );
};

const Centered: React.FC<{y: number; at: number; size: number; color?: string; weight?: number; children: React.ReactNode}> = ({y: Y, at: at0, size, color = WH, weight = 800, children}) => {
  const t = useSec();
  const p = easeOutExpo(clamp((t - at0) / 0.5));
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: Y, textAlign: 'center', fontFamily: F.display, fontWeight: weight, fontSize: size, letterSpacing: weight >= 800 ? '-.035em' : '-.01em', color, opacity: p, transform: `translateY(${(1 - p) * 24}px)`, textShadow: shadow}}>
      {children}
    </div>
  );
};

const FEATURES: [string, number][] = [
  [TX.features[0], T.cta + 1.5],
  [TX.features[1], T.cta + 1.9],
  [TX.features[2], T.cta + 2.3],
];
export const Cta: React.FC = () => {
  const t = useSec();
  if (t < T.cta) return null;
  return (
    <AbsoluteFill>
      <Centered y={400} at={T.cta + 0.1} size={46} weight={700} color={C.txt2}>
        {TX.ctaTop}
      </Centered>
      <Centered y={826} at={T.cta + 0.18} size={104}>
        {TX.app}
      </Centered>
      <div style={{position: 'absolute', left: 0, right: 0, top: 970, display: 'flex', justifyContent: 'center', gap: 10}}>
        {FEATURES.map(([label, a0]) => {
          const p = springOS(clamp((t - a0) / 0.55));
          if (p <= 0) return null;
          return (
            <div key={label} style={{padding: '9px 16px', borderRadius: 999, border: '2px solid rgba(123,234,156,.55)', background: 'rgba(12,30,30,.5)', fontFamily: F.display, fontWeight: 700, fontSize: 25, color: WH, opacity: clamp(p * 1.4), transform: `translateY(${(1 - p) * 16}px) scale(${0.9 + 0.1 * p})`, whiteSpace: 'nowrap'}}>
              <span style={{color: GN, marginRight: 8}}>✓</span>
              {label}
            </div>
          );
        })}
      </div>
      <Centered y={1090} at={T.stores - 0.15} size={44} weight={700} color={WH}>
        {TX.stores[0]} <span style={{color: C.blue}}>App Store</span> &amp; {TX.stores[1]}<span style={{color: GN}}>Google Play</span>
      </Centered>
    </AbsoluteFill>
  );
};

/* ---------- Raster, Untertitel, Blitz ---------- */

export const GridBg: React.FC = () => (
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
    {Array.from({length: 17}, (_, i) => (
      <line key={`v${i}`} x1={30 + i * 64} x2={30 + i * 64} y1={0} y2={H} stroke="#A6ADD3" strokeOpacity={i % 4 === 0 ? 0.17 : 0.085} />
    ))}
    {Array.from({length: 30}, (_, i) => (
      <line key={`h${i}`} x1={0} x2={W} y1={32 + i * 64} y2={32 + i * 64} stroke="#A6ADD3" strokeOpacity={i % 4 === 0 ? 0.17 : 0.085} />
    ))}
  </svg>
);

const CUES = SUBTITLES.map(([s0, s1, text], i) => {
  const next = SUBTITLES[i + 1] ? SUBTITLES[i + 1][0] - 0.1 : Infinity;
  return {from: s0 - 0.05, to: Math.min(s1 + 0.3, next), text};
});
export const withSup = (s: string) => s.split(/\^\{([^}]+)\}/).map((x, i) => (i % 2 ? <sup key={i} style={{fontSize: '0.72em', lineHeight: 0, verticalAlign: '0.42em'}}>{x}</sup> : x));
export const Subtitles: React.FC = () => {
  const t = useSec();
  const c = CUES.find(({from, to}) => t >= from && t < to);
  if (!c || t >= T.cta - 0.1) return null;
  const o = clamp((t - c.from) / 0.12) * clamp((c.to - t) / 0.12);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1396, transform: 'translateY(-100%)', display: 'flex', justifyContent: 'center', opacity: o}}>
      <div style={{maxWidth: 820, padding: '6px 18px', borderRadius: 12, background: 'rgba(7,8,26,.62)', fontFamily: F.body, fontWeight: 500, fontSize: 29, lineHeight: 1.28, color: 'rgba(243,244,251,.88)', textAlign: 'center', textWrap: 'balance'}}>{withSup(c.text)}</div>
    </div>
  );
};

