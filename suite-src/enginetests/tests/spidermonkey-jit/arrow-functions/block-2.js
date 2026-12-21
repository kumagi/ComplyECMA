/*---
description: jit arrow-functions/block-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Block arrow functions don't return the last expression-statement value automatically.

var f = a => { a + 1; };
assertEq(f(0), undefined);

;__ce.end(undefined);
