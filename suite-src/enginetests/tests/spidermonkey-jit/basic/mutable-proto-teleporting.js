/*---
description: jit basic/mutable-proto-teleporting.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// The teleporting optimization should work correctly
// when we modify an object's proto.

var A = {x: 1};
var B = Object.create(A);

var C = {};
C.__proto__ = B;

function f() {
    for (var i=0; i<25; i++) {
        assertEq(C.x, (i <= 20) ? 1 : 3);
        if (i === 20) {
            B.x = 3;
        }
    }
}
f();

;__ce.end(undefined);
