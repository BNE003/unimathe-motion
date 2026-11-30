// GR-V2: Zahlen des Videos mit Prüfungen. D₃ als Permutationen der Plätze (oben, links, rechts) und als Drehmatrizen.
import {ok} from '../img/kitSet';
import {app3, comp, D3, E, I3, layoutOf, M3, mul3, nameOf, Perm, poseOf, RR, RR2, SS} from '../igr/kitGroup';

const inv = (p: Perm): Perm => {
  const o: number[] = [0, 0, 0];
  for (let i = 0; i < 3; i++) o[p[i] - 1] = i + 1;
  return o as Perm;
};
ok(layoutOf(RR).join() === '3,1,2' && layoutOf(SS).join() === '1,3,2', 'r: 3/1/2, s: 1/3/2');
ok(layoutOf(comp(SS, RR)).join() === '3,2,1' && layoutOf(comp(RR, SS)).join() === '2,1,3', 's∘r: 3/2/1, r∘s: 2/1/3');
ok(comp(RR, SS).join() === comp(SS, RR2).join() && comp(SS, RR).join() === comp(RR2, SS).join(), 'r∘s = s∘r², s∘r = r²∘s');
ok(comp(RR, RR2).join() === E.join() && comp(SS, SS).join() === E.join(), 'r³ = e, s² = e');
ok(new Set(D3.map((d) => d.p.join())).size === 6, 'sechs verschiedene Symmetrien');
// Seitenregel: Vorderseite oben ⇔ Produkt der Vorzeichen +1
ok(D3.every((a) => D3.every((b) => D3.find((d) => d.p.join() === comp(a.p, b.p).join())!.side === a.side * b.side)), 'Seitenregel auf allen 36 Paaren');
// Socken und Schuhe
const rs = comp(RR, SS);
ok(comp(comp(inv(SS), inv(RR)), rs).join() === E.join(), '(r∘s)⁻¹ = s⁻¹∘r⁻¹');
const wrong = comp(comp(inv(RR), inv(SS)), rs);
ok(nameOf(wrong) === 'r' && layoutOf(wrong).join() === '3,1,2', 'falsche Reihenfolge ergibt r (3/1/2)');
// Matrizen passen zu den Permutationen: Ecke i landet auf dem Platz p[i]
const PL: [number, number][] = [
  [0, 1],
  [-Math.sqrt(3) / 2, -0.5],
  [Math.sqrt(3) / 2, -0.5],
];
const fits = (p: Perm, M: M3) =>
  [0, 1, 2].every((i) => {
    const w = app3(M, [PL[i][0], 0, PL[i][1]]);
    const q = PL[p[i] - 1];
    return Math.abs(w[0] - q[0]) < 1e-9 && Math.abs(w[2] - q[1]) < 1e-9;
  });
ok(D3.every((d) => fits(d.p, poseOf(d.p))), 'Matrizen = Permutationen');
ok(fits(comp(SS, RR), mul3(poseOf(SS), poseOf(RR))) && fits(E, I3), 'Verkettung der Matrizen');
