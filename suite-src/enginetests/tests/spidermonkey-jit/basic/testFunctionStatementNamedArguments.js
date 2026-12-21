/*---
description: jit basic/testFunctionStatementNamedArguments.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var g;
function foo(b) {
    if (b)
        function arguments() {};
    return arguments;
}

var a = foo(true);
assertEq(typeof a, "function");
assertEq(a.name, "arguments");

;__ce.end(undefined);
