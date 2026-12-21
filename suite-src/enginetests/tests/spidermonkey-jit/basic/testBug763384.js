/*---
description: jit basic/testBug763384.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var caught = false;
try {
    ''.match('(');
} catch (e) {
    caught = true;
    assertEq(e instanceof Error, true);
    assertEq(('' + e).indexOf('SyntaxError') === -1, false);
}
assertEq(caught, true);

;__ce.end(undefined);
