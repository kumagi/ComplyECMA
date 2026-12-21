/*---
description: jit basic/globalOptimize-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
/* Test that NaN does not trigger js_InitMathClass & constants while parsing. */
var NaN

var x = 2;


;__ce.end(undefined);
