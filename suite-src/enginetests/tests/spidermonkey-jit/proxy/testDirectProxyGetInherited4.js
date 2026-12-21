/*---
description: jit proxy/testDirectProxyGetInherited4.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// A proxy P whose target is an object X whose prototype is an array V inherits V.length.

var V = [1, 2, 3];
var X = Object.create(V);
var P = new Proxy(X, {});
assertEq(P.length, 3);

;__ce.end(undefined);
