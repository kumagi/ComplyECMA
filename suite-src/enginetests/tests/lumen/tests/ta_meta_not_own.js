/*---
description: lumen tests::ta_meta_not_own
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.getOwnPropertyNames(new Int8Array(2)).join(',')
;
checkEval(new Int8Array(2).hasOwnProperty('byteLength'), "false");
checkEval(new Int8Array(2).hasOwnProperty('buffer'), "false");
Object.getOwnPropertyDescriptor(new Int8Array(2),'length')
;
checkEval(new Int32Array(4).length, "4");
checkEval(new Int32Array(4).byteLength, "16");
checkEval(new Float64Array(3).BYTES_PER_ELEMENT, "8");
var b=new ArrayBuffer(8); checkEval(new Int8Array(b).buffer===b, "true");
var a=new Int8Array(new ArrayBuffer(8),2,3); checkEval(a.byteOffset, "2");

;__ce.end(undefined);
