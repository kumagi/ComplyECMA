/*---
group: small
title: The executor of a finished promise capability
---*/
function step(i) {
  var p = bigBuffer();
  function C(ex) {
    keep.push(ex);
    ex(
      function () {
        return p;
      },
      function () {}
    );
    return {};
  }
  Promise.resolve.call(C, 1);
}
