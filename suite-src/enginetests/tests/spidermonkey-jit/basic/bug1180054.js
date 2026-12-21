/*---
description: jit basic/bug1180054.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function entryFrame_1(d) {
    assertJitStackInvariants();
}
for (i = 0Xa; i < 40; i++) {
    new entryFrame_1();
}

;__ce.end(undefined);
