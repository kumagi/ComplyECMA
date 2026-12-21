/*---
description: jit arrow-functions/associativity-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Arrow right-associativity.

var t = a => b => a;
assertEq(t('A')('B'), 'A');

var curry = f => a => b => f(a, b);
var curried_atan2 = curry(Math.atan2);
assertEq(curried_atan2(0)(1), 0);

;__ce.end(undefined);
