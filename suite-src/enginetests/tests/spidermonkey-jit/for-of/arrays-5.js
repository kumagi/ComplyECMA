/*---
description: jit for-of/arrays-5.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// for-of on an empty array does nothing.

for (var x of [])
    fail();

;__ce.end(undefined);
