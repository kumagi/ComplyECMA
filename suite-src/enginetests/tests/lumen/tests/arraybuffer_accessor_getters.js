/*---
description: lumen tests::arraybuffer_accessor_getters
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new ArrayBuffer(8).byteLength
;
checkEval(new ArrayBuffer(8).hasOwnProperty('byteLength'), "false");
typeof Object.getOwnPropertyDescriptor(ArrayBuffer.prototype,'byteLength').get
;
var b=new ArrayBuffer(4, {maxByteLength:16}); checkEval([b.resizable, b.maxByteLength].join(','), "true,16");
var b=new ArrayBuffer(4, {maxByteLength:16}); b.resize(10); checkEval(b.byteLength, "10");
checkEval(new ArrayBuffer(8).resizable, "false");
var b=new ArrayBuffer(8); b.transfer(); checkEval([b.byteLength, b.detached].join(','), "0,true");

;__ce.end(undefined);
