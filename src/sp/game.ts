// Mathematik des St.-Petersburg-Spiels. Alle Zahlen im Bild kommen von hier und werden beim Laden geprüft.
// Spiel: faire Münze, Kopf im k-ten Wurf (k = 1, 2, …) → Auszahlung 2^k €, Wahrscheinlichkeit 2^(−k).

export const pay = (k: number) => 2 ** k;
export const prob = (k: number) => 2 ** -k;

// Euro-Betrag mit Tausenderpunkt
export const euro = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} €`;
// Prozent mit Komma, ohne überflüssige Nullen
export const pct = (p: number) => `${String(+(p * 100).toFixed(4)).replace('.', ',')} %`;

// Baum: Auszahlungen der ersten zehn Würfe
export const PAYS = Array.from({length: 10}, (_, i) => pay(i + 1));

// Erwartungswert: jeder Summand ist genau 1, die Teilsummen wachsen ohne Grenze
export const term = (k: number) => prob(k) * pay(k);
export const partialEV = (n: number) => Array.from({length: n}, (_, i) => term(i + 1)).reduce((a, b) => a + b, 0);

// P(X ≤ 8 €) = ½ + ¼ + ⅛
export const P_MAX8 = prob(1) + prob(2) + prob(3);

// Verteilung für das Balkendiagramm
export const BARS = [1, 2, 3, 4, 5].map((k) => ({k, pay: pay(k), p: prob(k), label: pct(prob(k))}));

/* ---------- 100 simulierte Spieler ---------- */

// mulberry32: kleiner, deterministischer Zufallsgenerator
const rng = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
// Ein Spiel: werfen bis Kopf (Zufallszahl < ½), Rückgabe k = Nummer des Kopf-Wurfs
const playOnce = (r: () => number) => {
  let k = 1;
  while (r() >= 0.5) k++;
  return k;
};
export const simulate = (seed: number, n = 100) => {
  const r = rng(seed);
  return Array.from({length: n}, () => playOnce(r));
};
// Erster Seed, dessen Stichprobe der Verteilung typisch entspricht (keine handverlesenen Zahlen):
// 2 € bei 47–53 Spielern, ≤ 8 € bei 85–90 Spielern.
export const SEED = (() => {
  for (let s = 1; s < 10000; s++) {
    const ks = simulate(s);
    const c2 = ks.filter((k) => k === 1).length;
    const c8 = ks.filter((k) => k <= 3).length;
    if (c2 >= 47 && c2 <= 53 && c8 >= 85 && c8 <= 90) return s;
  }
  throw new Error('kein Seed');
})();
export const PLAYERS = simulate(SEED); // k je Spieler
export const COUNT2 = PLAYERS.filter((k) => k === 1).length;
export const COUNT8 = PLAYERS.filter((k) => k <= 3).length;
export const MAXK = Math.max(...PLAYERS);
export const MEAN = PLAYERS.reduce((a, k) => a + pay(k), 0) / PLAYERS.length;

/* ---------- Bernoullis Nutzen ---------- */

// u(w) = ln(1 + w / 1000 €): logarithmisch, u(0) = 0, damit „wer nichts besitzt“ definiert ist
export const U_SCALE = 1000;
export const util = (w: number) => Math.log(1 + w / U_SCALE);
export const dU = (w: number, dw = 1000) => util(w + dw) - util(w);
export const DU_POOR = dU(0); // ln 2
export const DU_RICH = dU(1_000_000); // ln(1002/1001)
const comma = (x: number, d: number) => x.toFixed(d).replace('.', ',');
export const DU_POOR_S = comma(DU_POOR, 2);
export const DU_RICH_S = comma(DU_RICH, 3);

/* ---------- Prüfungen ---------- */

const ok = (c: boolean, m: string) => {
  if (!c) throw new Error(`game.ts: ${m}`);
};
for (let k = 1; k <= 60; k++) ok(term(k) === 1, `Summand ${k} ist nicht 1`);
ok(partialEV(50) === 50, 'Teilsumme 50');
ok(PAYS.join(',') === '2,4,8,16,32,64,128,256,512,1024', 'Auszahlungen');
ok(pay(10) > 1000 && pay(9) < 1000, '„beim zehnten über tausend“');
ok(P_MAX8 === 0.875, 'P(X ≤ 8) = 87,5 %');
ok(BARS.map((b) => b.label).join('|') === ['50 %', '25 %', '12,5 %', '6,25 %', '3,125 %'].join('|'), 'Prozentwerte');
ok(euro(1024) === '1.024 €' && euro(1000000) === '1.000.000 €', 'Euro-Format');
ok(PLAYERS.length === 100, '100 Spieler');
ok(DU_POOR_S === '0,69' && Math.abs(DU_POOR - Math.LN2) < 1e-12, 'Nutzen arm');
ok(DU_RICH_S === '0,001', 'Nutzen reich');
ok(DU_POOR / DU_RICH > 600, 'Verhältnis');
