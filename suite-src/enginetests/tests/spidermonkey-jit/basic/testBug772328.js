/*---
description: jit basic/testBug772328.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(x) {
    function x() {}
    arguments[0] = 42;
    return x;
}
assertEq(f(0), 42);

function g(x) {
    function x() {}
    assertEq(arguments[0], x);
}
g(0);

var caught = false;
try {
    (function h(x) { function x() {} }).blah.baz;
} catch (e) {
    caught = true;
}
assertEq(caught, true);

;__ce.end(undefined);
