# Klausuraufgabe: 4×4-Determinante mit Zeilenoperationen (9:16, 60 fps)

Format „Mathe 1 Klausuraufgabe – 4×4-Determinante“. Sprechtext aus dem Briefing.
Deutsch: Branch `video/determinante-4x4`, 78,8 s, `out/klausur-determinante-4x4-v1.mp4`. Englisch: Branch `video/determinante-4x4-en`, 70,6 s, `out/klausur-determinante-4x4-v1-en.mp4`.
Code in `src/zd/`, Mathematik mit Assertions in `src/zd/matrix.ts`. Kompositionen `Klausur-Determinante-4x4`, `Klausur-Determinante-4x4-Pruefung` (Layoutprüfung), `Klausur-Determinante-4x4-ohneMusik`.

Beide Sprachen teilen den ganzen Szenencode. Nur `text.ts`, `voice.ts`, `voice.txt`, `alignment.json`, die Stimme und die Musik unterscheiden sich.
Stimmen (ElevenLabs, eleven_v4): Deutsch Chris → `public/voice/zd-take1.mp3`, Englisch Adam Spencer → `public/voice/zd-en-take1.mp3`. `.wav` ist die Fassung mit leiserem Atmen (`tools/debreath.mjs`). `voice.ts` misst `tools/voicemap.mjs` aus der Aufnahme.
Musik: `node tools/music-zd.mjs zd music-zd` nach jeder Änderung am Zeitplan neu erzeugen.

## Mathematik (geprüft)

- A = (2 1 1 1; 1 2 1 1; 1 1 2 1; 1 1 1 2), det(A) = 5
- Zᵢ ← Zᵢ + c·Zⱼ mit i ≠ j lässt die Determinante gleich
- Z₂, Z₃, Z₄ jeweils minus Z₁, dann Z₁ minus Z₂, Z₃, Z₄: erste Zeile (3 0 1 1), (4 0 0 1), (5 0 0 0)
- Untere Dreiecksmatrix, Produkt der Diagonale 5 · 1 · 1 · 1 = 5
- Kontrolle: Determinante nach jedem der sechs Schritte über alle 24 Permutationen, dazu Laplace-Entwicklung

## Szenen

1. Hook: Determinante groß ab dem ersten Bild, Laplace-Entwicklung als kurze Vorschau, Sarrus gilt nur für 3×3
2. Eigenschaft: Kopie einer Zeile wandert mit c in eine andere Zeile, Ausgangszeile bleibt stehen
3. Z₂ − Z₁ langsam und Spalte für Spalte, dann Z₃ und Z₄ schneller, neue Nullen leuchten
4. Erste Zeile wird mit Z₂, Z₃, Z₄ geleert, 2 − (−1) = 3 steht sichtbar da
5. Dreieck der Nullen, Diagonale leuchtet, Zahlen wandern in das Produkt
6. Ausgangsmatrix kommt zurück mit = 5 im grünen Rahmen, drei Schritte, CTA

## Sprechtext Deutsch

Wie berechnest du die Determinante dieser Vier-mal-vier-Matrix in wenigen Sekunden? Mit der Regel von Sarrus kommst du hier nämlich nicht weiter.

Dafür nutzen wir eine besonders praktische Eigenschaft von Determinanten.

Wenn wir ein Vielfaches einer Zeile zu einer anderen Zeile addieren, verändert sich die Determinante nicht.

Wir ziehen jetzt einfach die erste Zeile von jeder der drei anderen Zeilen ab.

Und schau dir an, wie viele Nullen dadurch plötzlich entstehen.

Jetzt müssen wir nur noch die drei Einsen in der ersten Zeile loswerden.

Dafür ziehen wir die zweite, dritte und vierte Zeile nacheinander von der ersten Zeile ab.

Und damit haben wir eine untere Dreiecksmatrix erzeugt.

Das Praktische daran ist, dass wir für ihre Determinante nur noch die Einträge auf der Hauptdiagonale miteinander multiplizieren müssen.

Fünf mal eins mal eins mal eins ergibt fünf.

Und damit haben wir die Determinante dieser Vier-mal-vier-Matrix berechnet, ohne eine einzige Unterdeterminante auszurechnen.

UniMathe im App- und Play Store – für deine nächste Matheklausur.

## Sprechtext Englisch

How do you find the determinant of this four-by-four matrix in just a few seconds? The rule of Sarrus won't work here.

Instead, we'll use a particularly useful property of determinants.

Adding a multiple of one row to another leaves the determinant unchanged.

Let's subtract the first row from each of the other three rows.

And watch how many zeros suddenly appear.

Now we just need to eliminate the three ones in the first row.

To do that, we subtract the second, third, and fourth rows from the first row, one at a time.

And now we've created a lower triangular matrix.

The great thing about triangular matrices is that their determinant is simply the product of the diagonal entries.

Five times one times one times one gives us five.

And that's the determinant of our four-by-four matrix, without calculating a single minor.

UniMath, on the App Store and Google Play.

For your next math exam.
