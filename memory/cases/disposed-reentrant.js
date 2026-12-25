/*---
group: small
title: A DisposableStack disposed while something is added
---*/
function step(i) {
  var s = new DisposableStack();
  (function () {
    var big = bigBuffer();
    try {
      s.use({
        big: big,
        get [Symbol.dispose]() {
          s.dispose();
          return function () {
            return big[0];
          };
        }
      });
    } catch (e) {}
  })();
  keep.push(s);
}
