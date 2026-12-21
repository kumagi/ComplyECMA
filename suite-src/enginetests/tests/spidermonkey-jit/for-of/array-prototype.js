/*---
description: jit for-of/array-prototype.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// for-of works on Array.prototype.

var v;
for (v of Array.prototype)
    throw "FAIL";

var s = '';
Array.prototype.push('a', 'b');
for (v of Array.prototype)
    s += v;
assertEq(s, 'ab');

;__ce.end(undefined);
