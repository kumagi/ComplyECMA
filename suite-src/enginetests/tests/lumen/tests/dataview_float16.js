/*---
description: lumen tests::dataview_float16
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var d=new DataView(new ArrayBuffer(2)); d.setFloat16(0,1.5); d.getFloat16(0)
;
typeof DataView.prototype.getFloat16
;
var d=new DataView(new ArrayBuffer(2)); d.setFloat16(0,1.337); checkEval(d.getFloat16(0), "1.3369140625");

;__ce.end(undefined);
