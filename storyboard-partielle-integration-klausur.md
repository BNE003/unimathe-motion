# Klausuraufgabe: Stammfunktion von e^{2x} cos x (9:16, 144,3 s)

Klausurvideo „Mathe 1 Klausuraufgabe – 8 Punkte“: partielle Integration zweimal, das Ausgangsintegral taucht wieder auf.
Hook und CTA wörtlich aus dem Briefing. Stimme Chris (eleven_v4), `public/voice/pi-take1.mp3` (137,2 s, 957 Credits).
Code in `src/pi/`, Mathematik mit Assertions in `src/pi/integral.ts`. Branch `video/partielle-integration-klausur`.

## Mathematik

- u = e^{2x}, v' = cos x → u' = 2e^{2x}, v = sin x
- I = e^{2x} sin x − 2∫e^{2x} sin x dx
- u = e^{2x}, v' = sin x → v = −cos x: ∫e^{2x} sin x dx = −e^{2x} cos x + 2∫e^{2x} cos x dx = −e^{2x} cos x + 2I
- I = e^{2x} sin x + 2e^{2x} cos x − 4I → 5I = e^{2x}(2cos x + sin x)
- F(x) = e^{2x}/5 · (2cos x + sin x) + C, Probe: F' = e^{2x}/5 · (4cos x + 2sin x − 2sin x + cos x) = e^{2x} cos x

## Farben

e^{2x} amber · cos x cyan · sin x violett · I (beide Integrale) koralle · Ergebnis grün

## Ablauf

| Zeit | Sprechtext | Bild |
|---|---|---|
| 0–10 s | Hook (wörtlich) | Karte „8 Punkte“ mittig, gleitet bei 1,9 s hoch; Integral groß; unscharfe Rechnung darunter, rotes „?“ bei „falsch gemacht“, wird bei „richtigen Weg“ zum grünen ✓ (Trick bleibt unscharf) |
| 10–21 s | Gesucht … Produkt … partielle Integration | e^{2x} und cos x leuchten nacheinander, „Produkt zweier Funktionen → partielle Integration“ |
| 21–44 s | Formel, Wahl von u und v' | Formel ∫u v' dx = uv − ∫u'v dx im Rahmen; (e^{2x})' = 2e^{2x}; Tabelle u, v', u', v füllt sich Zeile für Zeile |
| 44–60 s | 1. Runde, „Hast du etwas falsch gemacht? Nein.“ | Integral rückt nach links oben, darunter „= …“: e^{2x}, sin x, 2 gleiten aus der Tabelle; neues Integral leuchtet, rotes „?“ |
| 60–83 s | 2. Runde | ∫e^{2x} sin x dx gleitet nach unten; Tabelle: v' = sin x, v = −cos x; „= −e^{2x} cos x − ∫2e^{2x}(−cos x) dx“, die beiden roten Minus verschmelzen zu grünem Plus |
| 83–93 s | Moment … exakt das Integral … I | Alles dimmt, Tabelle und Formel gehen; letztes Integral leuchtet koralle, dann das Ausgangsintegral; gestrichelter Bogen, Blitz; „I“-Klammern an beiden |
| 93–114 s | einsetzen, −2 in die Klammer, + 4I, : 5, ausklammern, + C | eine Zeile: I = e^{2x} sin x − 2(−e^{2x} cos x + 2I) → … − 4I → +4I links, rechts gestrichen → 5I = … → Bruch durch 5 → erst im Zähler ausklammern, dann e^{2x}/5 (2cos x + sin x) + C |
| 114–131 s | Ergebnis, Probe | „I“ wird zu F(x), grüner Rahmen, Lock-Sound; Rahmen rückt hoch, Probe in zwei Zeilen, sin-Terme gestrichen, 4cos + cos = 5cos → e^{2x} cos x = f(x) ✓ |
| 131–144 s | CTA (wörtlich) | Logo zur Mitte, „UniMathe“, Chips Probeklausuren / Übungsaufgaben / Erklärvideos, „Für iOS & Android“ |

Chips: Formel · 1. Runde · 2. Runde · auflösen (keine Vorab-Verratung des Tricks).

Musik: `tools/music-pi.mjs` → `public/music-pi.wav` (144,3 s), Sog in das „Moment.“, dort nur leiser (nie Stopp), Schlag beim Wiedererkennen, Dur ab dem Ergebnis, Arpeggio im CTA.
