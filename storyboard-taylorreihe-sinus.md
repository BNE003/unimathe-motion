# Taylorreihe: Sinus aus Potenzen (9:16, 72,9 s)

Aha-Video, Sprechtext des Nutzers wörtlich. Stimme Chris (eleven_v4), `public/voice/tay-take1.mp3` (67,2 s, 566,5 Credits).
Code in `src/tay/`, Mathematik mit Assertions in `src/tay/series.ts`. Branch `video/taylorreihe-sinus`.

Roter Faden: Der Rechner zeigt sin(1) = 0,8414709848 (RAD). Die Teilsumme wird bei x = 1 mitgezählt und rastet ab x¹³/13! auf allen zehn Stellen ein.

| Zeit | Sprechtext | Bild |
|---|---|---|
| 0–3,3 | Wie berechnet dein Taschenrechner … | markenloser Rechner, RAD, sin(1) wird getippt, Ergebnis 0,8414709848 |
| 3,3–10 | Erstaunlicherweise … Potenzen nachbauen | Zoom in die Anzeige → Achsen, blauer Sinus mit Punkt bei x = 1, Anzeige „sin(1) = …“; Zeitraffer: Teilsummen bis Grad 25 schnappen auf den Sinus, Zeile x, x³, x⁵, x⁷, … |
| 10–18 | Beginnen wir mit f(x) = x … erstaunlich ähnlich | Formel f(x) = x, Gerade wächst aus dem Ursprung; grüne Deckungszone (Abweichung < 0,01) bei ±0,39, „nahezu identisch“ |
| 18–23 | Doch je weiter … Unterschied | Fläche zwischen Gerade und Sinus koralle schraffiert |
| 23–36 | − x³/3! … + x⁵/5! … | neuer Term violett, Kurve verformt sich fließend; Zone ±1,04 → ±1,76; f(1) = 0,8333333333 → 0,8416666667 |
| 36–42 | Mit jedem weiteren Term … immer größer | − x⁷/7!, Zone ±2,50, f(1) = 0,8414682540 |
| 42–48,5 | Führen wir diesen Prozess unendlich oft fort … exakt die Sinusfunktion | Zeitraffer x⁹/9! … x²⁵/25!, Kamera zoomt heraus, Zone wandert nach außen (±9,25), ab Grad 13 alle zehn Stellen ✓; f(x) wird zu sin x |
| 48,5–50,8 | Das nennt man eine Taylorreihe | Titel „Taylorreihe“ und Σ (−1)ᵏ x²ᵏ⁺¹/(2k+1)! |
| 50,8–59 | Aus einfachen Potenzen … Exponentialfunktion oder den Kosinus | Formelzeilen rücken hoch; eˣ = 1 + x + x²/2! + … und cos x = 1 − x²/2! + … bauen sich aus Teilsummen auf |
| 59–64,7 | Komplizierte Mathematik … Rechenoperationen | Fäden aller Teilsummen laufen auf die drei Kurven zusammen, Operatoren leuchten |
| 64,7–72,9 | Wenn du höhere Mathematik … UniMathe – für iOS und Android | Logo wächst aus der Ecke in die Mitte, „UniMathe“, „Für iOS & Android“, Kurven gedimmt im Hintergrund |

Musik `tools/music-tay.mjs` → `public/music-tay.wav` (übliches Schema), Untertitel bis vor den CTA.
