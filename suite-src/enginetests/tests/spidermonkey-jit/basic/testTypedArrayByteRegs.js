/*---
description: jit basic/testTypedArrayByteRegs.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Uint8Array and Int8Array need single byte registers.
// Test for id and value having the same backing.
function f() {
    var x = new Uint8Array(30);
    for (var i=0; i<x.length; i++) {
        x[i] = i;
    }

    var res = 0;
    for (var i=0; i<x.length; i++) {
        res += x[i];
    }
    assertEq(res, 435);
}
f();

// Test for id and value having a different backing.
function g() {
    var x = new Int8Array(30);
    for (var i=1; i<x.length; i++) {
        x[i-1] = i;
    }

    var res = 0;
    for (var i=0; i<x.length; i++) {
        res += x[i];
    }
    assertEq(res, 435);
}
g();

;__ce.end(undefined);
