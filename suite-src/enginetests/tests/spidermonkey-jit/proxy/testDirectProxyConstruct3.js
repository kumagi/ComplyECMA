/*---
description: jit proxy/testDirectProxyConstruct3.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Return the trap result
function setFoo(x,y) { this.foo = x + y; }
var handler = { construct: function (target, args) { return { foo : args[0] * args[1]}; } }

for (let proxy of [new Proxy(setFoo, handler), Proxy.revocable(setFoo, handler).proxy]) {
    var obj1 = new proxy(2, 3);
    assertEq(obj1.foo, 6);
    obj1.bar = proxy;
    var obj2 = new obj1.bar(2, 3);
    assertEq(obj2.foo, 6);
}

;__ce.end(undefined);
