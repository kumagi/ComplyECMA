/*---
description: jit proxy/testDirectProxyGetOwnPropertyDescriptor6.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Return undefined if the trap returns undefined
var target = {};
Object.defineProperty(target, 'foo', {
    configurable: true
});

var handler = { getOwnPropertyDescriptor: () => undefined };
for (let p of [new Proxy(target, handler), Proxy.revocable(target, handler).proxy])
    assertEq(Object.getOwnPropertyDescriptor(p, 'foo'), undefined);

;__ce.end(undefined);
