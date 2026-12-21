/*---
description: duk bi-math/test-bi-math-cos.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-number.js]
flags: [noStrict]
---*/
/*
 *  Math.cos()
 */

/*@include util-number.js@*/

/*===
NaN
1
1
NaN
NaN
540302
===*/

printExact(Math.cos(NaN));
printExact(Math.cos(+0));
printExact(Math.cos(-0));
printExact(Math.cos(Number.POSITIVE_INFINITY));
printExact(Math.cos(Number.NEGATIVE_INFINITY));
printRounded6(Math.cos(1));


;__ce.end("NaN\n1\n1\nNaN\nNaN\n540302\n");
