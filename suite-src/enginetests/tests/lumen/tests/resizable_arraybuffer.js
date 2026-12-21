/*---
description: lumen tests::resizable_arraybuffer
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new ArrayBuffer(8).resizable
;
checkEval(new ArrayBuffer(8, {maxByteLength:16}).resizable, "true");
checkEval(new ArrayBuffer(8, {maxByteLength:16}).maxByteLength, "16");
var b=new ArrayBuffer(4,{maxByteLength:16}); b.resize(12); checkEval(b.byteLength, "12");
var b=new ArrayBuffer(4); var c=b.transfer(); checkEval(b.detached+','+c.byteLength, "true,4");

;__ce.end(undefined);
