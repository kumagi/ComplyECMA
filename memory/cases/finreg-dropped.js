/*---
group: unreachable
title: A FinalizationRegistry target that is its own token
---*/
var fr = new FinalizationRegistry(function () {});
function step(i) {
  var t = { big: bigBuffer() };
  fr.register(t, i, t);
}
