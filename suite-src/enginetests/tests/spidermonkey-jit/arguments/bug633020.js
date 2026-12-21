/*---
description: jit arguments/bug633020.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var N = 10;
function f(b) {
    var a = [];
    for (var i = 0; i < N; i++)
        a[i] = {};
    a[N-1] = arguments;
    for (var i = 0; i < N; i++)
        a[i][0] = i;
    assertEq(b, N - 1);
}
f(null);

;__ce.end(undefined);
