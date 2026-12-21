/*---
description: jit basic/testBug878429.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function negZeroMinusNegZero()
{
  var x = -0.0;
  var y = -0.0;
  return +(x - y);
}

assertEq(1 / negZeroMinusNegZero(), Infinity);
assertEq(1 / negZeroMinusNegZero(), Infinity);

;__ce.end(undefined);
