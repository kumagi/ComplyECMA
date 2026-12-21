/*---
description: jit basic/bug1203790.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
gczeal(14);
verifyprebarriers();
x = [];
Array.prototype.push.call(x, new Uint8Array());
Array.prototype.some.call(x, function() {
    try {
        y.toString();
    } catch (e) {}
});
Array.prototype.shift.call(x);

;__ce.end(undefined);
