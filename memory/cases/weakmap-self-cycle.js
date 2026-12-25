/*---
group: unreachable
title: A WeakMap entry whose value refers to its key
---*/
var wm = new WeakMap();
function step(i) {
  var k = {};
  wm.set(k, { k: k, big: bigBuffer() });
}
