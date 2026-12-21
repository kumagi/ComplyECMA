/*---
description: jit proxy/testDirectProxyGetOwnPropertyDescriptor8.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + "asserts.js");

var target = {};
var handler = {
    getOwnPropertyDescriptor: function () { return { value: 2, configurable: true}; }
};

for (let p of [new Proxy(target, handler), Proxy.revocable(target, handler).proxy])
    Object.getOwnPropertyDescriptor(p, 'foo');

Object.preventExtensions(target);
for (let p of [new Proxy(target, handler), Proxy.revocable(target, handler).proxy])
    assertThrowsInstanceOf(() => Object.getOwnPropertyDescriptor(p, 'foo'), TypeError);

;__ce.end(undefined);
