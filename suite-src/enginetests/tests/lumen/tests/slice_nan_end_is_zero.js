/*---
description: lumen tests::slice_nan_end_is_zero
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'abcd'.slice(0, NaN)
;
checkEval([1,2,3].slice(0, NaN).length, "0");
var b=new ArrayBuffer(4); checkEval(b.slice(0, NaN).byteLength, "0");
var s=new SharedArrayBuffer(8); checkEval(s.slice(0, NaN).byteLength, "0");
checkEval('abcd'.slice(0, Infinity), "abcd");

;__ce.end(undefined);
