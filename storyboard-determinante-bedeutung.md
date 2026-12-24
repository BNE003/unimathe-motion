# Was ist eigentlich eine Determinante? (9:16, 60 fps, 117,1 s)

Erklärvideo „Die geometrische Bedeutung verständlich erklärt“. Sprechtext wörtlich aus dem Briefing.
Branch `video/determinante-bedeutung`, Code in `src/db/`, Mathematik mit Assertions in `src/db/linear.ts`.
Stimme Chris (eleven_v4) → `public/voice/db-take1.mp3` (108,2 s, 907 Credits), geschnitten in `src/db/timeline.ts`. Text für die Stimme: `src/db/voice.txt`.

## Mathematik (geprüft)

- A = (3 1; 1 2): det = 3·2 − 1·1 = 5, Ecken (0,0), (3,1), (4,3), (1,2)
- Fläche unabhängig nachgerechnet: Rechteck 4·3 minus 2·1,5 (Dreiecke) minus 2·1 (Dreiecke) minus 2·1 (Quadrate) = 5
- B = (−2 0; 0 1): det = −2, Fläche 2, Orientierung umgekehrt
- C = (2 4; 1 2): det = 2·2 − 4·1 = 0, (4,2) = 2·(2,1), Bild ist die Gerade y = x/2
- P = (2,0) und Q = (0,1) landen beide auf (4,2)
- Jedes Zwischenbild ist eine echte lineare Abbildung. Der Weg nach C ist so gewählt, dass die Fläche gleichmäßig von 1 auf 0 fällt (det = 1 − s).

## Farben

e₁/1. Spalte blau · e₂/2. Spalte gelb · ursprüngliche Fläche blau transparent · abgebildete Fläche türkis · det > 0 grün · det < 0 orange · det = 0 rot

## Szenen

1. **Hook (0–8 s):** Titel ab Bild 0, Matrix A, beide Diagonalen, det(A) = 5; Gitter schert und fällt kurz zu einer Geraden zusammen
2. **Einheitsquadrat (8–18 s):** e₁, e₂, Seiten 1, 1·1 = 1
3. **Spalten = Ziele (18–34 s):** Spalten fliegen als Bilder von e₁ und e₂ in die Rechnung, gestrichelte Ziele, dann verformt sich das ganze Gitter
4. **Fläche 5 (34–48 s):** vorher 1, nachher 5 über das umschließende Rechteck, det-Rechnung, die 5 fliegt in die Fläche, Kreis → Ellipse × 5
5. **Negativ (48–68 s):** „Fläche = −2?“, F wird gespiegelt, Drehsinn gegen/im Uhrzeigersinn, |det(B)| = 2
6. **Null (68–99 s):** Zusammenfallen auf y = x/2 mit Flächenzähler 1 → 0, 2D → 1D, P und Q verschmelzen, Rückweg mit „?“, det(C) = 0 ⇕ keine inverse Matrix
7. **Übersicht (99–112 s):** drei Karten als Spickzettel, dann Würfel → Spat, 2D → Flächeninhalt, 3D → Volumen
8. **CTA (112–117 s):** altes CTA-Design, App-Name zuerst

## Sprechtext

Du kannst wahrscheinlich die Determinante einer Matrix berechnen. Aber weißt du eigentlich, was diese Zahl bedeutet?

Warum ausgerechnet fünf? Um das zu verstehen, stellen wir uns zunächst ein ganz normales Quadrat vor.

Beide Seiten haben die Länge eins. Der Flächeninhalt beträgt also ebenfalls eins.

Eine Matrix kannst du dir als eine Transformation des Raumes vorstellen.

Dabei verrät uns die erste Spalte der Matrix, wo unser erster Basisvektor landet.

Und die zweite Spalte verrät uns, wo der zweite Basisvektor landet.

Und jetzt schau dir an, was mit unserem Quadrat passiert ist.

Aus einer Flächeneinheit sind plötzlich fünf geworden.

Die Fläche ist also genau fünfmal so groß. Und genau das beschreibt der Betrag der Determinante.

Aber Moment mal. Eine Determinante kann doch auch negativ sein. Wie kann eine Fläche negativ werden?

Die Fläche selbst bleibt natürlich positiv. Das Minuszeichen verrät uns, dass sich die Orientierung umgekehrt hat.

In diesem Beispiel hat sich die Fläche verdoppelt und die Figur wurde gleichzeitig gespiegelt.

Und jetzt verstehst du auch, warum eine Matrix mit Determinante null keine Inverse besitzt.

Schau dir an, was bei dieser Matrix passiert.

Der gesamte zweidimensionale Raum wird auf eine einzige Gerade zusammengedrückt. Eine komplette Dimension geht verloren.

Dadurch können verschiedene Punkte plötzlich auf demselben Punkt landen.

Wenn du jetzt zurückgehen möchtest, weißt du nicht mehr, welcher der beiden Punkte ursprünglich gemeint war. Genau deshalb gibt es keine inverse Matrix.

Der Betrag der Determinante beschreibt also, wie sich Flächen verändern. Das Vorzeichen verrät dir etwas über die Orientierung.

Und im dreidimensionalen Raum funktioniert das Gleiche mit Volumen.

UniMathe im App- und Play Store – für deine nächste Matheklausur.
