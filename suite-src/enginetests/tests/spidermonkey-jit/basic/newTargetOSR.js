/*---
description: jit basic/newTargetOSR.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testOSRNewTarget(expected) {
    for (let i = 0; i < 1100; i++)
        assertEq(new.target, expected);
}

new testOSRNewTarget(testOSRNewTarget);

;__ce.end(undefined);
