/*---
description: jit basic/spread-call-invalid-syntax.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + "asserts.js");

var offenders = [
    "f(1 ... n)",
    "f(...x for (x in y))",
    "f(...)",
    "f(...,)",
    "f(... ...[])",
    "f(...x,)",
    "f(x, ...)",
    "f(...x, x for (x in y))",
    "f(x for (x in y), ...x)"
];
for (var sample of offenders) {
    assertThrowsInstanceOf(function() { eval(sample); }, SyntaxError);
}

;__ce.end(undefined);
