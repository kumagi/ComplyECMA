/*---
description: jit basic/multiple-declared-args-syntax.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
assertEq((function (a, b, a) { return a; })(2, 4, 6), 6);

;__ce.end(undefined);
