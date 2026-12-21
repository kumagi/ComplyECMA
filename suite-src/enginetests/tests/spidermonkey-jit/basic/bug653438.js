/*---
description: jit basic/bug653438.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
assertEq((123456789).toExponential(), "1.23456789e+8");
assertEq((123456789).toExponential(undefined), "1.23456789e+8");

;__ce.end(undefined);
