/*---
description: duk bi-math/test-bi-math-trunc.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-number.js]
flags: [noStrict]
---*/
/*
 *  Math.trunc()
 */

/*@include util-number.js@*/

/*===
function true false true
1
NaN
-0
0
Infinity
-Infinity
0
-0
10
9000
-1
-812
812
===*/

var pd = Object.getOwnPropertyDescriptor(Math, 'trunc');
print(typeof pd.value, pd.writable, pd.enumerable, pd.configurable);
print(Math.trunc.length);

printExact(Math.trunc(0 / 0));
printExact(Math.trunc(-0));
printExact(Math.trunc(0));
printExact(Math.trunc(1 / 0));
printExact(Math.trunc(-1 / 0));
printExact(Math.trunc(0.5));
printExact(Math.trunc(-0.5));

printExact(Math.trunc(10.5));
printExact(Math.trunc(9000.5));
printExact(Math.trunc(-1.5));
printExact(Math.trunc(-812.88));
printExact(Math.trunc(812.88));


;__ce.end("function true false true\n1\nNaN\n-0\n0\nInfinity\n-Infinity\n0\n-0\n10\n9000\n-1\n-812\n812\n");
