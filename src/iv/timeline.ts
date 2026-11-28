// Zeitplan der Demo (Sekunden). Ohne Stimme: Tempo so, dass man jede Einblendung in Ruhe lesen kann.
export const T = {
  // Titel auf der Markenfläche
  kick: 0.3,
  title: 0.55,
  lead: 1.25,
  mark: 2.2,
  arrow: 1.7,
  zoom: 4.4, // Raster zoomt 75 → 150 px um den Ursprung
  reveal: 5.5, // Bühne wächst aus dem Ursprung
  // Formel
  mat: 7.2,
  q: 8.2,
  ask: 10.0,
  // 2D
  fan: 11.8,
  rays: 13.4,
  apply: 15.2, // A wirkt (5 s)
  hi: 20.8, // Eigenrichtungen leuchten auf
  lab: 21.9,
  eq1: 23.0,
  fly1: 23.6,
  eq2: 25.4,
  fly2: 26.0,
  markLam: 28.2,
  back: 31.4, // zurück zur Ausgangslage (2,2 s)
  // 2D → 3D
  tilt: 33.8, // Kamera kippt (5,5 s)
  sink: 37.2, // Gitter sinkt zum Boden
  zax: 38.2,
  morph: 39.4, // 2×2 → 3×3
  sphere: 40.8,
  fan3: 41.6,
  // Kamerafahrt
  applyB: 43.8, // B wirkt (5,5 s)
  orbit: 49.6, // Kreisfahrt (8,5 s)
  eig3: 49.8,
  // Erkenntnis
  lab3: 58.4,
  eqs3: 59.0,
  take: 63.6,
  // Zusammenfassung
  sum: 69.8,
  rows: 71.2,
  logo: 75.4,
  END: 80,
};
export const TOTAL = T.END;
