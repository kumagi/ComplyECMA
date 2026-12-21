/*---
description: jit bug765479.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/


function f(arr) {
    return arr[0] + arr[1] + assertEq[2];
}
var g2 = f("var b = 2;");

;__ce.end(undefined);
