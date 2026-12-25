# Welches Konvergenzkriterium muss ich verwenden? / Which Convergence Test Should You Use? (9:16, 60 fps)

Erklärvideo der zweiten Video-Identität (Konzepte statt Einzelaufgabe), zugleich visueller Lernzettel. Sprechtext aus dem Briefing.
Deutsch: Branch `video/konvergenzkriterien`, 155,6 s, `out/konvergenzkriterien-v2.mp4`. Englisch: Branch `video/konvergenzkriterien-en`, 140,8 s, `out/konvergenzkriterien-v2-en.mp4`.
Code in `src/kk/`, Mathematik mit Assertions in `src/kk/math.ts`. Kompositionen `Konvergenzkriterien`, `Konvergenzkriterien-Pruefung` (Layoutprüfung), `Konvergenzkriterien-ohneMusik`.

Beide Sprachen teilen den ganzen Szenencode. Nur `text.ts` (auch die Zuordnung der Abschnitte `SEC`), `voice.ts`, `voice.txt`, `alignment.json`, die Stimme und die Musik unterscheiden sich.
Stimmen (ElevenLabs, eleven_v4): Deutsch Chris → `public/voice/kk-take1.mp3`, Englisch Adam Spencer → `public/voice/kk-en-take1.mp3`. `.wav` ist die Fassung mit leiserem Atmen (`tools/debreath.mjs`). `voice.ts` misst `tools/voicemap.mjs`.
Musik: `node tools/music-kk.mjs kk music-kk` nach jeder Änderung am Zeitplan neu erzeugen.

## Farben

Gelb = Erkennungsmerkmal, Blau = Kriterium, Türkis = Umformung, Grün = Konvergenz, Rot = Divergenz, Orange = keine Aussage.

## Mathematik (geprüft)

- (2n+1)/(3n+2) = (2+1/n)/(3+2/n) → 2/3 ≠ 0, also divergent; Partialsummen der harmonischen Reihe 2,93 / 7,49 / 14,39
- 3ⁿ/n!: Quotient 3/(n+1) → 0, exakt für n = 1 … 40
- ((2n+1)/(3n+2))ⁿ: n-te Wurzel → 2/3 < 1
- L = 1 ohne Aussage: Σ 1/n divergiert, Σ 1/n² konvergiert, beide mit L = 1
- (−1)ⁿ⁺¹/n: 1/(n+1) < 1/n und 1/n → 0, also konvergent; Σ 1/n divergiert, also nur bedingt
- 0 ≤ (2n+1)/(n³+1) ≤ 3n/n³ = 3/n², exakt für n = 1 … 200; ∼ 2/n² nur als Vermutung

## Szenen

1. Hook: Überschrift ab dem ersten Bild, vier Reihen, fünf Kriterien erscheinen ruhig stehend und ordnen sich zu einem Zuordnungsrätsel
2. Nullfolge: a_n → 2/3, Balken, divergent; Gegenbeispiel harmonische Reihe
3. Fakultäten → Quotientenkriterium
4. Ganzer Ausdruck hoch n → Wurzelkriterium; Gegenüberstellung mit und ohne Exponent
5. Zahlengerade für L, bei L = 1 zwei Gegenbeispiele
6. Wechselnde Vorzeichen → Leibniz; Balken klappen um, nur bedingt konvergent
7. Brüche aus Polynomen → Vergleichskriterien; Majorante und Minorante
8. Fertiger Lernzettel mit Merkhilfe für L, rund zehn Sekunden vollständig sichtbar
9. CTA im alten Design

Der Lernzettel läuft als schmale Leiste oben mit und klappt nach den Szenen 2, 3, 4 und 6 auf, um eine Karte zu ergänzen.

## Sprechtext Deutsch

Quotientenkriterium, Wurzelkriterium oder Leibniz? Woher weißt du in deiner Matheklausur eigentlich, welches Konvergenzkriterium du verwenden sollst?

Bevor du überhaupt ein Kriterium auswählst, solltest du immer zuerst überprüfen, ob die einzelnen Summanden gegen null gehen. Wenn das nicht der Fall ist, divergiert die Reihe bereits.

Aber Vorsicht. Nur weil die Summanden gegen null gehen, muss die Reihe noch lange nicht konvergieren.

Entdeckst du Fakultäten oder eine Kombination aus Fakultäten und Potenzen, ist das Quotientenkriterium häufig eine gute Wahl. Denn wenn wir den nächsten Summanden durch den aktuellen teilen, lässt sich meistens sehr viel kürzen.

Übrig bleibt drei durch N plus eins. Der Grenzwert ist null, also kleiner als eins. Die Reihe konvergiert absolut.

Steht dagegen ein ganzer Ausdruck hoch N, solltest du an das Wurzelkriterium denken. Denn mit der N-ten Wurzel können wir den Exponenten direkt entfernen.

Diesen Grenzwert kennen wir bereits aus dem ersten Beispiel. Zwei Drittel ist kleiner als eins. Also konvergiert auch diese Reihe absolut.

Für beide Kriterien gilt übrigens dieselbe Regel. Kleiner als eins bedeutet absolute Konvergenz. Größer als eins bedeutet Divergenz. Und bei genau eins kannst du keine Aussage treffen.

Wechseln sich bei einer Reihe positive und negative Vorzeichen ab, bietet sich das Leibniz-Kriterium an. Dafür müssen die Beträge der Summanden monoton fallen und gegen null gehen.

Beide Bedingungen sind erfüllt. Die Reihe konvergiert.

Bei Brüchen aus Polynomen lohnt sich häufig ein Vergleich mit einer bereits bekannten Reihe. Dafür schaust du dir zunächst nur die höchsten Potenzen im Zähler und Nenner an.

Wir vermuten also, dass sich unsere Reihe ähnlich wie eins durch N Quadrat verhält. Um das zu beweisen, konstruieren wir eine größere, konvergente Vergleichsreihe.

Da die größere Reihe konvergiert, muss auch unsere ursprüngliche Reihe konvergieren. Das ist das Majorantenkriterium.

Und hier hast du nochmal alle wichtigen Erkennungsmerkmale auf einen Blick. Speicher dir die Übersicht für deine nächste Matheklausur. Das sind Faustregeln. Manchmal führen auch mehrere Kriterien zum Ziel.

UniMathe im App- und Play Store – für deine nächste Matheklausur.

## Sprechtext Englisch

The ratio test, the root test, or the alternating series test? How do you actually know which convergence test to use on your calculus exam?

Before choosing a convergence test, always check whether the individual terms approach zero. If they don't, the series already diverges.

But be careful. Just because the terms approach zero doesn't mean the series converges.

If you see factorials, especially combined with exponential terms, the ratio test is often a great choice. That's because dividing the next term by the current one usually leads to a lot of cancellation.

We're left with three divided by N plus one. The limit is zero, which is less than one. So the series converges absolutely.

If an entire expression is raised to the power of N, think about the root test. Taking the Nth root allows us to eliminate that exponent directly.

We've already seen this limit in our first example. Two-thirds is less than one, so this series also converges absolutely.

Both tests follow the same rule. A limit below one means absolute convergence. Above one means divergence. And if the limit equals one, the test is inconclusive.

If the terms alternate between positive and negative, consider the alternating series test. Their absolute values must eventually decrease and approach zero.

Both conditions are satisfied, so the series converges.

When you see a ratio of polynomials, comparing it with a familiar series is often the easiest approach. Start by looking at the highest powers in the numerator and denominator.

So we expect our series to behave like one over N squared. To prove convergence, let's find a larger series that we already know converges.

Since the larger series converges, our original series must converge as well. That's the direct comparison test.

Here's a quick guide to help you choose the right test. Save this for your next calculus exam. These are rules of thumb, and sometimes more than one test will work.

UniMath, on the App Store and Google Play. For your next math exam.
