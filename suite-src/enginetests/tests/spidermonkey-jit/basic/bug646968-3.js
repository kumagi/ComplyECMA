/*---
description: jit basic/bug646968-3.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var s, v = "NOPE";

s = '';
for (let v = 0, x = v; x < 3; x++)
    s += x;
assertEq(s, '012');

s = '';
for (let v = 0, x = eval('v'); x < 3; x++)
    s += x;
assertEq(s, '012');

s = ''
for (let v = 0, x = function () { with ({}) return v; }(); x < 3; x++)
    s += x;
assertEq(s, '012');

;__ce.end(undefined);
