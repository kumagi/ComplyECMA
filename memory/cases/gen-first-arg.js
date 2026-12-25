/*---
group: small
title: The argument of the first next() of a generator
---*/
function* g() {
  yield 1;
  yield 2;
}
function step(i) {
  var it = g();
  it.next(bigBuffer());
  keep.push(it);
}
