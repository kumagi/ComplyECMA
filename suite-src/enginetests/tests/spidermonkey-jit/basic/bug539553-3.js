/*---
description: jit basic/bug539553-3.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function g(x) {
    assertEq(arguments.length, 1);
    assertEq(x.length, 4);
}

function f() {
    for (var i = 0; i < 9; i++)
        g(arguments);
}

f(1, 2, 3, 4);

;__ce.end(undefined);
