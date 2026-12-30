# Storyboard VA-V1 (In-App, 16:9, Deutsch)

Quelle: `konzepte/videoplan/la-vektorraeume.md` im App-Repo. Design „Blaupause“ (`src/ds/`), Stimme Chris, keine Musik.

## Abweichungen vom Plan

- Links bleibt das Foto die ganze Zeit stehen und zeigt live die aktuellen Farben.
- Die Blume hat keinen Stiel, damit genau drei Farbgruppen entstehen (Himmel, Mauer, Blume).

### VA-V1 · Die Wolke an der Wand (≈ 1:40)

**Bild:**
1. **Aus dem Foto in den Würfel:** Das Foto mit der Blume vor der Mauer aus `vspFilter`. Es zerfällt in Bildpunkte, jeder fliegt an seinen Platz in einem gläsernen Würfel mit den Achsen Rot, Grün, Blau, je von 0 bis 255. Es entstehen drei Wölkchen: Himmel, Mauer, Blume. Das der Blume liegt dicht an der Kante, an der die Wände „Rot 255“ und „Blau 0“ zusammenstoßen.
2. **Verschieben:** Ein gelber Pfeil $(40, 10, -40)$ erscheint neben dem Würfel. Alle Punkte wandern gleichzeitig um diesen Pfeil. Himmel und Mauer gleiten ungestört. Die Blume trifft auf beide Wände zugleich und wird zu einem Strich auf der Würfelkante gedrückt, denn nur der Grünwert bleibt frei. Die getroffenen Punkte werden orange umrandet.
3. **Zoom auf zwei Punkte:** Zwei verschiedene Gelbtöne, $(240, 200, 30)$ und $(250, 200, 30)$, laufen auf dieselbe Stelle $(255, 210, 0)$.
4. **Mitdenken:** Der Pfeil dreht sich um. Kommt die Blume zurück? Drei Sekunden Stille mit Ring.
5. **Zurück, aber zusammengedrückt:** Alle Punkte wandern zurück. Himmel und Mauer rasten grün ein. Die Blume bleibt ein Strich, beide Gelbtöne liegen auf $(215, 200, 40)$. Dahinter stehen blass die alten Plätze.
6. **Die Wände öffnen sich:** Zurückspulen auf Anfang. Die Glaswände verblassen, das Achsenkreuz wächst über den Würfel hinaus. Derselbe Pfeil, die Wolke der Blume schwebt unversehrt nach draußen, Beschriftung $(280, 210, -10)$. Der Pfeil dreht sich um, alles kehrt genau zurück und wird grün.
7. **Schluss:** Der Würfel als kleines Fenster im großen Raum. Einblendung „ℝ³ hat keine Wände“.

**Zahlen:**
- Mit Abschneiden: $(240, 200, 30)$ wird zu $(255, 210, 0)$, denn $240 + 40 = 280$ und $30 - 40 = -10$. Danach $(215, 200, 40)$.
- $(250, 200, 30)$ wird ebenfalls zu $(255, 210, 0)$ und danach zu $(215, 200, 40)$.
- Ohne Abschneiden: $(280, 210, -10)$ und $(290, 210, -10)$, danach wieder $(240, 200, 30)$ und $(250, 200, 30)$.
- Damit die Blume ganz zum Strich wird, haben alle ihre Punkte Rot über 215 und Blau unter 40.
- Himmel: $(120, 180, 235)$, $(160, 190, 195)$, zurück. Mauer: $(150, 90, 70)$, $(190, 100, 30)$, zurück.
- Die Wölkchen um Himmel und Mauer dürfen höchstens so breit sein, dass beim Verschieben kein Punkt eine Wand trifft. Bei beiden muss Blau dafür mindestens 40 sein, Rot höchstens 215 und Grün höchstens 245.

**Sprechertext:**
```text
Jede Farbe auf deinem Bildschirm besteht aus drei Zahlen: Rot, Grün und Blau. Drei Zahlen sind ein Punkt im Raum. Ein ganzes Foto wird so zu einer Wolke aus Punkten, und sie schwebt in einem Würfel, dessen Kanten von null bis zweihundertfünfundfünfzig reichen.

Ein Filter, der das Bild wärmer macht, addiert zu jeder Farbe denselben Vektor. Die ganze Wolke verschiebt sich. Himmel und Mauer haben genug Platz. Die Blume stößt in die Kante des Würfels und wird zu einem Strich zusammengedrückt. Schau dir diese beiden Gelbtöne an. Eben waren sie noch verschieden, jetzt liegen sie auf demselben Punkt.

Nun schieben wir alles um denselben Vektor zurück. Wird die Blume wieder, wie sie war?

Nein. Sie wandert zurück, aber sie bleibt ein Strich. Zwei Farben, die einmal zusammengefallen sind, kann keine Verschiebung mehr trennen. Plus vierzig und minus vierzig heben sich hier nicht auf, weil zwischendurch abgeschnitten wurde. Die Assoziativität ist kaputt.

Jetzt nehmen wir die Wände weg. Die Wolke darf aus dem Würfel hinaus, bis zu Rot zweihundertachtzig und Blau minus zehn. Solche Farben kann kein Bildschirm zeigen, aber rechnen kann man mit ihnen. Und wenn wir zurückschieben, sitzt jeder Punkt wieder genau an seinem Platz.

Der Würfel ist zu klein zum Rechnen. Der ganze Raum ist ein Vektorraum. Rechne dort, und schneide erst ab, wenn du das Bild anschaust.
```
Pausen nach „auf demselben Punkt.“, „wie sie war?“ (3 s), „an seinem Platz.“
