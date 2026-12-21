/*---
description: jit arrow-functions/return-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// return from a block function works when there is no other enclosing function

var f = a => {
    if (a)
        return a + 1;
    throw "FAIL";
};

assertEq(f(1), 2);

;__ce.end(undefined);
