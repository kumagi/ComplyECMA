/*---
description: jit for-of/break-3.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// A labeled break statement can leave multiple for-loops

var log = '';
for (var i = 0; i < 3; i++) {
    a: for (var x of [1, 2, 3]) {
        for (var y of ['.', ':']) {
            log += x + y;
            break a;
        }
    }
}
assertEq(log, "1.1.1.");

;__ce.end(undefined);
