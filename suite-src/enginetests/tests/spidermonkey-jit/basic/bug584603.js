/*---
description: jit basic/bug584603.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var f = 99;

function g(a) {
    if (a) {
        var e = 55;
        function f() {
            print("f");
        }
        assertEq(f == 99, false);
    }
}

g(true);

;__ce.end(undefined);
