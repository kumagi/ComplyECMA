/*---
description: jit basic/bug642154.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
assertEq(Math.pow(1, undefined), NaN);
assertEq(Math.pow(1, null), 1);
assertEq(Math.pow(1, true), 1);
assertEq(Math.pow(1, false), 1);
assertEq(Math.pow(1, 0), 1);
assertEq(Math.pow(1, -0), 1);
assertEq(Math.pow(1, NaN), NaN);
assertEq(Math.pow(1, {}), NaN);
assertEq(Math.pow(1, {valueOf: function() { return undefined; }}), NaN);

x = 2.2;
assertEq(Math.pow(x - 1.2, undefined), NaN);

var y;
assertEq(Math.pow(1, y), NaN);


;__ce.end(undefined);
