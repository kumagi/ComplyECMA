/*---
description: jit basic/orNaNTest2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-lib-orTestHelper.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + 'orTestHelper.js');
var orNaNTest2 = new Function("return orTestHelper(NaN, 1, 10);");
assertEq(orNaNTest2(), 45);

;__ce.end(undefined);
