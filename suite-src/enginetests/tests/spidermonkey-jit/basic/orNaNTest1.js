/*---
description: jit basic/orNaNTest1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-lib-orTestHelper.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + 'orTestHelper.js');
var orNaNTest1 = new Function("return orTestHelper(NaN, NaN, 10);");
assertEq(orNaNTest1(), 0);

;__ce.end(undefined);
