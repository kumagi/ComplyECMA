/*---
description: jit proxy/testDirectProxyEnumerate2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
// Throwing [[Enumerate]] handler
load(libdir + "asserts.js");

let handler = new Proxy({}, {
    get: function(target, name) {
        assertEq(name, "enumerate");
        throw new SyntaxError();
    }
});

let proxy = new Proxy({}, handler);

assertThrowsInstanceOf(function() {
    for (let x in proxy)
        assertEq(true, false);
}, SyntaxError)

;__ce.end(undefined);
