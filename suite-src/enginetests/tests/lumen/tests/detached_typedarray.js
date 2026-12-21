/*---
description: lumen tests::detached_typedarray
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a=new Int8Array(4); $262.detachArrayBuffer(a.buffer); a.length
;
var a=new Int8Array(4); $262.detachArrayBuffer(a.buffer); checkEval(a.byteLength, "0");
var a=new Int8Array(4); $262.detachArrayBuffer(a.buffer); a[0]
;
var a=new Int8Array(4); checkEval(a.length, "4");
var a=new Int32Array(4); checkEval(a.byteLength, "16");
var a=new Int8Array([1,2,3]); a.fill(9); checkEval(a.join(','), "9,9,9");

;__ce.end(undefined);
