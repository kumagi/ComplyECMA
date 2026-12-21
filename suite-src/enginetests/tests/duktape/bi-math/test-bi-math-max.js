/*---
description: duk bi-math/test-bi-math-max.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-number.js]
flags: [noStrict]
---*/
/*
 *  Math.max()
 */

/*@include util-number.js@*/

/*===
456
Infinity
123
0
-0
-Infinity
NaN
0
0
===*/

printExact(Math.max(123, -123, 456, 234));
printExact(Math.max(123, -123, Number.POSITIVE_INFINITY, 234));
printExact(Math.max(123));

printExact(Math.max(+0));
printExact(Math.max(-0));

printExact(Math.max());  // -> -Infinity (!)
printExact(Math.max(1,2,NaN,4));

printExact(Math.max(+0, -0));  // -> +0

printExact(Math.max(-0, +0));  // -> +0


;__ce.end("456\nInfinity\n123\n0\n-0\n-Infinity\nNaN\n0\n0\n");
