/*---
description: duk bi-math/test-bi-math-tan.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-number.js]
flags: [noStrict]
---*/
/*
 *  Math.tan()
 */

/*@include util-number.js@*/

/*===
1557408
-2185040
648361
NaN
0
-0
NaN
NaN
===*/

printRounded6(Math.tan(1));
printRounded6(Math.tan(2));
printRounded6(Math.tan(10));

printExact(Math.tan(NaN));
printExact(Math.tan(+0));
printExact(Math.tan(-0));
printExact(Math.tan(Number.POSITIVE_INFINITY));
printExact(Math.tan(Number.NEGATIVE_INFINITY));


;__ce.end("1557408\n-2185040\n648361\nNaN\n0\n-0\nNaN\nNaN\n");
