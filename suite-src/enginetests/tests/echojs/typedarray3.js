/*---
description: echojs typedarray3.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// various tests for range errors in ctor calls

var buf = new ArrayBuffer(24);

var darray = new Float64Array(buf);
var farray = new Float32Array(buf);
var iarray = new Int32Array(buf);
var sarray = new Int16Array(buf);
var barray = new Uint8Array(buf);

darray[0] = 3.1415926535;

console.log(darray[0]);
console.log(farray[0]);
console.log(iarray[0]);
console.log(sarray[0]);
console.log(barray[0]);

;__ce.end("3.1415926535\n3317276082176\n1413551940\n5956\n68\n");
