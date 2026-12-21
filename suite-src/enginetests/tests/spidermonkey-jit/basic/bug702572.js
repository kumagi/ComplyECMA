/*---
description: jit basic/bug702572.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
eval("function f() { function g() {} return g; }");
assertEq(f().prototype !== f().prototype, true);

function f1() {
    function g1() {
        function h1() { return h1; }
    }
    return g1;
}
assertEq(f1().prototype !== f1().prototype, true);

;__ce.end(undefined);
