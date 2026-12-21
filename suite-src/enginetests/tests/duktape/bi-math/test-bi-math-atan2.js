/*---
description: duk bi-math/test-bi-math-atan2.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-number.js]
flags: [noStrict]
---*/
/*
 *  Math.atan2()
 */

/*@include util-number.js@*/

/*===
NaN
NaN
NaN
1570796
1570796
0
0
3141593
3141593
-0
-0
-3141593
-3141593
-1570796
-1570796
0
3141593
-0
-3141593
1570796
1570796
-1570796
-1570796
785398
2356194
-785398
-2356194
===*/

printExact(Math.atan2(NaN, NaN));
printExact(Math.atan2(1, NaN));
printExact(Math.atan2(NaN, 1));
printRounded6(Math.atan2(1, +0));
printRounded6(Math.atan2(1, -0));

printExact(Math.atan2(+0, 1));
printExact(Math.atan2(+0, +0));
printRounded6(Math.atan2(+0, -0));
printRounded6(Math.atan2(+0, -1));

printExact(Math.atan2(-0, 1));
printExact(Math.atan2(-0, +0));
printRounded6(Math.atan2(-0, -0));
printRounded6(Math.atan2(-0, -1));

printRounded6(Math.atan2(-1, +0));
printRounded6(Math.atan2(-1, -0));

printExact(Math.atan2(1, Number.POSITIVE_INFINITY));
printRounded6(Math.atan2(1, Number.NEGATIVE_INFINITY));
printExact(Math.atan2(-1, Number.POSITIVE_INFINITY));
printRounded6(Math.atan2(-1, Number.NEGATIVE_INFINITY));

printRounded6(Math.atan2(Number.POSITIVE_INFINITY, 1));
printRounded6(Math.atan2(Number.POSITIVE_INFINITY, -1));
printRounded6(Math.atan2(Number.NEGATIVE_INFINITY, 1));
printRounded6(Math.atan2(Number.NEGATIVE_INFINITY, -1));

printRounded6(Math.atan2(Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY));
printRounded6(Math.atan2(Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY));
printRounded6(Math.atan2(Number.NEGATIVE_INFINITY, Number.POSITIVE_INFINITY));
printRounded6(Math.atan2(Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY));


;__ce.end("NaN\nNaN\nNaN\n1570796\n1570796\n0\n0\n3141593\n3141593\n-0\n-0\n-3141593\n-3141593\n-1570796\n-1570796\n0\n3141593\n-0\n-3141593\n1570796\n1570796\n-1570796\n-1570796\n785398\n2356194\n-785398\n-2356194\n");
