/*---
description: duk bi-math/test-bi-math-exp.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-number.js]
flags: [noStrict]
---*/
/*
 *  Math.exp()
 */

/*@include util-number.js@*/

/*===
NaN
1
1
Infinity
0
===*/

printExact(Math.exp(NaN));
printExact(Math.exp(+0));
printExact(Math.exp(-0));
printExact(Math.exp(Number.POSITIVE_INFINITY));
printExact(Math.exp(Number.NEGATIVE_INFINITY));


;__ce.end("NaN\n1\n1\nInfinity\n0\n");
