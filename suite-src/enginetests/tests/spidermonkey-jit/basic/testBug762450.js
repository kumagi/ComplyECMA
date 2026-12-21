/*---
description: jit basic/testBug762450.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(a, b, c) {
    arguments[0] = 3;
    return (c--) + 1;
}
var r = f();
print(r);
assertEq(r !== r, true);

;__ce.end(undefined);
