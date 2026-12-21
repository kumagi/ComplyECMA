/*---
description: lumen interpreter::element_access::tests::typed_reads_recheck_detachment_and_resizing
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var ta=new Uint8Array(2);ta[0]=7;ta[1]=9;var fixed=new Uint8Array(new ArrayBuffer(4,{maxByteLength:8}),0,4);fixed[0]=3;
;
$262.detachArrayBuffer(ta.buffer);ta[0]
;
fixed.buffer.resize(2);checkEval(fixed[0], "undefined");

;__ce.end(undefined);
