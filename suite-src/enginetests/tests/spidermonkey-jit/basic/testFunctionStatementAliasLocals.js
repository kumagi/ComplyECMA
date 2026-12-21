/*---
description: jit basic/testFunctionStatementAliasLocals.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f1(b) {
    var w = 3;
    if (b)
        function w() {}
    return w;
}
assertEq(typeof f1(true), "function");
assertEq(f1(false), 3);

function f2(b, w) {
    if (b)
        function w() {}
    return w;
}
assertEq(typeof f2(true, 3), "function");
assertEq(f2(false, 3), 3);

;__ce.end(undefined);
