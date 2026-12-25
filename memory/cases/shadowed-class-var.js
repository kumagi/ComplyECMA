/*---
group: small
title: A closure whose class hides the outer variable
---*/
function outer() {
  const x = bigBuffer();
  x[0] = 1;
  return function inner() {
    for (let i = 0; i < 1; i++) {
      const c = class x extends x {};
    }
  };
}
function step(i) {
  keep.push(outer());
}
