/*---
description: lumen tests::ta_prototype_accessors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var p=Object.getPrototypeOf(Int8Array.prototype); typeof Object.getOwnPropertyDescriptor(p,'byteLength').get
;
var g=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Int8Array.prototype),'length').get; try{g.call({});'no'}catch(e){e.constructor.name}
;
var g=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype),'byteOffset').get; checkEval(g.call(new Uint8Array(new ArrayBuffer(8),2,3)), "2");
checkEval(new Float64Array(3).byteLength, "24");
var b=new ArrayBuffer(4); checkEval(new Int8Array(b).buffer===b, "true");

;__ce.end(undefined);
