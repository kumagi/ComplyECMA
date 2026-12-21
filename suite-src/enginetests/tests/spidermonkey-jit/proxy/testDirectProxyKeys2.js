/*---
description: jit proxy/testDirectProxyKeys2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
/*
 * Call the trap with the handler as the this value, and the target as the first
 * argument
 */
var target = {};
var called;
var handler = {
    ownKeys: function (target1) {
        assertEq(this, handler);
        assertEq(target1, target);
        called = true;
        return [];
    }
};

for (let p of [new Proxy(target, handler), Proxy.revocable(target, handler).proxy]) {
    called = false;
    Object.keys(new Proxy(target, handler));
    assertEq(called, true);
}

;__ce.end(undefined);
