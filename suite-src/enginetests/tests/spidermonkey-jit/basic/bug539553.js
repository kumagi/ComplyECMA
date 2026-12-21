/*---
description: jit basic/bug539553.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function g(x) {
    assertEq(x.length, 1);
}

function f() {
    arguments.length = 1;
    for (var i = 0; i < 9; i++)
        g(arguments);
}

f();

;__ce.end(undefined);
