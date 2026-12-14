# St.-Petersburg-Paradoxon (9:16, 92,5 s)

Aha-Video, Sprechtext des Nutzers wörtlich (nur Zahlen für die Stimme ausgeschrieben). Stimme Chris (eleven_v4), `public/voice/sp-take1.mp3` (89,2 s, 716,5 Credits).
Code in `src/sp/`, Mathematik mit Assertions in `src/sp/game.ts`. Branch `video/st-petersburg-paradoxon`.

Roter Faden: die goldene Münze (Kopf = Büste, Zahl = „2“). Farben: Geld gold, Wahrscheinlichkeit violett, Kopf grün, Zahl blau, Kürzen koralle.

| Zeit | Sprechtext | Bild |
|---|---|---|
| 0–8,8 | Ich biete dir ein Spiel … Oder nicht einmal zwanzig? | 3D-Münze dreht sich, Kamera zoomt heran; Betrag 100 € → 1.000 € → 1.000.000 € → ∞ € („durchschnittlicher Gewinn“); Eintrittsschilder „1.000.000 € ?“ und „20 € ?“ |
| 9,4–26,3 | Wir werfen eine faire Münze … endet beim ersten Kopf | Münze wird geworfen und landet als Wurzel des Baums; Kopf-Äste grün zu Blatt mit Wahrscheinlichkeit (½, ¼, …) und Auszahlung (2 € … 1.024 €), Zahl-Äste blau zum nächsten Wurf, „×2“; Kamera fährt mit nach unten, ab dem 4. Wurf im Zeitraffer bis 1.024 €; dann Gesamtansicht |
| 27,2–44,0 | Was wäre ein fairer Eintrittspreis? … exakt einen Euro bei | „Fairer Eintrittspreis?“ → „Erwartungswert: Gewinn · Wahrscheinlichkeit“; die vier ersten Blätter fliegen in E(X) = ½·2 + ¼·4 + ⅛·8 + 1/16·16 + ⋯; Nenner und Gewinn koralle gestrichen, jeder Summand wird 1 (darunter „1 €“) |
| 44,3–50,0 | Und weil es unendlich viele … unendlich | E(X) = 1 + 1 + 1 + 1 + ⋯; darunter Münzen-Raster, jede Münze ein Summand 1, Kamera zoomt heraus („Summe der ersten n Summanden = n“, bis 4.096); Raster stürzt in E(X) = ∞, Blitz, musikalischer Höhepunkt |
| 50,6–66,6 | Nach dieser Rechnung … höchstens acht Euro | Musik läuft leiser weiter (ohne Hi-Hat), ∞ allein; „Eintritt 1.000.000 € < ∞“, dann „?“; ∞ wandert nach oben (E(X) = ∞); Balkendiagramm 2 € 50 % … 32 € 3,125 %; 100 simulierte Spieler (Seed aus game.ts, echte Verteilung): 49 von 100 nur 2 €, Klammer 50 % + 25 % + 12,5 % = 87,5 %, 88 von 100 höchstens 8 €; oben „E(X) = ∞ vs. 87,5 % der Spiele ≤ 8 €“ |
| 67,1–80,6 | Das ist das St.-Petersburg-Paradoxon … der nichts besitzt | Musik geht weich in Dur über; Titel, „Daniel Bernoulli, 1738“; Achsen Vermögen/Nutzen, gestrichelt „linear“, goldene Kurve u = ln(1 + w/1.000 €) „logarithmisch“; +1.000 € bei 1 Mio. €: Nutzen +0,001, bei 0 €: Nutzen +0,69 |
| 81,1–89,9 | Vielleicht zeigt uns dieses Paradoxon … wenig wert sein | Kurve verwandelt sich in die Lemniskate ∞, leuchtet bei „unendlich“, schrumpft; Münze kehrt zurück |
| 89,5–92,5 | – | „Wie viel würdest du bezahlen?“, Logo klein darunter mit „UniMathe“ |

Musik `tools/music-sp.mjs` → `public/music-sp.wav` (übliches Schema: Puls bis E(X) = ∞, danach leiser ohne Stopp (Nutzerwunsch v1), weicher Übergang in Dur, Arpeggio zur Schlussfrage). Untertitel durchgehend.
