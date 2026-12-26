/*---
description: yantra es6/Syntax/proxy/proxy-get.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var p = new Proxy({}, {
    get(t, p, receiver) {
        return p + "." + p;
    }
});

assert.strictEqual(p.a, "a.a");

;__ce.end(undefined);
