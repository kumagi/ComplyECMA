/*---
group: pending
title: Promise.race of a constructor that returns a large object
---*/
var never = new Promise(function () {});
var rs, rj;
new Promise(function (a, b) {
  rs = a;
  rj = b;
});
function step(i) {
  function C(ex) {
    ex(rs, rj);
    return { big: bigBuffer() };
  }
  C.resolve = function (x) {
    return x;
  };
  Promise.race.call(C, [never]);
}
