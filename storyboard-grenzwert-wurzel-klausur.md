# Storyboard: Klausuraufgabe „Grenzwert √(n² + 6n) − n“

Serie „Mathe 1 Klausuraufgabe“, 9:16, 60 fps, 111,6 s.

- Branch `video/grenzwert-wurzel-klausur`, Code `src/gw/`.
- Kompositionen `Klausur-Grenzwert-Wurzel` und `Klausur-Grenzwert-Wurzel-ohneMusik`.

## Aufgabe

Berechne lim_{n→∞} (√(n² + 6n) − n). Ergebnis: 3.

Alle Umformungen und Zahlen stehen in `src/gw/limit.ts` und werden per Assertion geprüft.

## Ablauf

| Zeit (Video) | Sprechtext | Bild |
|---|---|---|
| 0–11 s | Hook (wörtlich aus dem Briefing) | Die Karte steht nur bei „Klausuraufgabe“ mittig und gleitet dann nach oben (y 300). Die Rechenzeile lim(√(n²+6n) − n) steht groß in der Mitte. „↓ ∞“ unter beiden Termen, das Minus leuchtet koralle, „= 3 ?“ erscheint. |
| 11–25 s | ∞ − ∞ ist unbestimmt | „∞ − ∞ = ?“, „unbestimmter Ausdruck“. Dazu (n+5) − n = 5 → 5 und n² − n = n(n−1) → ∞. |
| 25–40 s | Werte für n = 10, 100, 1000 | Eine mitfahrende Zahlengerade, auf der n immer bei x = 200 liegt. Der amber Punkt sitzt bei √(n²+6n), die Rechnung darunter lautet z. B. 12,65 − 10 = 2,65. Danach fährt die Kamera bis n = 100000, der Punkt kriecht an die grüne Marke n + 3. |
| 41–58 s | Konjugiert erweitern, dritte binomische Formel | (√ − n) · (√ + n)/(√ + n), unter dem Bruch „= 1“. Darunter (a − b)(a + b) = a² − b² mit a = √(n²+6n), b = n. |
| 58–66 s | Zähler | (√…)² − n² → n² + 6n − n²; die n² werden gestrichen, es bleibt 6n. |
| 66–78 s | Nenner ausklammern, kürzen | √(n²(1 + 6/n)) → n·√(1 + 6/n) mit der Notiz √(n²) = n (n > 0). Dann n(√(1 + 6/n) + 1), n gegen n gekürzt. |
| 78–88 s | Grenzwert | 6/n → 0. lim entfällt, √(1+0) + 1 → √1 + 1 → 1 + 1 → 2, 6/2 → 3. |
| 88–100 s | Ergebnis, „kein Zufall“ | lim(√(n²+6n) − n) = 3 im grünen Rahmen. Darunter (n+3)² = n² + 6n + 9 und √(n²+6n) = √((n+3)² − 9) ≈ n + 3. |
| 101–112 s | CTA (wörtlich aus dem Briefing) | „Du schreibst bald Mathe 1?“, das Logo wächst zur Mitte, darunter „UniMathe“, drei Häkchen-Pillen und das Suchfeld, in dem „UniMathe“ getippt wird. |

## Farben

| Farbe | Bedeutung |
|---|---|
| amber | √(n²+6n) bzw. a |
| cyan | n bzw. b |
| koralle | konjugierter Teil (Plus), Abstand |
| violett | 6 |
| grün | Ergebnis |

## Ton

- **Stimme:** `public/voice/gw-take1.mp3` (Chris, eleven_v4, 1.569 Credits, 104,7 s).
- **Schnitt:** lückenlos an den leisesten Pausenstellen (`VOICE_PIECES`, wie in Gruppe-Quadrat v3).
- **Musik:** `tools/music-gw.mjs` → `public/music-gw.wav`, Länge aus TOTAL, Lautstärke 0,22.
