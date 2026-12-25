# Klausuraufgabe: (1 + i)¹⁰⁰ ohne Taschenrechner (9:16, 60 fps)

Format „Mathe 1 Klausuraufgabe – Komplexe Zahlen“. Sprechtext aus dem Briefing.
Deutsch: Branch `video/komplexe-potenz`, 74,6 s, `out/klausur-komplexe-potenz-v1.mp4`. Englisch: Branch `video/komplexe-potenz-en`, 64,2 s, `out/klausur-komplexe-potenz-v1-en.mp4`.
Code in `src/kp/`, Mathematik mit Assertions in `src/kp/power.ts`. Kompositionen `Klausur-Komplexe-Potenz`, `Klausur-Komplexe-Potenz-Pruefung` (Layoutprüfung), `Klausur-Komplexe-Potenz-ohneMusik`.

Beide Sprachen teilen den ganzen Szenencode. Nur `text.ts`, `voice.ts`, `voice.txt`, `alignment.json`, die Stimme und die Musik unterscheiden sich.
Stimmen (ElevenLabs, eleven_v4): Deutsch Chris → `public/voice/kp-take1.mp3`, Englisch Adam Spencer → `public/voice/kp-en-take1.mp3`. `.wav` ist die Fassung mit leiserem Atmen (`tools/debreath.mjs`). `voice.ts` misst `tools/voicemap.mjs` aus der Aufnahme.
Musik: `node tools/music-kp.mjs kp music-kp` nach jeder Änderung am Zeitplan neu erzeugen.

## Mathematik (geprüft)

- (1 + i)² = 1 + 2i + i² = 2i
- (1 + i)¹⁰⁰ = ((1 + i)²)⁵⁰ = (2i)⁵⁰ = 2⁵⁰ · i⁵⁰
- 50 = 12 · 4 + 2, also i⁵⁰ = (i⁴)¹² · i² = −1
- Ergebnis: −2⁵⁰ = −1 125 899 906 842 624, nicht (−2)⁵⁰
- Kontrolle: Potenz mit BigInt Faktor für Faktor ausmultipliziert, Real- und Imaginärteil verglichen

## Szenen

1. Hook: Potenz groß ab dem ersten Bild, 100 Faktoren entstehen und fallen zusammen
2. Quadrat ausmultiplizieren, i² = −1 einsetzen, die Einsen heben sich auf, 2i bleibt
3. Einsetzen und Potenz auf 2 und i verteilen
4. Gaußsche Zahlenebene: Multiplikation mit i dreht um 90 Grad, Zyklus i, −1, −i, 1
5. Zwölf volle Umdrehungen, zwei Schritte übrig, i⁵⁰ = −1
6. Ergebnis im grünen Rahmen, CTA

## Sprechtext Deutsch

Wie berechnest du in deiner Mathe-eins-Klausur diese komplexe Zahl hoch hundert – ganz ohne Taschenrechner?

Anstatt die Zahl hundertmal miteinander zu multiplizieren, schauen wir uns zunächst einfach an, was passiert, wenn wir sie quadrieren.

Und jetzt nutzen wir die wichtigste Eigenschaft der imaginären Einheit. I Quadrat ist minus eins.

Die beiden Einsen heben sich also gegenseitig auf. Übrig bleibt zweimal I.

Diese Erkenntnis setzen wir jetzt einfach in unsere ursprüngliche Aufgabe ein.

Und mit den Potenzgesetzen können wir die Zwei und das I getrennt betrachten.

Und jetzt kommt der eigentliche Trick. Die Potenzen von I wiederholen sich nach genau vier Schritten.

I, minus eins, minus I und schließlich wieder eins.

Die fünfzig lässt sich als zwölf mal vier plus zwei schreiben.

Nach zwölf vollständigen Umdrehungen bleiben also noch zwei Schritte übrig. Und damit landen wir bei minus eins.

Und damit haben wir diese riesige Potenz auf eine einzige reelle Zahl reduziert.

UniMathe im App- und Play Store – für deine nächste Matheklausur.

## Sprechtext Englisch

How do you raise this complex number to the hundredth power without using a calculator?

Instead of multiplying this number by itself a hundred times, let's first see what happens when we square it.

Now we use the defining property of the imaginary unit. I squared equals negative one.

The ones cancel out, leaving us with just two I.

Now we can substitute that back into our original expression.

And using the exponent rules, we can separate the two from the imaginary unit.

Here's the trick. The powers of I repeat every four steps.

I, negative one, negative I, and finally back to one.

Fifty is twelve times four plus two.

So after twelve full rotations, we have two more steps to go. And that takes us to negative one.

And just like that, we've reduced this huge power to a single real number.

UniMath, on the App Store and Google Play.

For your next math exam.
