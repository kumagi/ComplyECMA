/*---
description: sm js1_8_5/extensions/decompile-for-of.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-js1_8_5-shell.js, sm-js1_8_5-extensions-shell.js, sm-shell.js]
flags: [noStrict]
---*/
// The decompiler can handle the implicit call to @@iterator in a for-of loop.

var x;
function check(code, msg) {
    var s = "no exception thrown";
    try {
        eval(code);
    } catch (exc) {
        s = exc.message;
    }

    assertEq(s, msg);
}

x = {};
check("for (var v of x) throw fit;", "x is not iterable");
check("[...x]", "x is not iterable");
check("Math.hypot(...x)", "x is not iterable");

x[Symbol.iterator] = "potato";
check("for (var v of x) throw fit;", "x is not iterable");

x[Symbol.iterator] = {};
check("for (var v of x) throw fit;", "x[Symbol.iterator] is not a function");

if (typeof reportCompare === "function")
    reportCompare(0, 0, "ok");

;__ce.end(undefined);
