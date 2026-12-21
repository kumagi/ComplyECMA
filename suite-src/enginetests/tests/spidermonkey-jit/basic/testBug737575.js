/*---
description: jit basic/testBug737575.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(s) {
    return arguments[s];
}

for (var i = 0; i < 10; ++i)
    assertEq(f(String(i+1), 0,1,2,3,4,5,6,7,8,9), i);

;__ce.end(undefined);
