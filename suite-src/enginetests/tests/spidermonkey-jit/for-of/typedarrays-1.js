/*---
description: jit for-of/typedarrays-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// for-of can iterate over typed arrays.

var a = new Int8Array([0, 1, -7, 3])
var s = '';
for (var v of a)
    s += v + ',';
assertEq(s, '0,1,-7,3,');

;__ce.end(undefined);
