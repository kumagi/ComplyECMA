/*---
description: duk bi-math/test-bi-math-asin.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-number.js]
flags: [noStrict]
---*/
/*
 *  Math.asin()
 */

/*@include util-number.js@*/

/*===
0
-0
1570796
-1570796
NaN
NaN
NaN
===*/

printExact(Math.asin(+0));
printExact(Math.asin(-0));
printRounded6(Math.asin(1));
printRounded6(Math.asin(-1))
printRounded6(Math.asin(Number.NaN));
printRounded6(Math.asin(1.0000001));
printRounded6(Math.asin(-1.0000001));


;__ce.end("0\n-0\n1570796\n-1570796\nNaN\nNaN\nNaN\n");
