/*---
description: jit collections/WeakMap-moving-gc.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var wm = new WeakMap;
var A = [];
for (var i = 0; i < 1024; ++i) {
    var key = {i:i};
    wm.set(key, i);
    A.push(key);
}
gc();
for (var i in A) {
    var key = A[i];
    assertEq(wm.has(key), true);
}

;__ce.end(undefined);
