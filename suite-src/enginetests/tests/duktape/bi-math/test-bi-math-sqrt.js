/*---
description: duk bi-math/test-bi-math-sqrt.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-number.js]
flags: [noStrict]
---*/
/*
 *  Math.sqrt()
 */

/*@include util-number.js@*/

/*===
2000000
1414214
NaN
NaN
NaN
0
-0
Infinity
===*/

printRounded6(Math.sqrt(4));
printRounded6(Math.sqrt(2));

printExact(Math.sqrt(NaN));
printExact(Math.sqrt(-0.000001));
printExact(Math.sqrt(Number.NEGATIVE_INFINITY));
printExact(Math.sqrt(+0));
printExact(Math.sqrt(-0));
printExact(Math.sqrt(Number.POSITIVE_INFINITY));


;__ce.end("2000000\n1414214\nNaN\nNaN\nNaN\n0\n-0\nInfinity\n");
