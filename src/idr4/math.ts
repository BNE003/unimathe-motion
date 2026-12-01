// DR-V4: Zahlen des Videos mit Prüfungen. Fahrt s(t) = 120t − (120/2π)·sin 2πt, Sekante 120, Tangenten parallel bei
// t = 0,25 und 0,75, Abschnittskontrolle, |x| auf [−1, 2].
import {ok} from '../img/kitSet';

export const s = (t: number) => 120 * t - (120 / (2 * Math.PI)) * Math.sin(2 * Math.PI * t);
export const v = (t: number) => 120 - 120 * Math.cos(2 * Math.PI * t);
ok(Math.abs(s(1) - 120) < 1e-9 && s(0) === 0, '120 km in einer Stunde');
ok(v(0) === 0 && Math.abs(v(0.25) - 120) < 1e-9 && Math.abs(v(0.75) - 120) < 1e-9, 'Tacho 120 bei t = 0,25 und 0,75, Start aus dem Stand');
export const C0 = -120 / (2 * Math.PI);
ok(Math.abs(s(0.25) - (30 + C0)) < 1e-9, 'Berührpunkt der parallelen Geraden');
ok(10 / (4 / 60) === 150, '10 km in 4 Minuten = 150 km/h');
ok((Math.abs(2) - Math.abs(-1)) / 3 === 1 / 3, '|x| auf [−1, 2]: mittlere Steigung 1/3');
