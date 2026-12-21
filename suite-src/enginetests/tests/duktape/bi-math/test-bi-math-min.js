/*---
description: duk bi-math/test-bi-math-min.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-number.js]
flags: [noStrict]
---*/
/*
 *  Math.min()
 */

/*@include util-number.js@*/

/*===
-123
-Infinity
123
0
-0
Infinity
NaN
-0
-0
===*/

printExact(Math.min(123, -123, 456, 234));
printExact(Math.min(123, -123, Number.NEGATIVE_INFINITY, 234));
printExact(Math.min(123));

printExact(Math.min(+0));
printExact(Math.min(-0));

printExact(Math.min());  // -> Infinity (!)
printExact(Math.min(1,2,NaN,4));

printExact(Math.min(+0, -0));  // -> -0

printExact(Math.min(-0, +0));  // -> -0


;__ce.end("-123\n-Infinity\n123\n0\n-0\nInfinity\nNaN\n-0\n-0\n");
