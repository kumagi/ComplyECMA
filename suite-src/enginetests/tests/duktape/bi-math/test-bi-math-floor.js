/*---
description: duk bi-math/test-bi-math-floor.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-number.js]
flags: [noStrict]
---*/
/*
 *  Math.floor()
 */

/*@include util-number.js@*/

/*===
123
122
-123
-124
4294967306
NaN
0
-0
Infinity
-Infinity
0
1
===*/

printExact(Math.floor(123));
printExact(Math.floor(122.999999));
printExact(Math.floor(-123));
printExact(Math.floor(-124));

printExact(Math.floor(4294967306.5));  // value higher than 32 bits

printExact(Math.floor(NaN));
printExact(Math.floor(+0));
printExact(Math.floor(-0));
printExact(Math.floor(Number.POSITIVE_INFINITY));
printExact(Math.floor(Number.NEGATIVE_INFINITY));
printExact(Math.floor(0.5));
printExact(Math.floor(1));


;__ce.end("123\n122\n-123\n-124\n4294967306\nNaN\n0\n-0\nInfinity\n-Infinity\n0\n1\n");
