/*---
description: jit collections/Set-clear-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Clearing an empty Set has no effect.

var s = new Set();
for (var i = 0; i < 2; i++) {
    s.clear();
    assertEq(s.size, 0);
    assertEq(s.has(undefined), false);
}

;__ce.end(undefined);
