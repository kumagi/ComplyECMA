/*---
description: duk bi-math/test-bi-math-sin.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-number.js]
flags: [noStrict]
---*/
/*
 *  Math.sin()
 */

/*@include util-number.js@*/

/*===
NaN
0
-0
NaN
NaN
841471
===*/

printExact(Math.sin(NaN));
printExact(Math.sin(+0));
printExact(Math.sin(-0));
printExact(Math.sin(Number.POSITIVE_INFINITY));
printExact(Math.sin(Number.NEGATIVE_INFINITY));
printRounded6(Math.sin(1));


;__ce.end("NaN\n0\n-0\nNaN\nNaN\n841471\n");
