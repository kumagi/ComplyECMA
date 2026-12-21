/*---
description: jit basic/bug685321-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f() {
    function g() {
        for (var i = 0; i < 3; i++)
        x = i;
    };
    var [x] = [];
    g();
    assertEq(x, 2);
    print(x);
}
f();

;__ce.end(undefined);
