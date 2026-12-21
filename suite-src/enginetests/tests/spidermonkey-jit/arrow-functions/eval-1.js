/*---
description: jit arrow-functions/eval-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Arrow functions in direct eval code.

function f(s) {
    var a = 2;
    return eval(s);
}

var c = f("k => a + k");  // closure should see 'a'
assertEq(c(3), 5);

;__ce.end(undefined);
