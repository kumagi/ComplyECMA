/*---
description: jit collections/Map-clear-3.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Clearing a Map with a nontrivial number of elements works.

var m = new Map();
for (var i = 0; i < 100; i++)
    m.set(i, i);
assertEq(m.size, i);
m.clear();
assertEq(m.size, 0);
m.set("a", 1);
assertEq(m.get("a"), 1);

;__ce.end(undefined);
