/*---
description: jit basic/bug806522.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + "asserts.js");

var g = evalcx("lazy");
assertThrowsInstanceOf(
    () => evaluate("{ let eval; eval()}", {global: g}),
    g.TypeError); // eval is not a function
assertEq(evaluate("{ let eval = parseInt; eval()}", {global: g}), NaN);

;__ce.end(undefined);
