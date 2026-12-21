/*---
description: duk bi-math/test-bi-math-atan.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-number.js]
flags: [noStrict]
---*/
/*
 *  Math.atan()
 */

/*@include util-number.js@*/

/*===
NaN
0
-0
1570796
-1570796
===*/

printExact(Math.atan(Number.NaN));
printExact(Math.atan(+0));
printExact(Math.atan(-0));
printRounded6(Math.atan(Number.POSITIVE_INFINITY));
printRounded6(Math.atan(Number.NEGATIVE_INFINITY));


;__ce.end("NaN\n0\n-0\n1570796\n-1570796\n");
