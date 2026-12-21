/*---
description: jit proxy/testDirectProxyApply1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Forward to the target if the trap is undefined
var target = function (x, y) {
    return x + y;
}
for (let p of [new Proxy(target, {}), Proxy.revocable(target, {}).proxy])
    assertEq(p(2, 3), 5);

;__ce.end(undefined);
