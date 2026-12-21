/*---
description: jit for-of/arrays-slow-4.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// for-of on an empty slow array does nothing.

var a = [];
a.slow = true;
for (var x of a)
    fail();

;__ce.end(undefined);
