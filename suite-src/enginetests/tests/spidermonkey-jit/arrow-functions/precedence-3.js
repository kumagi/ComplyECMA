/*---
description: jit arrow-functions/precedence-3.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// => binds tighter than , (on the other side)

var h = (a => a, 13);  // sequence expression
assertEq(h, 13);

;__ce.end(undefined);
