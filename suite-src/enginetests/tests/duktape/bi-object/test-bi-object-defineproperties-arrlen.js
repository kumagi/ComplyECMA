/*---
description: duk bi-object/test-bi-object-defineproperties-arrlen.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
1
===*/

/* Specific test: array length must be updated by defineProperty / defineProperties */

var arr = [];
Object.defineProperties(arr, { '0': { get: function(){return 'get';}, set:function(){}, enumerable: true, configurable: true } })
print(arr.length);


;__ce.end("1\n");
