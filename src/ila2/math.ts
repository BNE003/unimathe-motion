// Mathematik von LA-V2 „Zwei Pfeile genügen“. Alle Zahlen im Bild kommen von hier.
import {add, M2, mul, P2, sc} from '../ima/kit2d';

const check = (ok: boolean, msg: string) => {
  if (!ok) throw new Error('LA-V2 Mathe: ' + msg);
};
export const B1: P2 = [1, 1];
export const B2: P2 = [1, -1];
export const FB1: P2 = [2, 0];
export const FB2: P2 = [0, 2];
export const F: M2 = [
  [1, 1],
  [1, -1],
];
export const V: P2 = [3, 1]; // = 2·b₁ + 1·b₂
export const FV: P2 = [4, 2];
// Basis-Gitter: (a, b) ↦ a·b₁ + b·b₂
export const Bmat: M2 = [
  [1, 1],
  [1, -1],
];

check(mul(F, B1).join() === FB1.join() && mul(F, B2).join() === FB2.join(), 'f(b₁) = (2, 0), f(b₂) = (0, 2)');
check(add(sc(B1, 2), B2).join() === V.join(), 'v = 2b₁ + b₂');
check(mul(F, V).join() === FV.join() && add(sc(FB1, 2), FB2).join() === FV.join(), 'f(v) = 2f(b₁) + f(b₂) = (4, 2)');
check(add(sc(B1, 0.5), sc(B2, 0.5)).join() === '1,0' && add(sc(B1, 0.5), sc(B2, -0.5)).join() === '0,1', 'e₁ = ½b₁ + ½b₂, e₂ = ½b₁ − ½b₂');
check(mul(F, [1, 0]).join() === '1,1' && mul(F, [0, 1]).join() === '1,-1', 'f(e₁) = (1, 1), f(e₂) = (1, −1)');
