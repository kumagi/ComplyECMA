/*---
description: jit proxy/testDirectProxyApply3.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Return the trap result
// Man, wouldn't haskell's "uninfix" be cleaner? (+)
function justAdd(x, y) {
    return x + y;
}

var handler = { apply : function (target, receiver, args) { return args[0] * args[1]; } };

for (let p of [new Proxy(justAdd, handler), Proxy.revocable(justAdd, handler).proxy])
    assertEq(p(2,3), 6);

;__ce.end(undefined);
