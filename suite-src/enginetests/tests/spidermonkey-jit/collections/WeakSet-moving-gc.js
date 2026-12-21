/*---
description: jit collections/WeakSet-moving-gc.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var ws = new WeakSet;
var A = [];
for (var i = 0; i < 1024; ++i) {
    var value = {};
    ws.add(value);
    A.push(value);
}
gc();
for (i = 0; i < A.length; A++) {
    value = A[i];
    assertEq(ws.has(value), true);
}

;__ce.end(undefined);
