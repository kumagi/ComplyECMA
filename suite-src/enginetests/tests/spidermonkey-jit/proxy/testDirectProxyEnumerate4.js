/*---
description: jit proxy/testDirectProxyEnumerate4.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
// Returning primitive from [[Enumerate]] handler
load(libdir + "asserts.js");

let handler = {
    enumerate: function() {
        return undefined;
    }
};

let proxy = new Proxy({}, handler);

assertThrowsInstanceOf(function() {
    for (let x in proxy)
        assertEq(true, false);
}, TypeError)

;__ce.end(undefined);
