/*---
description: jit basic/bug621022-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(j) {
    var a = [[1],[1],[1],[1],[1],[1],[1],[1],[1],arguments];
    var b;
    for (var i = 0; i < a.length; i++) {
        delete a[i][0];
        b = arguments[0];
    }
    assertEq(b === undefined, true);
}

f(1);



;__ce.end(undefined);
