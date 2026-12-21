/*---
description: sm ecma_6/Math/log10-exact.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_6-shell.js, sm-ecma_6-Math-shell.js, sm-shell.js]
flags: [noStrict]
---*/
// Properties of Math.log10 that are guaranteed by the spec.

// If x is NaN, the result is NaN.
assertEq(Math.log10(NaN), NaN);

// If x is less than 0, the result is NaN.
assertEq(Math.log10(-1e-10), NaN);
assertEq(Math.log10(-1e-5), NaN);
assertEq(Math.log10(-1e-1), NaN);
assertEq(Math.log10(-Number.MIN_VALUE), NaN);
assertEq(Math.log10(-Number.MAX_VALUE), NaN);
assertEq(Math.log10(-Infinity), NaN);

for (var i = -1; i > -10; i--)
    assertEq(Math.log10(i), NaN);

// If x is +0, the result is −∞.
assertEq(Math.log10(+0), -Infinity);

// If x is −0, the result is −∞.
assertEq(Math.log10(-0), -Infinity);

// If x is 1, the result is +0.
assertEq(Math.log10(1), +0);

// If x is +∞, the result is +∞.
assertEq(Math.log10(Infinity), Infinity);


reportCompare(0, 0, 'ok');

;__ce.end(undefined);
