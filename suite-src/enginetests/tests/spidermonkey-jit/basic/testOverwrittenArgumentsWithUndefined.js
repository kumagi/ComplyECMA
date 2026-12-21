/*---
description: jit basic/testOverwrittenArgumentsWithUndefined.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f() {
    var a = arguments;
    eval("assertEq(arguments[0], 42)");
    eval("assertEq(arguments, a)");
    arguments = undefined;
    eval("assertEq(arguments, undefined)");
    arguments = a;
    eval("assertEq(arguments[0], 42)");
    eval("assertEq(arguments, a)");
}
f(42);

function f(z) {
    var a = arguments;
    eval("assertEq(arguments[0], 42)");
    eval("assertEq(arguments, a)");
    arguments = undefined;
    eval("assertEq(arguments, undefined)");
    z = 17;
    eval("assertEq(a[0], 17)");
    a[0] = 'ponies';
    eval("assertEq(z, 'ponies')");
}
f(42);

;__ce.end(undefined);
