# Klausuraufgabe: Σ 3/(n(n+3)) = 11/6 als Teleskopreihe (9:16, 60 fps)

Format „Mathe 2 Klausuraufgabe – Unendliche Reihen“. Sprechtext aus dem Briefing.
Deutsch: Branch `video/teleskopreihe`, 87,2 s, `out/klausur-teleskopreihe-v1.mp4`. Englisch: Branch `video/teleskopreihe-en`, 78,4 s, `out/klausur-teleskopreihe-v1-en.mp4`.
Code in `src/tel/`, Mathematik mit Assertions in `src/tel/series.ts`. Kompositionen `Klausur-Teleskopreihe`, `Klausur-Teleskopreihe-Pruefung` (Layoutprüfung), `Klausur-Teleskopreihe-ohneMusik`.

Beide Sprachen teilen den ganzen Szenencode. Nur `text.ts`, `voice.ts`, `voice.txt`, `alignment.json`, die Stimme und die Musik unterscheiden sich.
Stimmen (ElevenLabs, eleven_v4): Deutsch Chris → `public/voice/tel-take1.mp3`, Englisch Adam Spencer → `public/voice/tel-en-take1.mp3`. `.wav` ist die Fassung mit leiserem Atmen (`tools/debreath.mjs`). `voice.ts` misst `tools/voicemap.mjs` aus der Aufnahme.
Musik: `node tools/music-tel.mjs tel music-tel` nach jeder Änderung am Zeitplan neu erzeugen.

## Mathematik (geprüft)

- 3 = (n + 3) − n, also 3/(n(n+3)) = 1/n − 1/(n+3), für n = 1 … 60 exakt geprüft
- Partialsumme S_N = 1 + 1/2 + 1/3 − 1/(N+1) − 1/(N+2) − 1/(N+3) für N ≥ 3, exakt mit Brüchen für N = 3 … 60 geprüft
- Grenzwert: 6/6 + 3/6 + 2/6 = 11/6, dazu numerisch mit 200 000 Summanden verglichen
- Jede Diagonale verbindet −1/m in Zeile m − 3 mit +1/m in Zeile m (Prüfung in der Prüfkomposition)

## Szenen

1. Hook: Reihe groß ab dem ersten Bild, erste Summanden, Vorschau der Diagonalen, drei Plätze bleiben offen
2. Zähler 3 wird zu (n + 3) − n, Bruch wird geteilt und gekürzt, Zerlegung im Rahmen
3. Partialsumme S_N, acht Zeilen untereinander
4. Diagonalen: 1/4 langsam, dann 1/5, 1/6, 1/7, 1/8, danach rollen weitere Zeilen durch bis N
5. Drei positive Brüche oben und drei negative unten bleiben stehen und wandern in die Formel
6. Grenzwert mit N = 10 bis 1000 und Balken in echter Größe, dann N → ∞
7. Sechstel, 11/6, Ergebnis im grünen Rahmen, CTA

## Sprechtext Deutsch

Bei dieser Mathe-zwei-Klausuraufgabe sollst du unendlich viele Brüche addieren. Aber mit einem kleinen Trick bleiben am Ende gerade einmal drei Summanden übrig.

Der Trick besteht darin, jeden einzelnen Bruch zunächst in zwei einfachere Brüche zu zerlegen.

Dafür schreiben wir die Drei einfach als N plus drei minus N.

Jetzt setzen wir diese Darstellung in unsere Reihe ein und schreiben die ersten Summanden einmal untereinander.

Und jetzt schau dir an, was passiert.

Das negative Viertel aus der ersten Zeile hebt sich mit dem positiven Viertel aus der vierten Zeile auf.

Das Gleiche passiert mit einem Fünftel, einem Sechstel und allen weiteren Brüchen, die ein entsprechendes Gegenstück besitzen.

Für eine endliche Anzahl an Summanden bleiben also die ersten drei positiven und die letzten drei negativen Brüche übrig.

Eine solche Reihe nennt man übrigens Teleskopreihe.

Da wir aber unendlich viele Summanden addieren, lassen wir N gegen unendlich gehen.

Und damit gehen die letzten drei Brüche alle gegen null.

Und von dieser unendlichen Summe bleiben tatsächlich nur noch diese drei Summanden übrig.

Zusammen ergibt das elf Sechstel.

UniMathe im App- und Play Store – für deine nächste Matheklausur.

## Sprechtext Englisch

This calculus exam question asks you to add infinitely many fractions. But with one simple trick, only three terms survive.

The trick is to split each fraction into two simpler ones.

To do that, we can rewrite three as N plus three minus N.

Now let's substitute this back into our series and write out the first few terms.

Now watch what happens.

The negative one-fourth in the first row cancels with the positive one-fourth in the fourth row.

The same thing happens with one-fifth, one-sixth, and every other fraction that has a matching term.

For any partial sum with at least three terms, we're left with the first three positive terms and the last three negative ones.

This is called a telescoping series.

But since we're adding infinitely many terms, we take the limit as N approaches infinity.

And all three remaining fractions at the end approach zero.

And out of that entire infinite series, only these three terms remain.

Adding them up gives us eleven sixths.

UniMath, on the App Store and Google Play.

For your next math exam.
