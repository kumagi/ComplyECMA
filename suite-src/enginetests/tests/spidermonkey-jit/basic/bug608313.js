/*---
description: jit basic/bug608313.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

function testInt8Array(L) {
    var f = new Int8Array(8);
    f[0] = 0;          // Don't assert.
}

for (var i = 0; i < 10; i++) {
    testInt8Array(0);
}



;__ce.end(undefined);
