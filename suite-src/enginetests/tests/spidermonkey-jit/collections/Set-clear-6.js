/*---
description: jit collections/Set-clear-6.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Clearing a Set doesn't affect expando properties.

var s = new Set();
s.x = 3;
s.clear();
assertEq(s.x, 3);

;__ce.end(undefined);
