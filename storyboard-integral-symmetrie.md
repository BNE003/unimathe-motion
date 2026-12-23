# Klausuraufgabe: ∫₀¹ x⁵/(x⁵+(1−x)⁵) dx durch Symmetrie (9:16, 60 fps, 96,8 s)

Format „Mathe 2 Klausuraufgabe“ mit Multiple-Choice-Einstieg. Sprechtext wörtlich aus dem Briefing.
Branch `video/integral-symmetrie`, Code in `src/sy/`, Mathematik mit Assertions in `src/sy/symmetry.ts`.
Stimme Chris (eleven_v4) → `public/voice/sy-take1.mp3` (76,4 s, 650 Credits), geschnitten in `src/sy/timeline.ts`. Text für die Stimme: `src/sy/voice.txt` (Zahlen ausgeschrieben, x als „X“).

## Mathematik (geprüft)

- f(x) = x⁵/(x⁵+(1−x)⁵), f(0) = 0, f(½) = ½, f(1) = 1, streng steigend, Steigung in der Mitte genau 5
- f(1−x) = (1−x)⁵/((1−x)⁵+x⁵), also f(x) + f(1−x) = 1 für jedes x in [0,1]
- f(0,4) = 0,11636 ≈ 0,116 und f(0,6) = 0,88364 ≈ 0,884, auch die gerundeten Werte ergeben zusammen genau 1
- Integral numerisch 0,5000000000 für die Exponenten 5, 10, 25, 50 und 100
- Die Steigung in der Mitte ist immer gleich dem Exponenten, bei 100 also fast senkrecht. Die Stützstellen liegen deshalb um x = ½ viel dichter.

## Sprechtext

Du sitzt in deiner Mathe-Klausur und hast noch dreißig Sekunden für dieses Integral. Welche Antwort kreuzt du an?

Das Integral sieht ziemlich unangenehm aus. Aber du brauchst dafür keine einzige Stammfunktion.

Schauen wir uns stattdessen einmal an, wie diese Funktion aussieht.

Diese blaue Fläche ist genau das Integral, das wir berechnen wollen.

Und jetzt machen wir etwas Interessantes. Wir ersetzen jedes X durch eins minus X.

Geometrisch bedeutet das, dass wir die Funktion an der Mitte des Intervalls spiegeln.

Durch die Spiegelung verändert sich der Flächeninhalt natürlich nicht.

Aber schau mal, was passiert, wenn wir die beiden Funktionswerte an jeder Stelle addieren.

Egal, welchen Wert wir für X einsetzen, zusammen ergeben sie immer genau eins.

Und auch rechnerisch lässt sich das ganz einfach zeigen.

Wenn wir beide Brüche addieren, erhalten wir im Zähler exakt dasselbe wie im Nenner.

Und damit ist der gesamte Ausdruck gleich eins.

Wir haben also zweimal dieselbe Fläche. Und zusammen ergeben sie ein Quadrat mit dem Flächeninhalt eins.

Eine einzelne Fläche muss deshalb genau ein Halb groß sein.

Und das Verrückte ist, selbst wenn wir aus der Fünf eine Hundert machen, bleibt das Ergebnis genau dasselbe.

UniMathe im App- und Play Store – für deine nächste Matheklausur.

## Farben

Blau: f(x) und ihre Fläche · Gelb: f(1−x) und ihre Fläche · Türkis: Symmetrieachse, wandernde Hilfslinie, x → 1−x · Grün: nur das Ergebnis ½ und Antwort B · Weiß: alles andere.
In den Brüchen sind die Zähler farbig (x⁵ blau, (1−x)⁵ gelb), der gemeinsame Nenner ist weiß.

## Aufteilung der Bühne

Text nur in y 300–1500 und x < 940.

| Bereich | y | Inhalt |
|---|---|---|
| Formel | 310–520 | immer nur eine Formel, zuerst das Integral, dann f(x), dann f(1−x) |
| Einheitsquadrat | 560–1200 | 640 × 640 px, beide Achsen gleich skaliert, bleibt bis Szene 5 an derselben Stelle |
| Untertitel | 1300–1392 | wie in den letzten Videos |
| App-Pille | 1410–1490 | UniMathe · App Store & Google Play, ab dem ersten Frame bis zum CTA |

## Ablauf

| Szene | Bild |
|---|---|
| 1 Hook | Erster Frame: „MATHE 2 KLAUSURAUFGABE“ und groß das Integral. A 1/5, B 1/2 und C 1 klappen schnell nacheinander auf. Mit „Welche Antwort“ startet ein Ring, der in drei Sekunden abläuft: 3, 2, 1, mit leisem Ticken. Die Antwort bleibt offen. |
| 2 Funktion | Die Antworten klappen zu. Aus dem Integral lösen sich ∫ und dx, der Bruch bleibt stehen und wird zu f(x) = … Darunter wächst das Einheitsquadrat, die blaue Kurve zeichnet sich von (0,0) über (½,½) nach (1,1), die Fläche füllt sich darunter. |
| 3 Spiegelung | Die Fläche bekommt ihr „I“. Dann wird oben jedes x einzeln durch 1−x ersetzt, im Nenner entsteht 1−(1−x) und klappt sichtbar zu x zusammen. Unten zeichnet sich die türkise Achse bei x = ½. Eine gelbe Kopie von Kurve und Fläche löst sich vom Blau und klappt wie eine Buchseite um die Achse. Blau bleibt als Kurve mit blasser Fläche stehen. Danach stehen beide Flächen kurz getrennt nebeneinander, jede mit „I“, dazwischen ein Gleichheitszeichen. |
| 4 Aha | Beide Kurven in einem Quadrat, die Flächen treten zurück. Die türkise Linie wandert von links nach rechts und hält bei x = 0,4, 0,5 und 0,6. Dort steht der blaue Wert als Strecke, die gelbe Strecke hebt sich und setzt sich genau obendrauf: 0,116 + 0,884 = 1, 0,5 + 0,5 = 1, 0,884 + 0,116 = 1. Die Spitze trifft jedes Mal dieselbe Linie bei 1. Dann passiert das überall: Viele gelbe Streifen heben sich in einer Welle von links nach rechts um die Höhe der blauen Kurve. Die Lücken schließen sich, das Quadrat ist voll und leuchtet einmal auf. |
| 5 Rechnung | Das volle Quadrat wird kleiner und rückt nach oben. Darunter f(x) + f(1−x), daraus die beiden Brüche. Im gelben Nenner tauschen die Summanden die Plätze, beide Nenner leuchten auf. Die Bruchstriche wachsen zu einem zusammen: x⁵ + (1−x)⁵ über x⁵ + (1−x)⁵. Zähler und Nenner leuchten gleichzeitig, der Bruch wird zu 1. |
| 6 Auflösung | Bei „zweimal dieselbe Fläche“ kurz die Substitution: u = 1−x, du = −dx, das Minus dreht die Grenzen von 1…0 zurück auf 0…1, beide Integrale heißen I. Dann wächst das Quadrat wieder, beide Flächen tragen „I“, an den Seiten steht 1. Dazu I + I = 1, 2I = 1, I = ½. Das ganze Integral = ½ in der grünen Box, darunter A, B, C mit grünem Haken bei B. |
| 7 Twist | Das Integral bleibt oben, alle Exponenten laufen gemeinsam 5 → 10 → 25 → 50 → 100. Die Grenze zwischen Blau und Gelb wird im selben Takt steiler, die beiden „I = ½“ bleiben stehen. Einblendung: „Gilt für jeden positiven Exponenten.“ |
| 8 CTA | Altes Design: Logo, sofort „UniMathe“, darunter „Im App Store & bei Google Play“. Höchstens 5 s. |

## Drei Bewegungen, die man nicht verwechseln darf

- **Spiegeln** ist ein Umklappen um die türkise Achse. Nur hier dreht sich etwas.
- **Verschieben** geht immer genau senkrecht nach oben. Die Streifen behalten ihre Höhe.
- **Addieren** steht als Rechnung daneben, erst wenn die gelbe Strecke auf der blauen sitzt.

Kurve, Flächen, Strecken und Zahlen kommen alle aus derselben Funktion in `symmetry.ts`.

## Ton

- Stimme lückenlos, zusätzliche Stille nur an Satzenden. Wortzeiten werden gemessen.
- Eigene Musik im üblichen Schema, läuft bis zum Ende durch, auch im Countdown.
- Leise Effekte aus `public/sfx/`: Countdown, Umklappen, Zusammensetzen der Flächen, Auflösung.

## Abweichungen vom Briefing

- **Länge:** 96,8 s statt 75–90 s. Countdown, die drei Beispielwerte und die Rechnung brauchen zusätzlich zum Sprechtext Zeit.
- **CTA:** Store-Zeile als Text im alten Design statt offizieller Badges, wie in den letzten abgenommenen Videos.
- **Substitution:** steht am Anfang von Szene 6 statt am Ende von Szene 5. Dort sagt die Stimme gerade „zweimal dieselbe Fläche“, und es entsteht keine stumme Wartezeit.

## Stand v1

- Kompositionen `Klausur-Symmetrie`, `-Pruefung` (Breite, Ränder, Zeitfolge) und `-ohneMusik`. Render: `out/klausur-symmetrie-v1.mp4`.
- Die drei Antworten stehen als Karten nebeneinander, der Countdown-Ring darunter.
- Die Quadratseite wechselt je nach Szene zwischen 270 und 640 px, beide Achsen haben immer denselben Maßstab.
- Nach x = 0,6 fährt die Linie noch einmal durch das ganze Intervall, die gestapelten Strecken enden dabei immer bei 1.
- Die gelben Streifen werden punktweise um f(x) angehoben. Nach der Bewegung füllen sie exakt den Bereich zwischen Kurve und 1.
- Beim Bestimmen von I wandert die 2 aus 2I = 1 unter den Bruchstrich.
- Die Fläche der gezeichneten Kurve wird mit genau den gezeichneten Stützstellen geprüft (0,5 für alle fünf Exponenten).
- Musik `tools/music-sy.mjs` → `public/music-sy.wav`.
