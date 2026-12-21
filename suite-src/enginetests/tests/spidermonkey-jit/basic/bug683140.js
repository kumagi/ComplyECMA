/*---
description: jit basic/bug683140.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

var g = newGlobal("same-compartment");
g.eval("this.f = function(a) {" +
       "assertEq(a instanceof Array, false);" +
       "a = Array.prototype.slice.call(a);" +
       "assertEq(a instanceof Array, true); }");
g.f([1, 2, 3]);

var g2 = newGlobal();
g2.a = g2.Array(10);
assertEq(g2.a instanceof Array, false);
g2.a = Array.prototype.slice(g2.a);
assertEq(g2.a instanceof Array, true);

;__ce.end(undefined);
