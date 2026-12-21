/*---
description: sm ecma_6/Proxy/regress-bug950407.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_6-shell.js, sm-shell.js]
flags: [noStrict]
---*/
var ab = new ArrayBuffer(5);
var p = new Proxy(ab, {});
var ps = Object.getOwnPropertyDescriptor(Object.prototype, "__proto__").set;
var threw = 0;
try {
    ps.call(p, {});
} catch(ex) {
    threw = 1;
}

reportCompare(1, threw, "Setting __proto__ on a proxy to an ArrayBuffer must throw.");

;__ce.end(undefined);
