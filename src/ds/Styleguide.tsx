// Referenztafel des Designsystems (Composition „InApp-Styleguide“, ein Standbild)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT, useTexFonts} from './fonts';
import {BrandSurface, Stage} from './surfaces';
import {Tex} from './tex';
import {MATH, SAFE, SURFACE, TEXT, TYPE} from './tokens';
import {Chip, Kicker, Lead, Marker, Takeaway, Title} from './type';

const Swatch: React.FC<{name: string; hex: string; note?: string}> = ({name, hex, note}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
    <div style={{width: 56, height: 56, borderRadius: 14, background: hex, boxShadow: '0 0 0 1px rgba(255,255,255,0.12) inset'}} />
    <div>
      <div style={{fontFamily: FONT.body, fontWeight: 600, fontSize: 28, color: TEXT.primary}}>{name}</div>
      <div style={{fontFamily: FONT.mono, fontSize: 22, color: TEXT.tertiary}}>
        {hex}
        {note ? ` · ${note}` : ''}
      </div>
    </div>
  </div>
);

export const Styleguide: React.FC = () => {
  useTexFonts();
  return (
    <AbsoluteFill>
      <Stage grid={{origin: [1260, 540], step: 60}} />
      {/* Markenfläche als Streifen links */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 760, height: 1080, overflow: 'hidden'}}>
        <BrandSurface grid={{origin: [1260, 540], step: 60}}>
          <Kicker x={SAFE} y={110} onBrand>
            UniMathe · Blaupause
          </Kicker>
          <Title x={SAFE - 4} y={160} size={96} color={TEXT.onBrand}>
            Designsystem
          </Title>
          <Lead x={SAFE} y={290} size={36} color={TEXT.onBrand} width={560} style={{fontWeight: 600}}>
            Mathematik auf dem Bauplan. Ein Raster, das zum <Marker p={1}>Koordinatensystem</Marker> wird.
          </Lead>
          <div style={{position: 'absolute', left: SAFE, top: 520, display: 'flex', flexDirection: 'column', gap: 26}}>
            {['Bühne: Navy, für die Mathematik', 'Markenfläche: Blau, für Titel', 'Gelb nur für Erkenntnisse'].map((s, i) => (
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22}}>
                <Chip n={i + 1} size={52} />
                <span style={{fontFamily: FONT.body, fontWeight: 600, fontSize: 30, color: TEXT.onBrand}}>{s}</span>
              </div>
            ))}
          </div>
          <div style={{position: 'absolute', left: SAFE, bottom: 90, fontFamily: FONT.mono, fontSize: 22, color: TEXT.onBrand2}}>
            Bricolage Grotesque · Inter · JetBrains Mono · KaTeX
          </div>
        </BrandSurface>
      </div>
      {/* Farben */}
      <div style={{position: 'absolute', left: 860, top: 110, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px 60px'}}>
        <Swatch name="Gelb" hex={MATH.yellow.base} note="Erkenntnis" />
        <Swatch name="Koralle" hex={MATH.coral.base} />
        <Swatch name="Mint" hex={MATH.mint.base} />
        <Swatch name="Himmel" hex={MATH.sky.base} />
        <Swatch name="Lavendel" hex={MATH.lavender.base} />
        <Swatch name="Kreide" hex={MATH.chalk.base} note="Objekte" />
        <Swatch name="Bühne" hex={SURFACE.stage} />
        <Swatch name="Marke" hex={SURFACE.brand} />
      </div>
      {/* Formel mit Marker und Farbcode */}
      <Tex
        tex={String.raw`\k{A}{A}\,\cY{v} = \k{lam}{\lambda}\,\cY{v}`}
        x={860}
        y={560}
        size={TYPE.texLarge}
        marks={{lam: 1}}
      />
      <Tex
        tex={String.raw`\det(A-\lambda I) = \cK{(\lambda-3)}\,\cM{(\lambda-1)}`}
        x={860}
        y={690}
        size={TYPE.texSmall}
      />
      <Takeaway x={860} y={790} width={880} size={40}>
        Ein Objekt behält seine Farbe in <Marker p={1}>Bild und Formel</Marker>.
      </Takeaway>
    </AbsoluteFill>
  );
};
