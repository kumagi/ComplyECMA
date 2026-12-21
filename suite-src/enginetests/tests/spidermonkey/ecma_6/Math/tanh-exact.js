/*---
description: sm ecma_6/Math/tanh-exact.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_6-shell.js, sm-ecma_6-Math-shell.js, sm-shell.js]
flags: [noStrict]
---*/
// Properties of Math.tanh that are guaranteed by the spec.

// If x is NaN, the result is NaN.
assertEq(Math.tanh(NaN), NaN);

// If x is +0, the result is +0.
assertEq(Math.tanh(+0), +0);

// If x is −0, the result is −0.
assertEq(Math.tanh(-0), -0);

// If x is +∞, the result is +1.
assertEq(Math.tanh(Number.POSITIVE_INFINITY), +1);

// If x is −∞, the result is -1.
assertEq(Math.tanh(Number.NEGATIVE_INFINITY), -1);


reportCompare(0, 0, "ok");

;__ce.end(undefined);
