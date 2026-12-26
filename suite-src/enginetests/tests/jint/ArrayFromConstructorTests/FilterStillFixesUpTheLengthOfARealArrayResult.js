/*---
description: jint ArrayFromConstructorTests::FilterStillFixesUpTheLengthOfARealArrayResult
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = [1, 2, 3, 4];
a.constructor = Array;
var out = a.filter(function (x) { return x % 2 === 0; });
JSON.stringify([Array.isArray(out), out.length, out[0], out[1]]);
;
class MyArray extends Array {}
var a = new MyArray();
a.push(1, 2, 3, 4, 5);
var out = a.filter(function (x) { return x > 3; });
checkEval(JSON.stringify([out instanceof MyArray, out.length, out[0], out[1]]), "[true,2,4,5]");

;__ce.end(undefined);
