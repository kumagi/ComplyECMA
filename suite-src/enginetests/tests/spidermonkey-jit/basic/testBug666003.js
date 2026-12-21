/*---
description: jit basic/testBug666003.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f() {
    f = function() { g(); };
    f();
}
g = f;

var caught = false;
try {
    f();
} catch(e) {
    caught = true;
}
assertEq(caught, true);

;__ce.end(undefined);
