# Klausuraufgabe: ∫ x³·e²ˣ dx mit der DI-Methode (9:16, 60 fps, 101,6 s)

Format „Mathe 1 Klausuraufgabe – Partielle Integration“. Sprechtext wörtlich aus dem Briefing.
Branch `video/di-methode`, Code in `src/di/`, Mathematik mit Assertions in `src/di/integral.ts`.
Stimme Chris (eleven_v4) → `public/voice/di-take1.mp3` (92,5 s, 721 Credits), lückenlos geschnitten in `src/di/timeline.ts`. Text für die Stimme: `src/di/voice.txt`.
Prüfkomposition `Klausur-DI-Methode-Pruefung` testet alle Morph-Zustände auf Breite, Ränder und Zeitfolge.

## Mathematik (exakt mit Brüchen geprüft)

| Vorzeichen | D | I |
|---|---|---|
| + | x³ | e²ˣ |
| − | 3x² | ½ e²ˣ |
| + | 6x | ¼ e²ˣ |
| − | 6 | ⅛ e²ˣ |
| + | 0 | 1/16 e²ˣ |

- Pfeile (D in Zeile k mal I in Zeile k + 1, Vorzeichen aus Zeile k):
  - x³ · ½ e²ˣ = ½ x³e²ˣ
  - −3x² · ¼ e²ˣ = −¾ x²e²ˣ
  - 6x · ⅛ e²ˣ = 6/8 xe²ˣ = ¾ xe²ˣ
  - −6 · 1/16 e²ˣ = −6/16 e²ˣ = −⅜ e²ˣ
- Ergebnis: e²ˣ (x³/2 − 3x²/4 + 3x/4 − 3/8) + C
- Probe: Ist p die Klammer, dann gilt 2p + p′ = x³. Die Ableitung des Ergebnisses ist also genau x³e²ˣ. Zusätzlich numerisch auf drei Intervallen geprüft.
- Klassische Zeilen im Hook (jede numerisch geprüft):
  - ∫ x³e²ˣ dx = x³·½e²ˣ − ∫ 3x²·½e²ˣ dx
  - ∫ 3x²·½e²ˣ dx = 3x²·¼e²ˣ − ∫ 6x·¼e²ˣ dx
  - ∫ 6x·¼e²ˣ dx = 6x·⅛e²ˣ − ∫ 6·⅛e²ˣ dx

## Sprechtext

Für diese Mathe-eins-Klausuraufgabe müsstest du normalerweise dreimal partiell integrieren. Mit diesem Trick reicht eine einzige Tabelle.

Das Ganze nennt sich D-I-Methode. D steht für Differenzieren und I für Integrieren.

Das Polynom schreiben wir nach links und die Exponentialfunktion nach rechts.

Auf der linken Seite leiten wir jetzt einfach so lange ab, bis wir bei null angekommen sind.

Aus X hoch drei wird drei X Quadrat, dann sechs X, dann sechs und schließlich null.

Auf der rechten Seite machen wir genau das Gegenteil. Wir integrieren immer wieder.

Die Stammfunktion von E hoch zwei X ist ein Halb E hoch zwei X.

Und weil wir bei jeder weiteren Integration wieder durch zwei teilen, entstehen ein Viertel, ein Achtel und schließlich ein Sechzehntel.

Jetzt starten wir links mit einem Plus und wechseln in jeder Zeile das Vorzeichen.

Und jetzt kommt der eigentliche Trick. Wir multiplizieren einfach diagonal nach rechts unten und übernehmen das jeweilige Vorzeichen.

Also X hoch drei mal ein Halb E hoch zwei X.

Minus drei X Quadrat mal ein Viertel E hoch zwei X.

Plus sechs X mal ein Achtel E hoch zwei X.

Und minus sechs mal ein Sechzehntel E hoch zwei X.

Jetzt nur noch kürzen, E hoch zwei X ausklammern und die Integrationskonstante ergänzen.

Und schon haben wir dreimal partiell integriert, ohne einmal die lange Formel hinschreiben zu müssen.

UniMathe im App- und Play Store – für deine nächste Matheklausur.

## Farben

Blau: Polynom, Spalte D · Gelb: e²ˣ, Spalte I · Grün: Plus · Rot: Minus · leuchtendes Türkis: nur die diagonalen Pfeile · Weiß: alles andere, auch ausgerechnete Koeffizienten.
Der grüne Rahmen gehört zum Endergebnis. In Szene 4 leuchten die 2 im Exponenten und die ½ kurz weiß auf.

## Aufteilung der Bühne

Eine Bühne für das ganze Video. Text nur in y 300–1500 und x < 940.

| Bereich | y | Inhalt |
|---|---|---|
| Aufgabe | 300–400 | ∫ x³·e²ˣ dx, bleibt ab Szene 2 stehen |
| Tabellenkopf | 430–490 | ± · D · I |
| Tabelle | 490–1050 | fünf Zeilen à 112 px, breiter Abstand zwischen D und I für die Pfeile |
| Lösungsbereich | 1080–1270 | Nebenrechnung, danach die vier Terme in zwei Zeilen |
| Untertitel | 1300–1392 | wie in den letzten Klausurvideos |
| App-Pille | 1410–1490 | Logo · UniMathe · App Store & Google Play, ab dem ersten Frame bis zum CTA |

## Ablauf

| Szene | Bild |
|---|---|
| 1 Hook | Erster Frame: „MATHE 1 KLAUSURAUFGABE“, „Partielle Integration“ und groß ∫ x³·e²ˣ dx. Darunter wachsen die drei klassischen Zeilen, bis es voll wirkt. Bei „Trick“ ziehen sie sich zum Tabellengitter zusammen und vier türkise Diagonalen leuchten auf. Die Zellen sind noch leer, das Ergebnis bleibt offen. |
| 2 DI-Methode | Die Pfeile erlöschen, das Gitter bleibt. Unter D steht kurz „Differenzieren“, unter I „Integrieren“. x³ und e²ˣ gleiten aus dem Integral in die erste Zeile. |
| 3 Differenzieren | Pro Schritt ein kleiner Pfeil nach unten. Der Exponent wandert als Faktor nach vorn und sinkt um eins: 3x², dann 2·3x = 6x, dann 6, dann 0. Um die Null pulst ein Ring. |
| 4 Integrieren | Im Lösungsbereich steht kurz ∫ e²ˣ dx = ½ e²ˣ + C, das ½ e²ˣ gleitet in die Tabelle. Danach pro Zeile ein kleines „· ½“ am Pfeil: ¼, ⅛, 1/16. |
| 5 Vorzeichen | + − + − + erscheinen nacheinander von oben nach unten. |
| 6 Trick | Pro Term immer gleich: Pfeil zeichnet sich diagonal, Vorzeichen und beide Faktoren leuchten, der Rest dimmt. Kopien der Faktoren gleiten nach unten und werden zu einem Term. Am Ende stehen alle vier Pfeile, die volle Tabelle und alle vier Terme zusammen: das Bild zum Abspeichern. |
| 7 Ergebnis | Die Tabelle zieht nach oben weg, die Terme rücken in die Mitte. 6/8 wird zu 3/4, 6/16 zu 3/8. Die vier e²ˣ laufen vor der Klammer zu einem zusammen. „+ C“ erscheint hervorgehoben, dann der grüne Rahmen. Klein darunter: „Besonders hilfreich bei Polynom × Exponential- oder trigonometrischer Funktion“. |
| 8 CTA | Altes Design wie zuletzt: Das Logo wächst aus der Pille zur Mitte, sofort „UniMathe“, darunter „Im App Store & bei Google Play“. Höchstens 5 s. |

## Ton

- Stimme lückenlos an den leisesten Pausenstellen geschnitten.
- Musik im üblichen Schema, läuft bis zum Ende durch.
- Leise Effekte aus `public/sfx/`: Ticken beim Tabellenaufbau, sanftes Wischen bei den Pfeilen, ein Einrasten beim Rahmen.

## Abweichungen vom Briefing

- **Länge:** Der wörtliche Text hat 1.442 Zeichen. Die Aufnahme ist 92,5 s lang, mit Pausen für die Rechenschritte wird das Video 101,6 s statt 75–90 s.
- **CTA:** Store-Zeile als Text statt offizieller Badges, weil die Store-Felder beim Taylor-Video abgelehnt wurden. Die offiziellen Badge-Dateien liegen auch nicht im Projekt.

## Stand v1

- Ableiten und Integrieren laufen je Zeile in zwei ruhigen Schritten: Kopie gleitet nach unten, dann wird umgeformt (x³ → 3x², 3x² → 2·3x → 6x, 6x → 6·1 → 6, ½·½ → ¼ …).
- Beim Wort „diagonal“ erscheinen alle vier Diagonalen gestrichelt als Vorschau, danach wird jede einzeln durchgezogen.
- Das „=“ steht hinter dem Integral, die Ergebniszeile darunter, sonst wäre sie zu breit für die Safe Area.
- Bei „die lange Formel“ erscheint ∫ u·v′ = u·v − ∫ u′·v noch einmal und wird durchgestrichen.
- Musik `tools/music-di.mjs` → `public/music-di.wav`. Render: `out/klausur-di-methode-v1.mp4`.
