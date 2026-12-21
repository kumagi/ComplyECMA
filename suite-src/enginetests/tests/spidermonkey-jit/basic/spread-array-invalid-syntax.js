/*---
description: jit basic/spread-array-invalid-syntax.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + "asserts.js");

var offenders = [
    "(1 ... n)",
    "[1 ... n]",
    "(...x)",
    "[...x for (x of y)]",
    "[...x, x for (x of y)]",
    "[...]",
    "(...)",
    "[...,]",
    "[... ...[]]",
    "(... ...[])",
    "[x, ...]",
    "(x, ...)"
];
for (var sample of offenders) {
    assertThrowsInstanceOf(function () { eval(sample); }, SyntaxError);
}

;__ce.end(undefined);
