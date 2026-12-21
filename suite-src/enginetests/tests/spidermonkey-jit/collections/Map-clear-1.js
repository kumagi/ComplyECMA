/*---
description: jit collections/Map-clear-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Clearing an empty Map has no effect.

var m = new Map();
for (var i = 0; i < 2; i++) {
    m.clear();
    assertEq(m.size, 0);
    assertEq(m.has(undefined), false);
}

;__ce.end(undefined);
