/*---
description: jit arguments/defaults-bound-to-function.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + "asserts.js");

function f(a=42) {
    return a;
    function a() { return 19; }
}
assertEq(f()(), 19);
function h(a=b, b=43) {
    return [a, b];
    function b() { return 42; }
}
var res = h();
assertEq(res[0], undefined);
assertEq(res[1](), 42);
function i(b=FAIL) {
    function b() {}
}
assertThrowsInstanceOf(i, ReferenceError);
i(42);
function j(a=(b=42), b=8) {
    return b;
    function b() { return 43; }
}
assertEq(j()(), 43);
function k(a=(b=42), b=8) {
    return b;
    function a() { return 43; }
}
assertEq(k(), 42);
function l(a=8, b=a) {
    return b;
    function a() { return 42; }
}
assertEq(l(), 8);
function m([a, b]=[1, 2], c=a) {
  function a() { return 42; }
  assertEq(typeof a, "function");
  assertEq(a(), 42);
  assertEq(b, 2);
  assertEq(c, 1);
}
m();

;__ce.end(undefined);
