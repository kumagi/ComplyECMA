/*---
description: jit arguments/rest-invalid-syntax.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + "asserts.js");
var ieval = eval;
var offenders = [["..."], ["...rest"," x"], ["...rest", "[x]"],
                 ["...rest", "...rest2"]];
for (var arglist of offenders) {
    assertThrowsInstanceOf(function () {
        ieval("function x(" + arglist.join(", ") + ") {}");
    }, SyntaxError);
    assertThrowsInstanceOf(function () {
        Function.apply(null, arglist.concat("return 0;"));
    }, SyntaxError);
}
;__ce.end(undefined);
