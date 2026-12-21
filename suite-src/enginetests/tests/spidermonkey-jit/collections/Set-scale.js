/*---
description: jit collections/Set-scale.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Sets can hold at least 64K values.

var N = 1 << 16;
var s = new Set;
for (var i = 0; i < N; i++)
    assertEq(s.add(i), s);
for (var i = 0; i < N; i++)
    assertEq(s.has(i), true);

;__ce.end(undefined);
