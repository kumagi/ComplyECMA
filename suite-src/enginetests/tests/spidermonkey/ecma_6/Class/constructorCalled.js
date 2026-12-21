/*---
description: sm ecma_6/Class/constructorCalled.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_6-shell.js, sm-ecma_6-Class-shell.js, sm-shell.js]
flags: [noStrict]
---*/
// The constructor specified should get called, regardless of order, or
// other distractions

var called = false;
class a { constructor(x) { assertEq(x, 4); called = true } }
new a(4);
assertEq(called, true);

called = false;
var aExpr = class { constructor(x) { assertEq(x, 4); called = true } };
new aExpr(4);
assertEq(called, true);

called = false;
class b { constructor() { called = true } method() { } }
new b();
assertEq(called, true);

called = false;
var bExpr = class { constructor() { called = true } method() { } };
new bExpr();
assertEq(called, true);

called = false;
class c { method() { } constructor() { called = true; } }
new c();
assertEq(called, true);

called = false;
var cExpr = class { method() { } constructor() { called = true; } }
new cExpr();
assertEq(called, true);

called = false;
class d { ["constructor"]() { throw new Error("NO"); } constructor() { called = true; } }
new d();
assertEq(called, true);

called = false;
var dExpr = class { ["constructor"]() { throw new Error("NO"); } constructor() { called = true; } }
new dExpr();
assertEq(called, true);

if (typeof reportCompare === "function")
    reportCompare(0, 0, "OK");

;__ce.end(undefined);
