# Klausuraufgabe: Taylorpolynom von e^{x²}·cos x ohne Ableiten (9:16, 60 fps, 113,9 s)

Format „Mathe 2 – Klausuraufgabe · 8 Punkte“. Hook, Übergangssatz zu Teil b) und CTA wörtlich aus dem Briefing.
Branch `video/taylorpolynom-klausur`, Code in `src/tp/` (Morph-Kit aus `src/pi/`), Mathematik mit Assertions in `src/tp/taylor.ts`.
Stimme Chris (eleven_v4) → `public/voice/tp-take1.mp3` (107,0 s, 796 Credits), lückenlos an den leisesten Pausenstellen geschnitten (`src/tp/timeline.ts`). Der gesprochene CTA dauert 3,9 s, der CTA-Teil insgesamt 5,0 s.
Prüfkomposition `Klausur-Taylorpolynom-Pruefung` testet alle Morph-Zustände auf Breite (≤ 800 px) und Ränder (60–940).

## Mathematik (exakt mit Brüchen geprüft)

- e^x = 1 + x + x²/2! + x³/3! + …, cos x = 1 − x²/2! + x⁴/4! − … (2! = 2, 3! = 6, 4! = 24)
- e^{x²}: x → x²: 1 + x² + (x²)²/2! + (x²)³/3! + … = 1 + x² + x⁴/2 + O(x⁶)
- cos x = 1 − x²/2 + x⁴/24 + O(x⁶) (kein x⁵, nächster Term −x⁶/720)
- (1 + x² + x⁴/2)(1 − x²/2 + x⁴/24), nach Potenzen:
  - x⁰: 1·1 = 1
  - x²: x²·1 + 1·(−x²/2) = x²/2
  - x⁴: 1·x⁴/24 + x²·(−x²/2) + x⁴/2·1 = x⁴/24 − x⁴/2 + x⁴/2 = x⁴/24
  - Beispiel Grad 6: x⁴/2 · (−x²/2) = −x⁶/4 → Rest
- T₄(x) = 1 + x²/2 + x⁴/24, e^{x²}cos x = T₄(x) + O(x⁶) (volle Reihen multipliziert: kein x⁵)
- Hook: f′(x) = e^{x²}(2x·cos x − sin x) (numerisch geprüft)
- lim (1 + x²/2 + x⁴/24 + O(x⁶) − 1 − x²/2)/x⁴ = lim (1/24 + O(x²)) = 1/24 (numerisch gegengeprüft)

## Sprechtext (zur Freigabe)

Zahlen ausgeschrieben, x als „X“, Buchstaben groß. Rund 1.500 Zeichen → bei 13,6 Zeichen/s (Tempo im PI-Video) ca. 110 s Stimme inkl. CTA, mit Animationspausen ≈ 115 s. Die Herkunft jedes x⁴-Terms zeigen die Verbindungsbögen, die Stimme nennt die Ergebnisse.

<!--SCRIPT-->
1. Taylorpolynome in der Mathe-zwei-Klausur. Sieht nach viermal Ableiten aus, oder? Tatsächlich kannst du diese Aufgabe lösen, ohne ein einziges Mal abzuleiten.
2. Die Taylorreihen von E hoch X und Kosinus kennst du schon, das Ableiten steckt da bereits drin.
3. Im Exponenten steht aber X Quadrat. Also ersetzen wir jedes X durch X Quadrat.
4. Aus X Quadrat zum Quadrat durch zwei Fakultät wird X hoch vier halbe.
5. Wir brauchen nur Grad vier. Alles ab X hoch sechs wird zu Groß O von X hoch sechs: Terme, die für kleine X winzig sind.
6. Beim Kosinus: eins minus X Quadrat halbe plus X hoch vier durch vierundzwanzig.
7. Jetzt multiplizieren wir aus und sortieren direkt nach Potenzen.
8. Ohne X: eins mal eins, also eins.
9. X Quadrat kommt zweimal vor: X Quadrat mal eins und eins mal minus X Quadrat halbe. Zusammen X Quadrat halbe.
10. X hoch vier kommt dreimal vor: X hoch vier durch vierundzwanzig, minus X hoch vier halbe und plus X hoch vier halbe.
11. Die beiden Halben heben sich auf. Übrig bleibt X hoch vier durch vierundzwanzig.
12. X hoch vier halbe mal minus X Quadrat halbe wäre schon X hoch sechs. Das brauchen wir nicht.
13. Also ist T vier von X gleich eins plus X Quadrat halbe plus X hoch vier durch vierundzwanzig.
14. Und jetzt siehst du, warum der zweite Aufgabenteil plötzlich so einfach wird.
15. Wir setzen unser Ergebnis ein, diesmal mit Rest.
16. Die Einsen heben sich auf, die X Quadrat halbe auch.
17. Wir kürzen X hoch vier. Übrig bleibt ein Vierundzwanzigstel plus O von X Quadrat, und das geht gegen null.
18. Der Grenzwert ist ein Vierundzwanzigstel.
19. UniMathe im App- und Play Store – für deine nächste Matheklausur.
<!--/SCRIPT-->

## Farben

Weiß Grundfarbe · Blau (#1E8BDB) alles aus e^{x²} · Türkis (#00C8C8) alles aus cos x · Gelb (#FFC247) Hervorhebung, Ergebnis, Aufheben · Grau für O(x⁶) und ausgegraute Terme.
Ein Produkt im Ausmultiplizieren trägt beide Farben: blauer Faktor · türkiser Faktor, das Ergebnis wird weiß in seine Potenz-Spalte gelegt.

## Aufteilung der Bühne

| Bereich | y | Inhalt |
|---|---|---|
| Aufgabenkarte (kompakt) | 300–560 | ab ca. 8 s: f(x), a) T₄ um x₀ = 0, b) lim … (bleibt bis Szene 5 als offener Spannungsbogen) |
| Rechenbühne | 600–1290 | eine Morph-Rechnung, x < 940; Spalten x⁰/x²/x⁴ bei x = 215/500/790 |
| Untertitel | unten bündig bei 1392 | wie bisher, im CTA keine |
| App-Einblendung | 1410–1490, zentriert | Logo (`unimathe-logo.webp`, nur skaliert + gerundet) · **UniMathe** · App Store & Google Play; halbtransparente Pille mit feiner Kontur, ab 2 s sanft eingeblendet, ersetzt das Logo-Wasserzeichen |

## Ablauf (Nummern = Sätze)

| # | Zeit | Bild |
|---|---|---|
| 1 | 0–8 s | Erster Frame: vollständige Aufgabe groß und mittig (MATHE 2 – KLAUSURAUFGABE, 8 Punkte, f, a), b)), keine Titelanimation. Bei „viermal Ableiten“ erscheinen darunter f′(x) = e^{x²}(2x·cos x − sin x) und f″, f‴, f⁽⁴⁾ als Stapel; bei „ohne ein einziges Mal“ werden sie gelb durchgestrichen und dimmen weg. Ab 2 s blendet die App-Pille ein. Die Karte gleitet am Satzende kompakt nach oben. |
| 2 | 8–20 s | e^{x²} (blau) und cos x (türkis) lösen sich aus f(x) in der Karte und gleiten auf die Bühne. Daneben die Grundreihen e^x = 1 + x + x²/2! + x³/3! + … und cos x = 1 − x²/2! + x⁴/4! − … baut sich Term für Term auf. |
| 3–4 | 20–31 s | In der e^x-Reihe springt jedes x gelb hervor und wird zu (x²): 1 + x² + (x²)²/2! + (x²)³/3! + …; dann schrittweise (x²)² → x⁴, 2! → 2, (x²)³/3! → x⁶/6. |
| 5 | 31–40 s | Gelbe Linie „bis Grad 4“: x⁶/6 + … wird grau und schrumpft zu O(x⁶). Kleine Notiz darunter „O(x⁶): nur Terme mit x⁶ oder höher“. Ergebnis: e^{x²} = 1 + x² + x⁴/2 + O(x⁶). |
| 6 | 40–46 s | cos-Reihe: 2! → 2, 4! → 24 sichtbar, −x⁶/720 … grau → O(x⁶): cos x = 1 − x²/2 + x⁴/24 + O(x⁶). |
| 7 | 46–50 s | Beide Zeilen werden zum Produkt (1 + x² + x⁴/2)·(1 − x²/2 + x⁴/24), blau·türkis, oben auf der Bühne. Darunter drei leere Spalten-Überschriften x⁰ · x² · x⁴. |
| 8 | 50–53 s | Verbindungsbogen 1 → 1, beide Terme leuchten, „1·1 = 1“ fliegt in Spalte x⁰. |
| 9 | 53–61 s | Bogen x²→1, dann 1→(−x²/2): Produkte erscheinen in Spalte x²; dann zusammengefasst zu x²/2 (x² − x²/2 = x²/2 sichtbar). |
| 10 | 61–71 s | Drei Bögen nacheinander in Spalte x⁴: x⁴/24, −x⁴/2, +x⁴/2. |
| 11 | 71–76 s | −x⁴/2 und +x⁴/2 gleiten aufeinander zu, gelber Blitz, beide zerfallen zu 0 (befriedigender Moment, kein synthetisches SFX, nur Musikakzent); übrig x⁴/24. |
| 12 | 76–82 s | Bogen x⁴/2 → (−x²/2): −x⁶/4 erscheint rechts, wird grau und fällt in ein „O(x⁶)“-Feld außerhalb der Spalten. |
| 13 | 82–88 s | Spalten fließen zu T₄(x) = 1 + x²/2 + x⁴/24 zusammen, gelber Rahmen. |
| 14 | 88–92 s | Ergebnis rückt nach oben; Teil b) aus der Karte leuchtet auf und gleitet auf die Bühne: lim (e^{x²}cos x − 1 − x²/2)/x⁴. |
| 15 | 92–96 s | e^{x²}cos x wird ersetzt durch 1 + x²/2 + x⁴/24 + O(x⁶). |
| 16 | 96–100 s | 1 und −1 leuchten gelb, Streichung; x²/2 und −x²/2 ebenso. |
| 17 | 100–104 s | (x⁴/24 + O(x⁶))/x⁴. |
| 18 | 104–110 s | x⁴ kürzt sich sichtbar: lim (1/24 + O(x²)); unter O(x²) „→ 0“, Term dimmt. |
| 19 | 110–112 s | = 1/24 im gelben Rahmen mit sanftem Schein. |
| 20 | 112–117 s | CTA (≤ 5 s gesprochen): Die App-Pille fährt hoch und wird zur CTA-Karte: Logo, **UniMathe**, zwei Store-Pillen „App Store“ und „Google Play“; daneben gleitet ein Handy mit den echten App-Screens (Aufgabe mit Schritten → Erklärung) hoch, Chip „150+ Erklärvideos“. |

## Ton

- Stimme Chris, lückenloser Schnitt an den leisesten Pausenstellen (VOICE_PIECES wie im PI-Video).
- Musik im üblichen Schema (`tools/music-tp.mjs`), läuft durch, Akzent beim Aufheben (Satz 11) und beim Ergebnis, sanft ausklingen, nie hart stoppen.
- SFX sparsam aus `public/sfx/`.

## Stand v1

- Zeiten in der Tabelle oben sind die Planung; die echten Marken stehen in `src/tp/timeline.ts` (T).
- Im Grenzwert-Teil wandert T₄ unter die Grenzwertzeile (y ≈ 1210), damit die Zeile b) frei aus der Karte nach unten gleiten kann.
- CTA: Pille gleitet nach oben (y 470) und wird zur Kopfzeile; darunter zwei Store-Felder (selbst gezeichnet, keine offiziellen Badges), Handy mit den echten Screens `screen-aufgabe-diagonalisierung.webp` → `screen-erklaerung-eigenwerte.webp`, Chips „150+ Erklärvideos“, „Prüfungsmodus“, „Lösungen Schritt für Schritt“. Kein Prüfungsmodus-Screenshot vorhanden.
- Musik `tools/music-tp.mjs` → `public/music-tp.wav`.

## v2

- v1-CTA (Store-Felder, Handy, Feature-Kärtchen) vom Nutzer abgelehnt („sieht schrecklich aus“). v2 nutzt das alte CTA-Design wie im PI-Video: Pille blendet aus, ihr Logo wächst zur Mitte, darüber „Für deine nächste Matheklausur“, darunter „UniMathe“, Chips Probeklausuren · Übungsaufgaben · Erklärvideos und „Im App Store & bei Google Play“.
