# Storyboard UR-V1 (In-App, 16:9, Deutsch)

Quelle: `konzepte/videoplan/la-untervektorraeume.md` im App-Repo. Design „Blaupause“ (`src/ds/`), Stimme Chris, keine Musik.

## Abweichungen vom Plan

- Der Schluss nimmt als eine Messung (2, 3, 4) und hängt daran Pfeile aus E, passend zum Sprechtext, statt der Kopie um (0, 0, −1).
- Die Bilanz mit Leck heißt z = x + y − d, d läuft sichtbar von 0 bis 1.

### UR-V1 · Das Leck (≈ 1:50)

**Bild:**
1. **Der Knoten:** Zwei Rohre münden in ein drittes, Zahlen an den Leitungen. Darunter entsteht ein Raum mit den Achsen $x$, $y$, $z$. Der Zustand $(2, 3, 5)$ wird zu einem blauen Pfeil, $(4, 1, 5)$ zum zweiten.
2. **Dicht:** Um die Pfeile wächst die Ebene $z = x + y$, sie geht durch den Ursprung. Die beiden Pfeile werden addiert, die Spitze $(6, 4, 10)$ landet auf der Ebene und wird grün.
3. **Das Leck geht auf:** Ein Regler $d$ läuft langsam von $0$ auf $1$. Am Knoten tropft es. Die Ebene sinkt parallel um $d$, die beiden Pfeilspitzen sinken mit. Am Ursprung öffnet sich eine Lücke. Die Summe ist während dieser Fahrt ausgeblendet.
4. **Mitdenken:** Wo ist die Summe jetzt? Drei Sekunden Stille mit Ring.
5. **Doppelt:** Die Summe erscheint bei $(6, 4, 8)$, orange, unter der Ebene. Die Ebene hat dort die Höhe $9$. Zwei Maßbänder nebeneinander: Die Ebene ist um $1$ gesunken, die Summe um $2$. Der Regler fährt hin und her, der Abstand ist immer genau $d$.
6. **Die Differenz:** Ein gelber Pfeil von der ersten Spitze zur zweiten. Er wird kopiert und an den Ursprung geschoben: $(2, -2, 0)$. Der Regler fährt noch einmal hin und her. Die Ebene hebt und senkt sich, der kopierte Pfeil rührt sich nicht. Unter ihm erscheint blass die dichte Ebene $E$, er liegt genau darin.
7. **Schluss:** Die Leckebene als Kopie von $E$, um einen einzigen Pfeil $(0, 0, -1)$ verschoben. Einblendung: „eine Messung plus $E$“.

**Zahlen:**
- Mit Leck $d$ gilt $z = x + y - d$. Die Zustände sind $a = (2, 3, 5 - d)$ und $b = (4, 1, 5 - d)$.
- Die Summe ist $(6, 4, 10 - 2d)$. Die Ebene hat über $(6, 4)$ die Höhe $10 - d$. Die Summe liegt also um $d$ darunter.
- Bei $d = 1$: $a = (2, 3, 4)$, $b = (4, 1, 4)$, Summe $(6, 4, 8)$, Ebene bei $9$. Das sind die Zahlen aus der Grafik `sspPipes`.
- $b - a = (2, -2, 0)$ für jedes $d$, und $2 + (-2) = 0$, also liegt die Differenz in $E$.
- $(0, 0, -1)$ liegt auf der Leckebene, denn $0 + 0 - 1 = -1$. In der Lektion heißt der Punkt $(1, 0, 0)$. Beide sind erlaubt, denn ihre Differenz $(1, 0, 1)$ liegt in $E$.

**Sprechertext:**
```text
Zwei Rohre münden in ein drittes. Zwei Liter und drei Liter fließen hinein, fünf fließen hinaus. Dieser Zustand ist ein Pfeil im Raum. Vier und eins hinein, fünf hinaus, das ist ein zweiter.

Alle möglichen Zustände zusammen bilden eine Ebene, und sie geht durch den Ursprung. Addieren wir die beiden Pfeile, landen wir wieder auf der Ebene. Zehn hinein, zehn hinaus.

Jetzt bekommt der Knoten ein Leck. Langsam geht Wasser verloren, bis zu einem Liter pro Minute. Hinaus kommt weniger, also sinkt die ganze Ebene. Beide Zustände sinken mit. Und wo liegt jetzt ihre Summe?

Unter der Ebene. Jeder der beiden Pfeile hat einen Liter verloren, der Summe fehlen also zwei. Die Ebene ist aber nur um einen gesunken. Egal wie klein das Leck ist: Die Summe sinkt immer doppelt so weit. Nur wenn gar nichts verloren geht, passt beides zusammen.

Ist damit alles Rechnen vorbei? Schau auf den Weg vom ersten Zustand zum zweiten. Beiden fehlt dasselbe, also fällt es beim Abziehen weg. Die Ebene hebt und senkt sich, aber der Unterschied rührt sich nicht. Er liegt immer in der alten, dichten Ebene.

Darum genügt eine einzige Messung. Alle anderen Zustände bekommst du, indem du einen Pfeil aus der dichten Ebene dazuzählst. So eine verschobene Ebene heißt affiner Raum. Sie ist kein Untervektorraum, aber sie hat einen im Gepäck.
```
Pausen nach „zehn hinaus.“, „jetzt ihre Summe?“ (3 s), „rührt sich nicht.“
