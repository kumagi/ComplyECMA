/*---
description: jit proxy/bug1095973.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var C = {};
var B = new Proxy(C, {});
var A = Object.create(B);
B.x = 1;
assertEq(C.x, 1);

;__ce.end(undefined);
