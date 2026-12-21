/*---
description: jit basic/putargsReturn.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(a) {
    x = arguments;
    return 99;
}
for (var i = 0; i < 9; i++)
    f(123);
assertEq(x[0], 123);

;__ce.end(undefined);
