/*---
description: jit basic/testFunApplyMadness2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function g() { assertEq(false, true) }
var ct = 0;

function f(b) {
    if (b) {
        arguments = [false];
        f(false);
    } else {
        g = {
            apply:function(x,y) {
                ++ct;
                assertEq(x, null);
                assertEq(y[0], false);
            }
        };
    }
    g.apply(null, arguments);
}
f(true);
assertEq(ct, 2);

;__ce.end(undefined);
