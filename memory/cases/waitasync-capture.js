/*---
group: pending
title: Atomics.waitAsync whose callback holds its own memory
---*/
function step(i) {
  var s = new SharedArrayBuffer(1048576);
  new Uint8Array(s).fill(1);
  Atomics.waitAsync(new Int32Array(s), 0, 16843009).value.then(function () {
    return s.byteLength;
  });
}
