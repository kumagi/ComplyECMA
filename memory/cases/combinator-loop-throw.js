/*---
group: pending
title: Promise.all that failed halfway through its list
---*/
var never = new Promise(function () {});
function step(i) {
  function C(ex) {
    ex(
      function () {},
      function () {}
    );
    return {};
  }
  C.resolve = function (v) {
    return v;
  };
  Promise.all.call(C, [
    Promise.resolve(bigBuffer()),
    never,
    {
      get then() {
        throw new Error("boom");
      }
    }
  ]);
}
