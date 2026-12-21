/*---
description: jit proxy/testDirectProxyDefineProperty6.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Bug 1133094 - Proxy.[[DefineOwnProperty]]() should not throw when asked to
// define a configurable accessor property over an existing configurable data
// property on the target, even if the trap leaves the target unchanged.

var hits = 0;
var p = new Proxy({x: 1}, {
    defineProperty(t, k, desc) {
        // don't bother redefining the existing property t.x
        hits++;
        return true;
    }
});

assertEq(Object.defineProperty(p, "x", {get: function () {}}), p);
assertEq(hits, 1);
assertEq(p.x, 1);

;__ce.end(undefined);
