/*---
description: jit basic/testEliminatedGuardWithinAnchor.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testEliminatedGuardWithinAnchor() {
    for (let i = 0; i < 5; ++i) { i / (i * i); }
    return "ok";
}

assertEq(testEliminatedGuardWithinAnchor(), "ok");

;__ce.end(undefined);
