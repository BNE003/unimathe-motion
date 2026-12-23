# Klausuraufgabe: Eigenwerte von (4 1 1; 1 3 2; 1 2 3) ohne charakteristisches Polynom (9:16, 60 fps, 120,3 s)

Format „Mathe 1 Klausuraufgabe – Eigenwerte bestimmen“. Sprechtext wörtlich aus dem Briefing.
Branch `video/eigenwerte-ohne-polynom`, Code in `src/ew/`, Mathematik mit Assertions in `src/ew/eigen.ts`.
Stimme Chris (eleven_v4) → `public/voice/ew-take1.mp3` (102,2 s, 819 Credits), geschnitten in `src/ew/timeline.ts`. Text für die Stimme: `src/ew/voice.txt`.

## Mathematik (exakt geprüft)

- Zeilensummen 6, 6, 6, also A·(1,1,1) = 6·(1,1,1) und λ₁ = 6
- Spur 4 + 3 + 3 = 10, also λ₂ + λ₃ = 4
- Sarrus absteigend: 4·3·3 = 36, 1·2·1 = 2, 1·1·2 = 2
- Sarrus aufsteigend: 1·3·1 = 3, 2·2·4 = 16, 3·1·1 = 3
- det(A) = 36 + 2 + 2 − 3 − 16 − 3 = 18, Gegenprobe mit Laplace. Also λ₂ · λ₃ = 3
- λ₂ = 1, λ₃ = 3 (bis auf die Reihenfolge die einzige Lösung)
- Kontrolle: det(A − λI) = −λ³ + 10λ² − 27λ + 18 an 15 Stellen verglichen, 6, 1 und 3 sind Nullstellen. Zu jedem Eigenwert gibt es einen Eigenvektor: (1,1,1), (0,1,−1), (−2,1,1).

## Sprechtext

Für diese Mathe-eins-Klausuraufgabe müsstest du normalerweise ein Polynom dritten Grades lösen. Aber wenn du genau hinschaust, kannst du den ersten Eigenwert direkt ablesen.

Schau dir einmal die einzelnen Zeilen dieser Matrix an.

Vier plus eins plus eins ergibt sechs.

Eins plus drei plus zwei ergibt ebenfalls sechs.

Und auch die letzte Zeile ergibt sechs.

Und jetzt kommt der Trick. Wenn alle Zeilensummen einer Matrix gleich sind, dann ist genau diese Summe ein Eigenwert.

Warum? Multiplizieren wir die Matrix mit einem Vektor aus lauter Einsen, erhalten wir genau denselben Vektor, nur mit sechs multipliziert. Und das ist genau die Definition eines Eigenvektors zum Eigenwert sechs.

Aber wie finden wir jetzt die beiden anderen Eigenwerte? Dafür nutzen wir zwei weitere Eigenschaften.

Die Summe aller Eigenwerte entspricht der Spur der Matrix. Also der Summe ihrer Hauptdiagonale.

Vier plus drei plus drei ergibt zehn. Da wir einen Eigenwert bereits kennen, müssen die beiden anderen zusammen vier ergeben.

Die zweite Eigenschaft ist, dass das Produkt aller Eigenwerte der Determinante entspricht.

Und die berechnen wir mit der Regel von Sarrus.

Wir multiplizieren die drei absteigenden Diagonalen und addieren die Ergebnisse. Anschließend ziehen wir die Produkte der drei aufsteigenden Diagonalen ab.

Damit erhalten wir achtzehn.

Und jetzt bist du dran. Welche beiden Zahlen ergeben addiert vier und multipliziert drei?

Genau. Eins und drei.

Und damit haben wir alle drei Eigenwerte bestimmt, ohne das charakteristische Polynom aufstellen zu müssen.

UniMathe im App- und Play Store – für deine nächste Matheklausur.

## Farben

Blau: λ₁ und jede 6, die dafür steht · Gelb: λ₂ · Türkis: λ₃ · Grün: absteigende Diagonalen und ihre Produkte · Rot: aufsteigende Diagonalen und ihre Produkte · Weiß: alles andere, auch die Zwischenergebnisse 10, 18, 4 und 3.
Die Sechsen der Zeilensummen sind zuerst weiß und werden erst beim Verschmelzen zu λ₁ blau. Haken und Ergebnisrahmen sind grün, tragen aber keine Zahl.

## Aufteilung der Bühne

Text nur in y 300–1500 und x < 940.

| Bereich | y | Inhalt |
|---|---|---|
| Matrix | 330–700 | bleibt das ganze Video an derselben Stelle, das ist die Aufgabe |
| Rechnung | 740–1040 | immer nur eine Rechnung, die sich umformt |
| Merkzeile | 1080–1240 | hier sammeln sich λ₁ = 6, λ₂ + λ₃ = 4 und λ₂ · λ₃ = 3 |
| Untertitel | 1300–1392 | wie im DI-Video |
| App-Pille | 1410–1490 | Logo · UniMathe · App Store & Google Play, ab dem ersten Frame bis zum CTA |

## Ablauf

| Szene | Bild |
|---|---|
| 1 Hook | Erster Frame: „MATHE 1 KLAUSURAUFGABE“, „Eigenwerte bestimmen“ und groß die Matrix. Darunter det(A − λI) = 0, die Determinante wächst daraus, dann das Polynom. Bei „ablesen“ fällt die Rechnung zusammen, die Matrix rückt in die Mitte, ein Lichtstreifen läuft über die drei Zeilen. Kein Ergebnis zu sehen. |
| 2 Trick | Zeile 1 bekommt ein Band, Kopien ihrer drei Zahlen gleiten nach unten zu 4 + 1 + 1 = 6. Die 6 fliegt neben die Zeile. Ebenso Zeile 2 und 3. Dann stehen → 6, → 6, → 6 neben der Matrix, leuchten zusammen auf und verschmelzen zu λ₁ = 6 im blauen Rahmen. Darunter: „Gilt nur, wenn alle Zeilensummen gleich sind.“ Danach wandert λ₁ = 6 in die Merkzeile. |
| 3 Warum | Der Einsen-Vektor schiebt sich rechts neben die Matrix. Ein Band läuft zeilenweise durch, je Zeile entsteht eine 6. Aus (6,6,6) wird die 6 herausgezogen: 6 · (1,1,1). Darunter A v = λ v, A, v und λ stehen genau unter ihren Gegenstücken. λ ist blau wie die 6. |
| 4 Spur | Eine leuchtende Linie zieht durch 4, 3, 3. Die Zahlen gleiten zu Spur(A) = 4 + 3 + 3 = 10. Dann λ₁ + λ₂ + λ₃ = 10, die blaue 6 kommt aus der Merkzeile an die Stelle von λ₁. Auf beiden Seiten − 6, es bleibt λ₂ + λ₃ = 4. Rahmen, ab in die Merkzeile. |
| 5 Determinante | λ₁ · λ₂ · λ₃ = det(A). Zwei Kopien der Spalten schieben sich blasser rechts an die Matrix. Drei grüne Linien ziehen sich nacheinander von links oben nach rechts unten, die drei Zahlen leuchten, darunter entsteht jeweils das Produkt. Dann drei rote Linien von links unten nach rechts oben. Alle sechs Linien stehen kurz zusammen: das Bild zum Abspeichern. Danach 36 + 2 + 2 − 3 − 16 − 3 = 18. Die 6 wird eingesetzt: 6 · λ₂ · λ₃ = 18, geteilt durch 6, λ₂ · λ₃ = 3. Rahmen, Merkzeile. |
| 6 Mitraten | Die beiden Gleichungen wachsen aus der Merkzeile in die Mitte. λ₂ und λ₃ werden zu einem gelben und einem türkisen Kästchen mit „?“. Zwei Sekunden Pause mit Fortschrittsbalken. Bei „Genau“ drehen sich beide Kästchen gleichzeitig um: 1 und 3. Zwei grüne Haken. |
| 7 Ergebnis | Matrix oben, darunter λ₁ = 6, λ₂ = 1, λ₃ = 3 im gemeinsamen Rahmen. Dazu die drei Merksätze, jeder mit seiner Rechnung: gleiche Zeilensummen → Eigenwert (6 = 6 = 6), Spur → Summe (6 + 1 + 3 = 10), Determinante → Produkt (6 · 1 · 3 = 18). Bleibt gut zwei Sekunden stehen. |
| 8 CTA | Altes Design wie im DI-Video: Logo, sofort „UniMathe“, darunter „Im App Store & bei Google Play“. Höchstens 5 s. |

## Die Sarrus-Linien

- Die Linien werden aus denselben Feldern gezeichnet, aus denen `eigen.ts` die Produkte rechnet. Linie und Rechnung können also nicht auseinanderlaufen.
- Jede Linie läuft durch die Mittelpunkte ihrer drei Zahlen, hinter den Ziffern, damit nichts durchgestrichen aussieht.
- Während eine Linie gezogen wird, dimmt der Rest. Fertige Linien bleiben schwach stehen.
- Die Produkte stehen in zwei Spalten: links grün, rechts rot mit Minus davor.

## Ton

- Stimme lückenlos, zusätzliche Stille nur an Satzenden mit natürlicher Pause ab 0,4 s, sonst bricht `timeline.ts` ab. Wortzeiten werden gemessen.
- Eigene Musik im üblichen Schema, läuft bis zum Ende durch, auch in der Denkpause.
- Leise Effekte aus `public/sfx/`: Zeilen markieren, Diagonalen ziehen, Kästchen auflösen.

## Abweichungen vom Briefing

- **Länge:** Der wörtliche Text hat rund 1.650 Zeichen, das DI-Video hatte 1.457. Die Aufnahme ist 102,2 s lang, mit Denkpause und Rechenschritten wird das Video 120,3 s statt 80–95 s.
- **CTA:** Store-Zeile als Text im alten Design statt offizieller Badges, wie in den letzten beiden abgenommenen Videos.
- **Hinweis zur Einschränkung:** „Gilt nur, wenn alle Zeilensummen gleich sind“ steht in Szene 2 sichtbar im Bild, zusätzlich zum Sprechtext.

## Stand v1

- Kompositionen `Klausur-Eigenwerte`, `-Pruefung` (Breite, Ränder, Zeitfolge, Lage der Diagonalen) und `-ohneMusik`. Render: `out/klausur-eigenwerte-v1.mp4`.
- Die Matrix liegt auf einem festen Zahlengitter (`cell`). Bänder, Sarrus-Linien und fliegende Zahlen lesen ihre Lage dort ab.
- Bei Sarrus werden die Klammern zu Determinantenstrichen, die kopierten Spalten gleiten aus den ersten beiden heraus.
- λ₂ · λ₃ = 3 bleibt gleich in der Mitte stehen, statt erst in die Merkzeile zu wandern, weil das Rätsel direkt folgt.
- Musik `tools/music-ew.mjs` → `public/music-ew.wav`.
