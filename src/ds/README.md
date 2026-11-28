# UniMathe In-App-Designsystem „Blaupause“

Für Lernvideos innerhalb der App. Format: 16:9, 1920 × 1080, 60 fps. Referenzbild: Composition `InApp-Styleguide`. Beispiel: `src/iv/` (`InApp-Eigenvektoren`).

## Idee

**Mathematik auf dem Bauplan.** Die Website-Welt (Blau, Raster, gelber Marker) ist Arbeitsmaterial, keine Deko.

- **Bühne** (`Stage`): tiefes Navy. Hier läuft die Mathematik, auch minutenlang ruhig.
- **Markenfläche** (`BrandSurface`): UniMathe-Blau mit weißem Raster. Nur für Titel, Kapitelwechsel und Zusammenfassung.
- **Raster-Kontinuität:** Das Raster der Markenfläche wird zum Koordinatengitter. Dazu zoomt `GridLayer` auf das Maß der Szene, mit demselben `origin`. Im 3D-Teil legt es sich als Boden in den Raum. Das ist das Erkennungszeichen.
- **Gelber Marker** (`Marker`, `Tex marks`): nur für Erkenntnisse. Höchstens einer gleichzeitig.
- **Nummern-Chips** (`Chip`): für Schritte und Zusammenfassungen.
- **Einzige Karte:** `Takeaway` (Merksatz). Keine weiteren UI-Karten.

## Regeln

1. **80/20:** 80 % der Fläche gehören der Mathematik. Marke nur am Anfang, bei Kapitelwechseln und am Ende.
2. **Farbe = Objekt:** Ein Objekt hat in Bild und Formel dieselbe Farbe (`MATH`, Makros `\cY \cK \cM \cS \cL \cW \cN`). Gelb ist reserviert für Erkenntnis bzw. das Hauptobjekt.
3. **Formeln entstehen aus dem Bild:** Werte fliegen per `FlyIn` vom Objekt in die Formel. Umformungen laufen über `TexMorph` mit Schlüsseln `\k{name}{…}`.
4. **Ruhe:** Kamera und Objekte stehen, wenn nichts erklärt wird (`camPath` fährt nur in den Schlüsselfenstern). Kein Korn, keine Partikel, kein Dauerwackeln.
5. **Lesbarkeit auf dem Handy quer:**

   | Element | Mindestgröße |
   |---|---|
   | Fließtext | 34 px |
   | Labels | 28 px |
   | Formeln | 60 px |

   Kein Text in den äußeren 96 px (`SAFE`).
6. **Text links, Bühne rechts:** Formelspalte x 96–900, Objekte über `cx` der Kamera nach rechts rücken.
7. **3D (Technik aus „Gabriels Horn“, Canvas 2D):**
   - Licht hängt an der Kamera (`lightOf`).
   - Farben werden direkt gezeichnet, also Bildfarbe = Formelfarbe.
   - Zeichenreihenfolge: Boden/Schatten → Rückseiten → Inneres (Pfeile) → Vorderseiten → Hervorhebungen obenauf → Staub.
   - Starke Perspektive (D ≈ 8–12).
   - Keine Achse direkt auf die Kamera richten.
   - Körper nicht zu dünn wählen.
   - Weicher Schatten am Boden (`floorShadow`).
   - Durchsichtig nur, wenn man ins Innere sehen muss.
8. **Logo:** nur `public/unimathe-logo.webp`, nur skaliert und abgerundet, klein am Ende.

## Bausteine

| Datei | Inhalt |
|---|---|
| `tokens.ts` | Maße, Farben (`SURFACE`, `MATH` mit base/soft/glow, `TEXT`), Typo-Skala, Abstände, Schatten |
| `fonts.ts` | Bricolage Grotesque (Display), Inter (Text), JetBrains Mono (Kicker/Labels), `useTexFonts` |
| `motion.ts` | `glide` (Standardkurve), `spring`, `prog`, `life` (ein/aus), `bump`, `stagger`, `useT` |
| `surfaces.tsx` | `Stage`, `BrandSurface`, `GridLayer`, `Vignette`, `CircleReveal` |
| `type.tsx` | `Kicker`, `Title`, `Lead`, `Marker`, `Chip`, `Takeaway`, `Tag` |
| `tex.tsx` | `Tex` (Teile per Schlüssel steuern, `marks`, `rings`, `onRects`), `TexMorph`, `FlyIn`, `TexInline`, `useAnchors` |
| `canvas3d/camera.ts` | Kamera wie in „Gabriels Horn“: `makeCam({th, ph, tg, D, u, cx, cy})` mit `p()` (Bildschirmpunkt), `depth`, `scale`; `camPath` (Fahrten aus Schlüsselstellungen) |
| `canvas3d/draw.ts` | `lightOf` (Licht an der Kamera), `seg3` (Strecke mit Nahebenen-Schnitt), `glowStroke`, `path3`, `arrow3`, `floorGrid`, `floorSpot`, `floorShadow`, `dust`, Farbhelfer |
| `canvas3d/mesh.ts` | tiefensortierte Flächen: `surfaceFaces` (beliebige Parameterfläche), `ellipsoidFaces`, `drawGlass` (dunkle Rückseiten, glasige Vorderseiten, Glanz- und Randlicht), 3×3-Matrizen, `fibSphere` |
| `canvas3d/Canvas3D.tsx` | Zeichenfläche: `<Canvas3D t={t} draw={(ctx, t) => …} />` |

## 2D und 3D in einer Szene

Für einen nahtlosen Übergang wird auch die 2D-Szene mit der 3D-Kamera gezeichnet:
- Kamera senkrecht von oben (`th: 90, ph: 270`), `u` = Pixel pro Einheit. Die Ebene z = 0 ist dann exakt flach.
- Dann `camPath` zu einer gekippten Kamera.

Reine 2D-Szenen ohne 3D-Übergang dürfen auch SVG verwenden.

## Rendern

- `node tools/render.mjs InApp-Eigenvektoren out/….mp4`.
- Nie `npx remotion render`.
- Stills: `COMP=InApp-Eigenvektoren node tools/stills.mjs out/iv/sN 12 30.5 …`.
