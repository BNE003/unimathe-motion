// DR-V5: Zahlen des Videos mit Prüfungen. √4,1 über die Tangente, Newton für x² − 2, L'Hospital.
import {ok} from '../img/kitSet';

export const LIN = 2 + 0.25 * 0.1;
ok(LIN === 2.025 && Math.abs(LIN - Math.sqrt(4.1) - 0.00015) < 0.00001, '√4,1 ≈ 2,025, Fehler 0,00015');
export const NEWTON: number[] = [2];
for (let i = 0; i < 4; i++) {
  const x = NEWTON[NEWTON.length - 1];
  NEWTON.push(x - (x * x - 2) / (2 * x));
}
ok(NEWTON[1] === 1.5 && Math.abs(NEWTON[2] - 1.41667) < 5e-6 && Math.abs(NEWTON[3] - 1.414216) < 5e-7, 'Newton 1,5; 1,41667; 1,414216');
ok(NEWTON.slice(1).every((x, i) => Math.abs(x - 0.5 * (NEWTON[i] + 2 / NEWTON[i])) < 1e-15), 'Newton = Heron');
ok(Math.abs(Math.sin(1e-6) / 1e-6 - Math.cos(0) / 1) < 1e-9, "L'Hospital: sin x / x → cos 0 / 1 = 1");
ok((0 + 1) / (0 + 2) === 0.5 && 1 / 1 === 1, '(x + 1)/(x + 2) bei 0: ½, falsch abgeleitet 1');
