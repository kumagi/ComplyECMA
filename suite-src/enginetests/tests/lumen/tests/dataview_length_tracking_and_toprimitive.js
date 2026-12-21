/*---
description: lumen tests::dataview_length_tracking_and_toprimitive
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b=new ArrayBuffer(8,{maxByteLength:16}); var dv=new DataView(b); var a=dv.byteLength; b.resize(16); a+','+dv.byteLength
;
checkEval(DataView.prototype[Symbol.toStringTag], "DataView");
checkEval(Object.getOwnPropertyDescriptor(DataView.prototype,'byteLength').get.name, "get byteLength");
var n=0; var ab=new ArrayBuffer(8); var t=ab.transfer(); var o={valueOf(){n++;return 0;}}; try{new DataView(ab,o);}catch(e){} checkEval(n, "1");

;__ce.end(undefined);
