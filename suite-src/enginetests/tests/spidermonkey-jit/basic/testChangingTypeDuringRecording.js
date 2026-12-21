/*---
description: jit basic/testChangingTypeDuringRecording.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
X = { value: "" }
z = 0;
for (var i = 0; i < 20; i++) {
    Object.defineProperty(this, "z", X);
    z = 1;
}

;__ce.end(undefined);
