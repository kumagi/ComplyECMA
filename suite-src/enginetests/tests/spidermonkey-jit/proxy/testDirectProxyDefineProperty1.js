/*---
description: jit proxy/testDirectProxyDefineProperty1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Forward to the target if the trap is not defined

var target;
function testProxy(p, key) {
    Object.defineProperty(p, key, {
        value: 'bar',
        writable: true,
        enumerable: false,
        configurable: true
    });
    var desc = Object.getOwnPropertyDescriptor(target, key);
    assertEq(desc.value, 'bar');
    assertEq(desc.writable, true);
    assertEq(desc.enumerable, false);
    assertEq(desc.configurable, true);
}

for (var key of ['foo', Symbol("quux")]) {
    target = {};
    testProxy(new Proxy(target, {}), key);
    target = {};
    testProxy(Proxy.revocable(target, {}).proxy, key);
}

;__ce.end(undefined);
