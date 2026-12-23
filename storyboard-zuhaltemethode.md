# Klausuraufgabe: ∫ (3x+5)/(x²+3x+2) dx mit der Zuhaltemethode (9:16, 60 fps, 106,8 s)

Format „Mathe 2 Klausuraufgabe – Partialbruchzerlegung“. Sprechtext wörtlich aus dem Briefing.
Branch `video/zuhaltemethode`, Code in `src/zm/`, Mathematik mit Assertions in `src/zm/partial.ts`.
Stimme Chris (eleven_v4) → `public/voice/zm-take1.mp3` (89,8 s, 712 Credits), lückenlos geschnitten in `src/zm/timeline.ts`. Text für die Stimme: `src/zm/voice.txt`.
Prüfkomposition `Klausur-Zuhaltemethode-Pruefung` testet alle Morph-Zustände auf Breite, Ränder und Zeitfolge.

## Mathematik (exakt geprüft)

- Nenner: 1 · 2 = 2 und 1 + 2 = 3, also x² + 3x + 2 = (x+1)(x+2)
- Ansatz: (3x+5)/((x+1)(x+2)) = A/(x+1) + B/(x+2)
- A, Rest nach dem Zuhalten von x+1, bei x = −1: (3·(−1)+5)/(−1+2) = (−3+5)/1 = 2/1 = 2
- B, Rest nach dem Zuhalten von x+2, bei x = −2: (3·(−2)+5)/(−2+1) = (−6+5)/(−1) = (−1)/(−1) = 1
- Begründung: 3x+5 = A(x+2) + B(x+1). Bei x = −1 steht 2 = A·1 + B·0, also A = 2.
- Hook: 3x+5 = (A+B)x + 2A+B, also A+B = 3 und 2A+B = 5. A = 2, B = 1 erfüllt beide Gleichungen.
- Ergebnis: 2 ln|x+1| + ln|x+2| + C
- Probe: Die Ableitung 2/(x+1) + 1/(x+2) ergibt auf gemeinsamem Nenner genau (3x+5)/(x²+3x+2). Zusätzlich numerisch auf vier Intervallen geprüft, auch links der Polstellen, wo die Betragsstriche zählen.

## Sprechtext

Für diese Mathe-zwei-Klausuraufgabe würdest du normalerweise ein ganzes Gleichungssystem lösen. Dabei reicht es, wenn du einfach einen Teil des Bruchs zuhältst.

Als Erstes zerlegen wir den Nenner in seine Linearfaktoren.

Dafür suchen wir zwei Zahlen, die miteinander multipliziert zwei und addiert drei ergeben. Das sind eins und zwei.

Jetzt zerlegen wir den Bruch in zwei einfachere Brüche mit den unbekannten Koeffizienten A und B.

Und genau diese beiden Zahlen bestimmen wir jetzt mit der sogenannten Zuhaltemethode.

Um A zu bestimmen, halten wir im ursprünglichen Bruch einfach den Faktor X plus eins zu.

Jetzt setzen wir genau den Wert ein, bei dem dieser Faktor null wird. Also minus eins.

Damit erhalten wir minus drei plus fünf, geteilt durch minus eins plus zwei. Und das ergibt zwei.

Für B machen wir genau das Gleiche. Diesmal halten wir X plus zwei zu.

Die zugehörige Nullstelle ist minus zwei.

Wir setzen ein und erhalten minus eins geteilt durch minus eins. Also eins.

Aber warum funktioniert das überhaupt? Multiplizieren wir die Gleichung mit dem gemeinsamen Nenner, sehen wir sofort, dass beim Einsetzen der Nullstelle jeweils ein ganzer Term wegfällt.

Jetzt müssen wir nur noch die beiden einfachen Brüche integrieren. Und dafür brauchen wir jeweils nur den natürlichen Logarithmus.

Integrationskonstante ergänzen und fertig.

UniMathe im App- und Play Store – für deine nächste Matheklausur.

## Farben

Blau: Faktor (x+1) und A · Gelb: Faktor (x+2) und B · Türkis: eingesetzte Werte −1 und −2 · Grün: Ergebnisse 2 und 1, Endergebnis · Weiß: alles andere.

## Die Abdeckung

Eine Platte in der Farbe des Faktors, leicht durchscheinend, mit Schatten.

1. Sie gleitet von der Seite über den Faktor. Er schimmert zuerst durch, dann ist er ganz verdeckt.
2. Die Platte bleibt liegen, solange gerechnet wird. Der Nenner behält also seine Form, und man sieht, was fehlt.
3. Auf der Platte steht dann die Nullstelle: x + 1 = 0, darunter x = −1. So gehört der Wert sichtbar zu genau diesem Faktor.
4. Die türkise −1 fliegt von der Platte zu allen offenen x gleichzeitig. Eingesetzt wird erst in den Rest A = (3x+5)/(x+2), der darunter steht, nie in den vollständigen Bruch.
5. Nach dem Ergebnis gleitet die Platte wieder weg, der Faktor ist unverändert da.

Bei B läuft genau dasselbe in Gelb ab.

## Aufteilung der Bühne

Eine Bühne für das ganze Video. Text nur in y 300–1500 und x < 940.

| Bereich | y | Inhalt |
|---|---|---|
| Aufgabe | 300–400 | das Integral, bleibt ab Szene 2 stehen |
| Bruch | 430–720 | der faktorisierte Bruch, groß, mit der Abdeckung |
| Rechnung | 750–1010 | immer nur eine Rechenzeile, die sich umformt |
| Ansatz | 1050–1250 | = A/(x+1) + B/(x+2), hier rasten die Ergebnisse ein |
| Untertitel | 1300–1392 | wie im DI-Video |
| App-Pille | 1410–1490 | Logo · UniMathe · App Store & Google Play, ab dem ersten Frame bis zum CTA |

## Ablauf

| Szene | Bild |
|---|---|
| 1 Hook | Erster Frame: „MATHE 2 KLAUSURAUFGABE“, „Partialbruchzerlegung“ und groß das Integral. Darunter wachsen die vier Zeilen des Koeffizientenvergleichs. Bei „zuhältst“ verschwinden sie, der Nenner wird zu (x+1)(x+2), und die blaue Platte schiebt sich über x+1. Kein Ergebnis zu sehen. |
| 2 Nenner | Die Platte gleitet weg, der Nenner steht wieder als x² + 3x + 2 da und leuchtet. Darunter 1 · 2 = 2 und 1 + 2 = 3, je eine Linie zur 2 und zur 3 im Nenner. Die 1 und die 2 wandern in die Klammern (x+1)(x+2). |
| 3 Ansatz | Kopien der Faktoren gleiten nach unten in zwei eigene Nenner, A und B erscheinen darüber. Bei „Zuhaltemethode“ kurz die Überschrift „DIE ZUHALTEMETHODE“, darunter „Heaviside-Methode“. |
| 4 A | x+1 leuchtet, die Platte deckt ihn zu. Der Rest gleitet als A = (3x+5)/(x+2) nach unten. Bei „null wird“ erscheint auf der Platte x + 1 = 0, dann x = −1. Die −1 fliegt zu beiden x. (3·(−1)+5)/(−1+2) → (−3+5)/1 → 2/1 → 2. Die grüne 2 wandert an die Stelle von A. |
| 5 B | Gleicher Ablauf in Gelb mit x + 2 = 0, x = −2: (3·(−2)+5)/(−2+1) → (−6+5)/(−1) → (−1)/(−1) → 1. Danach groß die ganze Gleichung mit 2/(x+1) + 1/(x+2), das Bild zum Abspeichern. |
| 6 Warum | A/(x+1) + B/(x+2) mal gemeinsamer Nenner wird zu 3x+5 = A(x+2) + B(x+1). x = −1 einsetzen: 2 = A·1 + B·0. Der Term B·0 schrumpft zur Null und verschwindet, es bleibt 2 = A. Darunter: „Direkt anwendbar bei verschiedenen einfachen Linearfaktoren.“ |
| 7 Integrieren | ∫ (2/(x+1) + 1/(x+2)) dx teilt sich in zwei Integrale, die 2 rutscht nach vorn. Kurz die Regel ∫ 1/(x+a) dx = ln\|x+a\| + C. Dann wird jeder Bruch einzeln zum Logarithmus. „+ C“ kommt bei „Integrationskonstante“, dann der grüne Rahmen. |
| 8 CTA | Altes Design wie im DI-Video: Logo, sofort „UniMathe“, darunter „Im App Store & bei Google Play“. Höchstens 5 s. |

## Ton

- Stimme lückenlos an den leisesten Pausenstellen geschnitten.
- Eigene Musik im üblichen Schema, läuft bis zum Ende durch.
- Leise Effekte aus `public/sfx/`: sanftes Wischen beim Abdecken, Ticken beim Einsetzen, Einrasten bei A, B und beim Rahmen.

## Abweichungen vom Briefing

- **Länge:** Der wörtliche Text hat rund 1.440 Zeichen, fast genau so viele wie beim DI-Video (92,5 s Stimme, 101,6 s Video). Die Aufnahme ist 89,8 s lang, mit Pausen für die Rechenschritte wird das Video 106,8 s statt 75–90 s.
- **CTA:** Store-Zeile als Text statt offizieller Badges, wie im abgenommenen DI-Video. Die Badge-Dateien liegen nicht im Projekt.
- **Reihenfolge in Szene 4 und 5:** erst zuhalten, dann die Nullstelle zeigen. So sagt es der Sprechtext, und so kann nie der Eindruck entstehen, dass x = −1 in den vollständigen Bruch eingesetzt wird.

## Stand v2

- In Szene 6 bleibt die Gleichung 3x+5 = A(x+2) + B(x+1) stehen, eingesetzt wird in einer Kopie darunter, zweizeilig, damit nichts zu breit wird. Unter 2 = A steht „genau wie beim Zuhalten“.
- Vor A und B stehen kurz leere Kästchen in den Zählern, bis die Stimme die Namen nennt.
- Musik `tools/music-zm.mjs` → `public/music-zm.wav`. Render: `out/klausur-zuhaltemethode-v2.mp4`.
- v2: In v1 lag zusätzliche Stille an zwei Stellen mitten im Wort („sof|ort“, „erhalten minus“). Jetzt gibt es sie nur noch in Satzpausen ab 0,5 s, `timeline.ts` bricht sonst ab. Die Wortmarken sind gemessen statt geschätzt.
