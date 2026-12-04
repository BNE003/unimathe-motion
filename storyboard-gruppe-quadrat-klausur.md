# Storyboard: Mathe 1 Klausuraufgabe – Symmetrien eines Quadrats und Untergruppen

## Status

- v1 gebaut am 2026-12-04 in `src/gq/` (142,2 s); v2 mit eigener Musik und sauberen Stimmschnitten (142,4 s), Branch `video/gruppe-quadrat-klausur`.
- Stimme: Chris, eleven_v4, ein Take (`public/voice/gq-take1.mp3`, 2.038 Credits, 129,5 s roh).
- Musik: eigene `public/music-gq.wav` aus `tools/music-gq.mjs` (Schema wie music-aeq/music-kr, Zeiten aus der Timeline, volle Videolänge), Lautstärke 0,22.
- Stimmschnitte (v3, 141 s): Geschnitten wird an der leisesten Stelle jeder Pause. Jeder Clip spielt von Schnitt zu Schnitt, so erklingt die ganze Aufnahme mit allen Atmern genau einmal. Zusätzliche Stille wird nur an diesen Stellen eingefügt.

## Format

- 9:16, 1080 × 1920, 60 fps, Deutsch.
- Altes dunkles Design: Aufgabenkarte, Chips und CTA wie bei den Videos Äquivalenz und Abbildungen.
- Text steht nur in y 300–1500 und x < 940.

## Aufgabe

Die Ecken eines Quadrats sind gegen den Uhrzeigersinn mit 1–4 nummeriert. Drehungen um Vielfache von 90° sind Elemente von S₄.

- a) Bilden die Drehungen mit ∘ eine Untergruppe von S₄?
- b) Mit den Spiegelungen an den beiden Mittelsenkrechten: Bilden diese sechs Abbildungen eine Untergruppe?

## Mathematik

Alles wird in `src/gq/group.ts` geprüft. Bei einem Fehler wirft die Datei schon beim Laden.

**Ecken:** 1 unten links, 2 unten rechts, 3 oben rechts, 4 oben links. Die Zweizeilenform zeigt unten den Platz, an dem die Ecke landet. σ ∘ τ heißt: erst τ, dann σ.

| Abbildung | Zweizeilenform (unten) |
|---|---|
| d₀ | 1 2 3 4 |
| d₉₀ | 2 3 4 1 |
| d₁₈₀ | 3 4 1 2 |
| d₂₇₀ | 4 1 2 3 |
| s_v | 2 1 4 3 |
| s_h | 4 3 2 1 |
| s₁₃ | 1 4 3 2 |
| s₂₄ | 3 2 1 4 |

**Teil a:**
- d_α ∘ d_β = d_((α+β) mod 360°).
- d₁₈₀ ∘ d₉₀ = d₂₇₀.
- d₂₇₀ ∘ d₉₀ = d₀ und d₁₈₀ ∘ d₁₈₀ = d₀.
- Die Assoziativität gilt schon in S₄.

**Teil b:**
- s_v ∘ d₉₀ = s₁₃. Geometrisch: (x, y) → (−y, x) → (y, x).
- s₁₃ ∉ {d₀, d₉₀, d₁₈₀, d₂₇₀, s_v, s_h}. Die Menge ist also nicht abgeschlossen.

**Abschluss:** Mit s₁₃ und s₂₄ ist die Menge abgeschlossen. Das ist die volle 8×8-Tafel D₄, und |S₄| = 24.

## Farben

| Farbe | Bedeutung |
|---|---|
| amber | Ecke 1, Drehbögen, „erst“ (rechts in σ ∘ τ) |
| cyan | Ecke 2, „dann“ |
| violett | Ecke 3 |
| rosa | Ecke 4 |
| grün | erfüllt |
| rot | verletzt |
| weiß gestrichelt | Spiegelachsen |

Die Diagonalachsen haben die Farbe von Ecke 1 bzw. 2. Die Rückseite des Quadrats (nach einer Spiegelung) ist indigo getönt.

## Szenen

| Abschnitt | Bild |
|---|---|
| Einstieg (0–16 s) | Karte mittig. Sie gleitet hoch, a) und b) fliegen in die Chips. Das Quadrat erscheint, die Ecken 1–4 gegen den Uhrzeigersinn, dazu graue Platzmarken. |
| Permutation (16–35 s) | 90°-Drehung mit Bogen. Bogenpfeile Platz i → i+1. d₉₀ in Zweizeilenform Spalte für Spalte, dann „Permutation von {1, 2, 3, 4}“. Raster aller 24 Permutationen: \|S₄\| = 4 · 3 · 2 · 1 = 24, die vier Drehungen leuchten. |
| Komposition (35–45 s) | σ ∘ τ, Pfeil von rechts nach links: 1. erst τ, 2. dann σ. Chip a teilt sich in vier Eigenschafts-Chips. |
| Teil a (46–90 s) | Kacheln d₀ … d₂₇₀. |
| – Abgeschlossenheit | Zwei echte Drehungen, d₁₈₀ ∘ d₉₀ = d₂₇₀. Danach eine Skala mit den Marken 0/90/180/270: 180° + 270° = 450°, 450° − 360° = 90°, d_α ∘ d_β = d_((α+β) mod 360°). |
| – Assoziativität | (σ∘τ)∘ρ = σ∘(τ∘ρ), gilt in ganz S₄. |
| – Neutrales Element | d₀ in Zweizeilenform. |
| – Inverse | 90° und 270° ergeben eine volle Umdrehung, d₂₇₀ ∘ d₉₀ = d₀. 180° zweimal, d₁₈₀ ∘ d₁₈₀ = d₀. |
| – Ergebnis | Grüner Rahmen {d₀, d₉₀, d₁₈₀, d₂₇₀} ≤ S₄. |
| Teil b (91–125 s) | Gestrichelte Achsen, sechs Kacheln. 90°-Drehung, dann Umklappen um die senkrechte Achse. Startquadrat links, 1 und 3 leuchten, Tauschpfeil 2 ↔ 4. s_v ∘ d₉₀ in Zweizeilenform. Ein Geisterquadrat klappt um die Diagonale 1–3 und deckt sich mit dem Ergebnis: s_v ∘ d₉₀ = s₁₃. Die Kacheln werden nacheinander rot, s₁₃ ∉ {…}. Chip „abgeschlossen“ rot, die anderen gestrichelt („nicht nötig“), Chip b „keine Untergruppe“. |
| Abschluss (125–138 s) | Diagonalachsen kommen dazu, 2 × 4 Kacheln, grüner Rahmen, „D₄ Diedergruppe · 8 Symmetrien“. |
| CTA | „Mehr davon? Such im App Store nach UniMathe.“ |

## Technik

| Datei | Inhalt |
|---|---|
| `src/gq/group.ts` | Matrizen, Permutationen, Assertions |
| `src/gq/Stage.tsx` | Quadrat (Bewegungsliste `MOTIONS`: Drehen, Klappen, Zurücksetzen), Bögen, Skala, Achsen, Geisterquadrat, Kacheln, S₄-Raster |
| `src/gq/Video.tsx` | Karte, Chips (mit fail/skip), Formelzeilen (`Reveal` mit `\phantom` ohne Textschatten), D₄-Label, CTA, Ton |
| `src/gq/timeline.ts` | Abschnitte, Pausen, Cues, Untertitel |
| `src/gq/kit.tsx`, `src/gq/common.tsx` | aus `src/aeq/` übernommen |

Compositions: `Klausur-Gruppe-Quadrat` und `Klausur-Gruppe-Quadrat-ohneMusik`.
