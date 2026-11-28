# In-App-Demo „Eigenvektoren“ (Designsystem „Blaupause“, 16:9)

Stand: v1 ohne Stimme, 80 s. Code `src/iv/`, Designsystem `src/ds/` (siehe `src/ds/README.md`).

## Mathematik

**2D:** A = (2 1; 1 2)
- A(1,1) = 3·(1,1)
- A(1,−1) = 1·(1,−1)
- Der Einheitskreis wird zur Ellipse mit den Halbachsen 3 und 1.

**3D:** B = (2 1 0; 1 2 0; 0 0 2), symmetrisch
- Eigenwerte 3, 1, 2 mit den Eigenvektoren (1,1,0), (1,−1,0), (0,0,1).
- Die Einheitskugel wird zum Ellipsoid, die Halbachsen liegen entlang der Eigenvektoren und haben die Längen λᵢ.
- Die Prüfungen stehen in `src/iv/math.ts`.

## Ablauf

| Zeit | Teil | Bild |
|---|---|---|
| 0–7 s | Titel | Markenfläche. Der Marker wischt hinter „nicht verdreht“, ein gelber Pfeil erscheint. Das Raster zoomt von 75 auf 150 px, die Bühne wächst kreisförmig aus dem Ursprung. Das Raster wird zum Koordinatengitter. |
| 7–12 s | Formel | A erscheint, die Leitfrage `A v = λ v` baut sich Teil für Teil auf: „Welche Vektoren bleiben auf ihrer Geraden?“ |
| 12–31 s | 2D | 16 Pfeile auf dem Einheitskreis, gestrichelte Ursprungsgeraden. A wirkt, das Gitter verformt sich. Zwei Richtungen bleiben auf ihrer Geraden (Gelb, Mint). Die Faktoren ×3 und ×1 fliegen in die Gleichungen, λ wird markiert. |
| 31–41 s | 2D → 3D | Zurück zur Ausgangslage. Die Kamera kippt, das Gitter sinkt zum Boden, die z-Achse wächst, die Matrix wird per TexMorph von 2×2 zu 3×3. |
| 41–58 s | Kamerafahrt | Glaskugel mit 14 Pfeilen. B wirkt, die Kugel wird zum Ellipsoid, die Kamera fährt zurück und kreist 90°. Drei Richtungen leuchten auf (Gelb, Mint, Lavendel). |
| 58–70 s | Erkenntnis | ×3, ×1, ×2 an den Halbachsen fliegen in `B vᵢ = λᵢ vᵢ`. Merksatz „Bei symmetrischen Matrizen … Hauptachsen …“. |
| 70–80 s | Zusammenfassung | Markenfläche mit drei Chips, am Ende das Logo klein. |
