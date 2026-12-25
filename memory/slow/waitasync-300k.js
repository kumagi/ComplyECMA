/*---
title: 300,000 waiters on one address
---*/
var ia = new Int32Array(new SharedArrayBuffer(4));
for (var i = 0; i < 300000; i++) Atomics.waitAsync(ia, 0, 0);
result = Atomics.notify(ia, 0);
