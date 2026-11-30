// RI-V5: Zahlen des Videos mit Prüfungen. Neunerprobe und Elferprobe für 1234 · 5678, Rechenfehler und Zahlendreher.
import {ok} from '../img/kitSet';
import {mod} from '../igr/kitGroup';
import {altqs, qs} from '../iri/kitRing';

export const A = 1234;
export const B = 5678;
export const C: number = 7006652;
export const WRONG = 7006642;
export const SWAP: number = 7060652;
ok(A * B === C, '1234 · 5678 = 7 006 652');
ok(mod(A, 9) === 1 && mod(B, 9) === 8 && mod(C, 9) === 8 && qs(B) === 26 && qs(C) === 26, 'Reste mod 9: 1, 8, 8');
ok(qs(A) === 10 && qs(WRONG) === 25 && mod(WRONG, 9) === 7, 'Rechenfehler: Quersumme 25, Rest 7');
ok(qs(SWAP) === 26 && mod(SWAP, 9) === 8 && SWAP !== C, 'Zahlendreher besteht die Neunerprobe');
ok(altqs(A) === 2 && altqs(B) === 2 && altqs(C) === 4 && altqs(SWAP) === 16, 'alternierende Quersummen 2, 2, 4, 16');
ok(mod(A, 11) === 2 && mod(B, 11) === 2 && mod(C, 11) === 4 && mod(SWAP, 11) === 5, 'Reste mod 11: 2, 2, 4, 5');
ok(Array.from({length: 20000}, (_, x) => x).every((x) => mod(x, 9) === mod(qs(x), 9) && mod(x, 11) === mod(altqs(x), 11)), 'Quersummenregeln');
