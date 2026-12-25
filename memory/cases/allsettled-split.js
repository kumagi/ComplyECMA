/*---
group: pending
title: Promise.allSettled of another constructor, already settled
---*/
var never = new Promise(function () {});
function step(i) {
  var big = bigBuffer();
  var r;
  new Promise(function (f) {
    r = f;
  });
  function C(ex) {
    ex(r, function () {});
    this.big = big;
  }
  C.resolve = function (x) {
    return x;
  };
  Promise.allSettled.call(C, [never]);
  r(1);
}
