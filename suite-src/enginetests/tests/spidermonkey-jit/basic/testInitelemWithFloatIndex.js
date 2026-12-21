/*---
description: jit basic/testInitelemWithFloatIndex.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
for (i = 0; i < 9; i++)
    x = {1.5: 0};
assertEq(x["1.5"], 0);

;__ce.end(undefined);
