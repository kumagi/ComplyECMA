/*---
description: jit collections/Map-Set-moving-gc.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var m = new Map;
var s = new Set;

var A = [];
for (var i = 0; i < 1024; ++i) {
    var key = {i:i};
    m.set(key, i);
    s.add(key);
    A.push(key);
}
gc();
for (var i in A) {
    var key = A[i];
    assertEq(m.has(key), true);
    assertEq(s.has(key), true);
}

;__ce.end(undefined);
