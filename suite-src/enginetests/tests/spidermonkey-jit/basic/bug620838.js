/*---
description: jit basic/bug620838.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function g() {
    return "global";
}

function q(fun) {
    return fun();
}

function f(x) {
    if (x) {
        function g() {
            return "local";
        }
        var ans = q(function() {
            return g();
        });
    }
    g = null;
    return ans;
}

assertEq(f(true), "local");

;__ce.end(undefined);
