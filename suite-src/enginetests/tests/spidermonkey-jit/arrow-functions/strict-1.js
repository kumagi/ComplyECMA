/*---
description: jit arrow-functions/strict-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
// arrow functions are not implicitly strict-mode code

load(libdir + "asserts.js");

var f = a => { with (a) return f(); };
assertEq(f({f: () => 7}), 7);

f = a => function () { with (a) return f(); };
assertEq(f({f: () => 7})(), 7);

f = (a = {x: 1, x: 2}) => b => { "use strict"; return a.x; };
assertEq(f()(0), 2);


;__ce.end(undefined);
