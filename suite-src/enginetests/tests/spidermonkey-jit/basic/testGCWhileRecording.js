/*---
description: jit basic/testGCWhileRecording.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function test() {
    for (let z = 0; z < 4; ++z) {
      uneval({ x: 9 });
      gc()
    }
    return "pass";
}
assertEq(test(), "pass");

;__ce.end(undefined);
