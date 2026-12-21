/*---
description: duk bi-array/test-bi-array-proto-map-sparse.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
10000001
10000001
25
call count: 1
===*/

var callCount = 0;
var a = []; a[1e7] = 5;
print(a.length);
var b = a.map(function (v) { callCount++; return v*v; });
print(b.length);
print(b[1e7]);
print('call count: ' + callCount);


;__ce.end("10000001\n10000001\n25\ncall count: 1\n");
