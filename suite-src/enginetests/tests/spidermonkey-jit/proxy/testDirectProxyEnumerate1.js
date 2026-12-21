/*---
description: jit proxy/testDirectProxyEnumerate1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
// for-in with revoked Proxy
load(libdir + "asserts.js");

let {proxy, revoke} = Proxy.revocable({a: 1}, {});

for (let x in proxy)
    assertEq(x, "a")

revoke();

assertThrowsInstanceOf(function() {
    for (let x in proxy)
        assertEq(true, false);
}, TypeError)

;__ce.end(undefined);
