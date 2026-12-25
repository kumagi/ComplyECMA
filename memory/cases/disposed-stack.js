/*---
group: small
title: A disposed DisposableStack
---*/
function step(i) {
  var s = new DisposableStack();
  (function () {
    var big = bigBuffer();
    s.use({
      big: big,
      [Symbol.dispose]() {
        return big[0];
      }
    });
  })();
  s.dispose();
  keep.push(s);
}
