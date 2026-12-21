/*---
description: jit basic/bug654668.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var summary = 'foo';
function X(n) {
    var y = [];
    while (summary + y[0]) {
        break;
    }
}
X();

// Don't crash wthi -m -n -a

;__ce.end(undefined);
