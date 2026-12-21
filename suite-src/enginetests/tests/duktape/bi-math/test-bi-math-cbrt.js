/*---
description: duk bi-math/test-bi-math-cbrt.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-number.js]
flags: [noStrict]
---*/
/*
 *  Math.cbrt()
 */

/*@include util-number.js@*/

/*===
function true false true
1
0
-0
Infinity
-Infinity
NaN
2
4
10
-2
2.5
-2.5
812
===*/

var pd = Object.getOwnPropertyDescriptor(Math, 'cbrt');
print(typeof pd.value, pd.writable, pd.enumerable, pd.configurable);
print(Math.cbrt.length);

printExact(Math.cbrt(0));
printExact(Math.cbrt(-0));
printExact(Math.cbrt(1 / 0));
printExact(Math.cbrt(-1 / 0));
printExact(Math.cbrt(0 / 0));

printExact(Math.cbrt(8));
printExact(Math.cbrt(64));
printExact(Math.cbrt(1000));
printExact(Math.cbrt(-8));
printExact(Math.cbrt(15.625));
printExact(Math.cbrt(-15.625));
printExact(Math.cbrt(535387328));


;__ce.end("function true false true\n1\n0\n-0\nInfinity\n-Infinity\nNaN\n2\n4\n10\n-2\n2.5\n-2.5\n812\n");
