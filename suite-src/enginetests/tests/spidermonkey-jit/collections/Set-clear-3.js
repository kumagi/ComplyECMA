/*---
description: jit collections/Set-clear-3.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Clearing a Set with a nontrivial number of elements works.

var s = new Set();
for (var i = 0; i < 100; i++)
    s.add(i);
assertEq(s.size, i);
s.clear();
assertEq(s.size, 0);
s.add(12);
assertEq(s.has(12), true);

;__ce.end(undefined);
