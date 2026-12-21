/*---
description: duk bug/test-bug-plus-coercion-gh2019.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  https://github.com/svaarala/duktape/issues/2019
 */

/*===
NaN
NaN
0
Infinity
0
-Infinity
0
NaN
NaN
0
Infinity
0
-Infinity
0
NaN
NaN
0
-Infinity
0
Infinity
0
NaN
NaN
0
-Infinity
0
Infinity
0
===*/

print(+'+');
print(+'-');
print(+'+0');
print(1 / +'+0');
print(+'-0');
print(1 / +'-0');
print(+'');

print(+'  +  ');
print(+'  -  ');
print(+'  +0  ');
print(1 / +'  +0  ');
print(+'  -0  ');
print(1 / +'  -0  ');
print(+'  ');

print(-'+');
print(-'-');
print(-'+0');
print(1 / -'+0');
print(-'-0');
print(1 / -'-0');
print(-'');

print(-'  +  ');
print(-'  -  ');
print(-'  +0  ');
print(1 / -'  +0  ');
print(-'  -0  ');
print(1 / -'  -0  ');
print(-'  ');


;__ce.end("NaN\nNaN\n0\nInfinity\n0\n-Infinity\n0\nNaN\nNaN\n0\nInfinity\n0\n-Infinity\n0\nNaN\nNaN\n0\n-Infinity\n0\nInfinity\n0\nNaN\nNaN\n0\n-Infinity\n0\nInfinity\n0\n");
