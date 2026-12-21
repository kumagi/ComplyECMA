/*---
description: jit proxy/testDirectProxyEnumerate3.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Basic [[Enumerate]] functionality test
let inner = [];
let handler = {
    enumerate: function(target) {
        assertEq(target, inner);
        assertEq(arguments.length, 1);
        assertEq(this, handler);
        return (function*() { yield 'a'; })();
    }
};

let x;
for (let y in new Proxy(inner, handler)) {
    x = y;
}
assertEq(x, 'a');

;__ce.end(undefined);
