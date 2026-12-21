/*---
description: jit basic/forVarInWith.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function forVarInWith() {
    function foo() { return {notk:42}; }
    function bar() { return {p:1, q:2, r:3, s:4, t:5}; };
    var o = foo();
    var a = [];
    with (o) {
        for (var k in bar())
            a[a.length] = k;
    }
    return a.join("");
}
assertEq(forVarInWith(), "pqrst");

;__ce.end(undefined);
