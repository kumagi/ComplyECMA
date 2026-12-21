/*---
description: jit basic/testFunApplyMadness1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function g() { assertEq(false, true) }
var ct = 0;

function f(b) {
    var a = arguments;
    if (b)
        f(false);
    else
        g = {
            apply:function(x,y) {
                ++ct;
                assertEq(x, null);
                assertEq(typeof y[0], "boolean");
            }
        };
    g.apply(null, a);
}
f(true);
assertEq(ct, 2);

;__ce.end(undefined);
