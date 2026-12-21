/*---
description: jit proxy/testDirectProxyGet5.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Return the trap result
var target = { foo: 'bar' };
var s1 = Symbol("moon"), s2 = Symbol("sun");
target[s1] = "wrong";

var handler = { };
for (let p of [new Proxy(target, handler), Proxy.revocable(target, handler).proxy]) {
    handler.get = (() => 'baz');
    assertEq(p.foo, 'baz');

    handler.get = (() => undefined);
    assertEq(p.foo, undefined);

    handler.get = (() => s2);
    assertEq(p[s1], s2);
}

;__ce.end(undefined);
