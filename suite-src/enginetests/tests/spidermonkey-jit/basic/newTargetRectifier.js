/*---
description: jit basic/newTargetRectifier.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testBailoutNewTarget() {
    function Inner(ex, forceRectifier) {
        bailout();
        assertEq(new.target, ex);
    }

    for (let i = 0; i < 1100; i++)
        new Inner(Inner);
}

for (let i = 0; i < 15; i++)
    testBailoutNewTarget();

;__ce.end(undefined);
