/*---
description: sm ecma_6/Math/cosh-exact.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_6-shell.js, sm-ecma_6-Math-shell.js, sm-shell.js]
flags: [noStrict]
---*/
// Properties of Math.cosh that are guaranteed by the spec.

// If x is NaN, the result is NaN.
assertEq(Math.cosh(NaN), NaN);

// If x is +0, the result is 1.
assertEq(Math.cosh(+0), 1);

// If x is −0, the result is 1.
assertEq(Math.cosh(-0), 1);

// If x is +∞, the result is +∞.
assertEq(Math.cosh(Infinity), Infinity);

// If x is −∞, the result is +∞.
assertEq(Math.cosh(-Infinity), Infinity);


reportCompare(0, 0, "ok");

;__ce.end(undefined);
