/*---
description: jit collections/Set-size.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Each Set has its own size.

var s1 = new Set(), s2 = new Set();
for (var i = 0; i < 30; i++)
    s1.add(i);
assertEq(s1.size, 30);
assertEq(s2.size, 0);

;__ce.end(undefined);
