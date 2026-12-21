/*---
description: duk bi-math/test-bi-math-abs.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-number.js]
flags: [noStrict]
---*/
/*
 *  Math.abs()
 */

/*@include util-number.js@*/

/*===
123
123
0
0
NaN
Infinity
Infinity
===*/

printExact(Math.abs(+123));
printExact(Math.abs(-123));
printExact(Math.abs(+0));
printExact(Math.abs(-0));
printExact(Math.abs(Number.NaN));
printExact(Math.abs(Number.POSITIVE_INFINITY));
printExact(Math.abs(Number.NEGATIVE_INFINITY));


;__ce.end("123\n123\n0\n0\nNaN\nInfinity\nInfinity\n");
