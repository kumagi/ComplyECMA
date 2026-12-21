/*---
description: jit basic/testArrayConcat.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

var x = Array(4);
x[0] = 1;
x[1] = 2;
x[2] = 3;
var y = x.concat();
assertEq(y[3], undefined);

var z = x.concat(/abc/).pop();
assertEq(z.source, "abc");

;__ce.end(undefined);
