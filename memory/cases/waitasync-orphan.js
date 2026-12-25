/*---
group: pending
title: Atomics.waitAsync on memory nobody else can reach
---*/
function step(i) {
  var s = new SharedArrayBuffer(1048576);
  new Uint8Array(s).fill(1);
  Atomics.waitAsync(new Int32Array(s), 0, 16843009);
}
