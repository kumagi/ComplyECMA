/*---
description: jit collections/Map-scale.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Maps can hold at least 64K values.

var N = 1 << 16;
var m = new Map;
for (var i = 0; i < N; i++)
    assertEq(m.set(i, i), m);
for (var i = 0; i < N; i++)
    assertEq(m.get(i), i);

;__ce.end(undefined);
