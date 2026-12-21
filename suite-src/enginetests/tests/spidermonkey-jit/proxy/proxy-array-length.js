/*---
description: jit proxy/proxy-array-length.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var a = [1, 2, 3];
var p = new Proxy(a, {});
assertEq(p.length, 3);
assertEq(JSON.stringify(p), "[1,2,3]");

;__ce.end(undefined);
