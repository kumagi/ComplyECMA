/*---
group: unreachable
title: Constructors with a large prototype, used once
---*/
function make(C) {
  return new C();
}
function step(i) {
  function C() {}
  C["p" + (i % 7)] = 1;
  C.prototype.big = bigBuffer();
  make(C);
}
