/*---
description: jit basic/testHOTLOOPSize.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function test8Size() {
    return 8 > 1;
}
assertEq(test8Size(), true);

;__ce.end(undefined);
