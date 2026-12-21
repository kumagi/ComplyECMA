/*---
description: jit arrow-functions/return-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// return exits the innermost enclosing arrow (not an enclosing function)

function f() {
    var g = x => { return !x; };
    return "f:" + g(true);
}

assertEq(f(), "f:false");

;__ce.end(undefined);
