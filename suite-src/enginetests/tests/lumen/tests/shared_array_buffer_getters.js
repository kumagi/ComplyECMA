/*---
description: lumen tests::shared_array_buffer_getters
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new SharedArrayBuffer(8).byteLength
;
checkEval(new SharedArrayBuffer(8).hasOwnProperty('byteLength'), "false");
checkEval(new SharedArrayBuffer(8).growable, "false");
var s=new SharedArrayBuffer(4,{maxByteLength:16}); checkEval([s.growable, s.maxByteLength].join(','), "true,16");
var s=new SharedArrayBuffer(4,{maxByteLength:16}); s.grow(12); checkEval(s.byteLength, "12");
checkEval(Object.prototype.toString.call(new SharedArrayBuffer(1)), "[object SharedArrayBuffer]");

;__ce.end(undefined);
