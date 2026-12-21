/*---
description: jit basic/bug1170355.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
x = Array(4294967295);
x[1] = 0;
Array.prototype.shift.call(x);

;__ce.end(undefined);
