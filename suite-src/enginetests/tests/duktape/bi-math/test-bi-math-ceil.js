/*---
description: duk bi-math/test-bi-math-ceil.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-number.js]
flags: [noStrict]
---*/
/*
 *  Math.ceil()
 */

/*@include util-number.js@*/

/*===
123
124
-123
-122
4294967307
NaN
0
-0
Infinity
-Infinity
-0
-1
===*/

printExact(Math.ceil(123));
printExact(Math.ceil(123.000001));
printExact(Math.ceil(-123));
printExact(Math.ceil(-122.999999));

printExact(Math.ceil(4294967306.5));  // value higher than 32 bits

printExact(Math.ceil(NaN));
printExact(Math.ceil(+0));
printExact(Math.ceil(-0));
printExact(Number.POSITIVE_INFINITY);
printExact(Number.NEGATIVE_INFINITY);
printExact(Math.ceil(-0.5));
printExact(Math.ceil(-1.0));


;__ce.end("123\n124\n-123\n-122\n4294967307\nNaN\n0\n-0\nInfinity\n-Infinity\n-0\n-1\n");
