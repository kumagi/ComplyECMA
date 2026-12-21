/*---
description: jit collections/Map-clear-6.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Clearing a Map doesn't affect expando properties.

var m = new Map();
m.x = 3;
m.clear();
assertEq(m.x, 3);

;__ce.end(undefined);
