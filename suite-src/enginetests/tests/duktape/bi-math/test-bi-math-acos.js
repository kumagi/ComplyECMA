/*---
description: duk bi-math/test-bi-math-acos.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-number.js]
flags: [noStrict]
---*/
/*
 *  Math.acos()
 */

/*@include util-number.js@*/

/*===
1570796
0
3141593
NaN
NaN
NaN
===*/

printRounded6(Math.acos(0));
printExact(Math.acos(1));
printRounded6(Math.acos(-1))
printRounded6(Math.acos(Number.NaN));
printRounded6(Math.acos(1.0000001));
printRounded6(Math.acos(-1.0000001));


;__ce.end("1570796\n0\n3141593\nNaN\nNaN\nNaN\n");
