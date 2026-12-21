/*---
description: jit basic/bug643733.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var x;
assertEq(-(typeof (x+x)), NaN);
assertEq(-(typeof Math.abs()), NaN);


;__ce.end(undefined);
